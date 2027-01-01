/* Land Logic data sources. Everything the app shows comes from here, live. No sample data.
   Parcels and zoning: Regrid, through the person's own link (kept in this browser only).
   Places, buildings, roads, power, water: Overture Maps. Metro store counts: OpenStreetMap (hosted by Esri).
   People and income: US Census (ACS 5-year, through Census Reporter; boundaries from TIGERweb).
   Traffic: US DOT HPMS. Flood and wetlands: FEMA and USFWS (hosted by Esri). Drive times: Valhalla on OpenStreetMap. */
const T = LLV.turf;
const ESRI_LIVING = "https://services.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services/";
const ESRI_OSM = "https://services6.arcgis.com/Do88DoK2xjTUCXd1/arcgis/rest/services/";
const TIGER = "https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/";
const HPMS = "https://services.arcgis.com/xOi1kZaI0eWDREZv/ArcGIS/rest/services/HPMS_National_Current/FeatureServer/0";
const OVERTURE = "https://overturemaps-extras-us-west-2.s3.us-west-2.amazonaws.com/";
const FT = 3.280839895, SQFT_ACRE = 43560, M2_ACRE = 4046.8564224;

class SourceError extends Error { constructor(msg, kind) { super(msg); this.kind = kind || "source"; } }
const sleep = ms => new Promise(r => setTimeout(r, ms));
/* One fetch for everything: a timeout, one retry for a dropped connection, and errors a person can read. */
async function getJson(url, params, o = {}) {
  const body = params ? new URLSearchParams(Object.entries(params).filter(([, v]) => v != null)) : null;
  const long = body && String(body).length > 1800;
  const tries = o.tries || 3;
  for (let n = 1; ; n++) {
    const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), o.timeout || 30000);
    try {
      const res = long ? await fetch(url, { method: "POST", body, signal: ctl.signal }) : await fetch(body ? url + "?" + body : url, { signal: ctl.signal });
      if (res.status === 429 || res.status >= 500) throw new SourceError((o.name || "The source") + " is busy right now.", "busy");
      if (!res.ok) throw new SourceError((o.name || "The source") + " refused the request (" + res.status + ").", res.status === 401 || res.status === 403 ? "denied" : "source");
      const d = await res.json();
      if (d && d.error) throw new SourceError((o.name || "The source") + ": " + (d.error.message || "request failed"), d.error.code === 498 || d.error.code === 499 || d.error.code === 403 ? "denied" : "query");
      return d;
    } catch (e) {
      const final = e instanceof SourceError && e.kind !== "busy";
      if (final || n >= tries || (e.name === "AbortError" && n > 1)) throw e instanceof SourceError ? e : new SourceError((o.name || "The source") + (e.name === "AbortError" ? " took too long to answer." : " could not be reached."), e.name === "AbortError" ? "slow" : "offline");
      await sleep(500 * n);
    } finally { clearTimeout(timer); }
  }
}
const bboxParams = b => ({ geometry: b.map(v => +v.toFixed(6)).join(","), geometryType: "esriGeometryEnvelope", inSR: 4326, spatialRel: "esriSpatialRelIntersects" });
const pointParams = (lon, lat) => ({ geometry: lon + "," + lat, geometryType: "esriGeometryPoint", inSR: 4326, spatialRel: "esriSpatialRelIntersects" });
/* Read every page of a query; `capped` is set when we stopped early, so nothing is silently partial. */
async function queryAll(url, params, o = {}) {
  const out = []; let offset = 0, capped = false; const max = o.max || 6000;
  for (;;) {
    const d = await getJson(url + "/query", { outSR: 4326, f: "geojson", ...params, resultOffset: offset || null }, o);
    const fs = d.features || []; out.push(...fs); offset += fs.length;
    const more = d.exceededTransferLimit || (d.properties && d.properties.exceededTransferLimit);
    if (!more || !fs.length) break;
    if (out.length >= max) { capped = true; break; }
  }
  out.capped = capped; return out;
}
const sq = s => String(s).replace(/'/g, "''").replace(/[%_]/g, " ").trim();
const num = v => { if (v == null || v === "") return null; const n = +v; return Number.isFinite(n) ? n : null; };
const padBox = (b, mi) => { const dy = mi / 69, dx = mi / (69 * Math.cos((b[1] + b[3]) / 2 * Math.PI / 180)); return [b[0] - dx, b[1] - dy, b[2] + dx, b[3] + dy]; };

/* ---------- Regrid ---------- */
const PARCEL_FIELDS = "id,ll_uuid,geoid,parcelnumb,alt_parcelnumb1,address,scity,city,county,state2,szip5,owner,owner2,mailadd,mail_city,mail_state2,mail_zip,usedesc,zoning,zoning_description,zoning_type,zoning_subtype,zoning_code_link,zoning_id,ll_gisacre,ll_bldg_count,ll_bldg_footprint_sqft,yearbuilt,parval,landval,improvval,saleprice,saledate,taxamt,legaldesc,subdivision,lat,lon,fema_flood_zone,fema_flood_zone_raw,qoz,census_tract,population_density,population_growth_past_5_years,population_growth_next_5_years,median_household_income,transmission_line_distance,highest_parcel_elevation,lowest_parcel_elevation,ll_last_refresh,path".split(",");
const LIST_FIELDS = "id,ll_uuid,parcelnumb,address,scity,county,state2,owner,zoning,zoning_type,zoning_id,ll_gisacre,ll_bldg_count,parval,saleprice,saledate,lat,lon,fema_flood_zone_raw,usedesc";
function normaliseParcelUrl(raw) {
  let u; try { u = new URL(String(raw || "").trim().replace(/^["'<]+|[>"']+$/g, "")); } catch (e) { return null; }
  if (u.protocol !== "https:") return null;
  const m = u.pathname.match(/^(.*\/(?:FeatureServer|MapServer))(?:\/|$)/i); return m ? u.origin + m[1] : null;
}
const Regrid = {
  base: () => S.settings.parcelUrl || "",
  ready() { return !!this.base(); },
  async test(url) { const d = await getJson(url + "/0", { f: "json" }, { name: "Your parcel link" }); const have = new Set((d.fields || []).map(f => f.name)); const miss = ["parcelnumb", "ll_gisacre", "owner", "ll_uuid"].filter(f => !have.has(f)); if (miss.length) throw new SourceError("That link works, but it isn't a Regrid parcel layer.", "query"); return true; },
  q(params, o) { if (!this.ready()) return Promise.reject(new SourceError("Connect your parcels first.", "setup")); return getJson(this.base() + "/0/query", { f: "geojson", outSR: 4326, where: "1=1", ...params }, { name: "Regrid", ...o }); },
  async at(lon, lat) { const d = await this.q({ ...pointParams(lon, lat), outFields: PARCEL_FIELDS.join(",") }); return pickFromStack(d.features || []); },
  async byId(id) { const d = await this.q({ where: "id=" + Math.trunc(+id), outFields: PARCEL_FIELDS.join(",") }); return (d.features || []).map(toParcel)[0] || null; },
  async byUuid(u) { const d = await this.q({ where: `ll_uuid='${sq(u)}'`, outFields: PARCEL_FIELDS.join(",") }); return (d.features || []).map(toParcel)[0] || null; },
  async count(where, box) { const d = await this.q({ where, ...(box ? bboxParams(box) : {}), returnCountOnly: true, f: "json" }); return d.count; },
  async search(where, box, max = 400) {
    const d = await this.q({ where, ...(box ? bboxParams(box) : {}), outFields: LIST_FIELDS, resultRecordCount: max, orderByFields: "ll_gisacre DESC", maxAllowableOffset: 0.00002, geometryPrecision: 6 }, { timeout: 45000 });
    const fs = (d.features || []).map(toParcel); fs.more = !!(d.exceededTransferLimit || (d.properties && d.properties.exceededTransferLimit)); return fs;
  },
  async zoning(id) { if (!id) return null; const d = await getJson(this.base() + "/5/query", { where: "zoning_id=" + Math.trunc(+id), outFields: "*", returnGeometry: false, f: "json" }, { name: "Regrid zoning" }); const f = (d.features || [])[0]; return f ? toZoning(f.attributes) : null; },
  /* Every parcel carrying each number. Counties reuse numbers, so the caller decides which one is meant. */
  async byNumbers(pins, box) {
    const out = new Map(pins.map(p => [p, []])), want = new Map();
    for (const p of out.keys()) { const raw = sq(p), digits = raw.replace(/\D/g, ""); for (const v of new Set([raw, digits, raw + ".000", digits + ".000", raw.replace(/[^\d.]/g, ""), raw.replace(/\.0+$/, "")])) if (v && v !== ".000") want.set(v, [...(want.get(v) || []), p]); }
    const keys = [...want.keys()];
    for (let i = 0; i < keys.length; i += 80) { const d = await this.q({ where: `parcelnumb IN (${keys.slice(i, i + 80).map(k => `'${k}'`).join(",")})`, ...(box ? bboxParams(box) : {}), outFields: PARCEL_FIELDS.join(","), returnGeometry: false }, { timeout: 45000 }); for (const f of d.features || []) { const p = toParcel(f); for (const k of want.get(p.pin) || []) out.get(k).push(p); } }
    for (const [k, l] of out) out.set(k, dedupeStack(l)); return out;
  }
};
/* ---------- Which parcel does a number in someone's list mean? ---------- */
const placeWord = s => String(s || "").toLowerCase().replace(/\b(county|parish|city of|town of|village of)\b/g, "").replace(/[^a-z]+/g, " ").trim();
const stateOf = s => { const t = String(s || "").trim(); return FIPS[t.toUpperCase()] ? t.toUpperCase() : STATES[t.toLowerCase()] || null; };
/* What a row or a saved record says about where the land is. */
function whereOf(o) { const c = splitState(o.county || ""), t = splitState(o.city || ""); const isCounty = /\b(county|parish)$/i.test(t.name); return { county: placeWord(c.name) || (isCounty ? placeWord(t.name) : ""), city: isCounty ? "" : placeWord(t.name), state: stateOf(o.state) || c.state || t.state || null }; }
const alike = (p, o) => { const street = s => { const m = String(s || "").toLowerCase().match(/^(\d+)\s+(?:[nsew]\s+|north\s+|south\s+|east\s+|west\s+)?([a-z]+)/); return m && m[1] + m[2]; }; return !!(street(o.address) && street(o.address) === street(p.address)) || !!(+o.acres > 0 && p.acres > 0 && Math.abs(o.acres - p.acres) / p.acres < .05); };
/* A stated county or state must agree. A town may differ from the mailing town, so then the address or size must agree. */
function inPlace(p, w, o = {}) { if (w.state && p.state && w.state !== p.state) return false; if (w.county && placeWord(p.county) !== w.county) return false; if (!w.county && w.city && ![placeWord(p.city), placeWord(p.county)].includes(w.city)) return alike(p, o); return true; }
/* One parcel only when the evidence points to one. Otherwise `some` lists the possible ones for the person to choose from. */
function whichParcel(list, o, near) {
  const w = o.where || whereOf(o), fits = (list || []).filter(p => inPlace(p, w, o)); if (fits.length > 1) { const a = fits.filter(p => alike(p, o)); if (a.length === 1) return { one: a[0], some: fits }; }
  if (w.county || w.city) return { one: fits.length === 1 ? fits[0] : null, some: fits };
  const close = near ? fits.filter(p => p.lon != null && Math.abs(p.lat - near[1]) < 1.3 && Math.abs(p.lon - near[0]) * Math.cos(near[1] * Math.PI / 180) < 1.3) : []; const l = close.length ? close : fits.filter(p => alike(p, o)); return { one: l.length === 1 ? l[0] : null, some: close.length ? close : fits };
}
const SMALL = /^(of|and|the|at|in|on|for)$/i, KEEP = /^(LLC|PO|LP|LLP|INC|PLLC|NC|SC|GA|US|USA|II|III|IV|HOA|NE|NW|SE|SW|N|S|E|W|DBA|PC|PA|FBO)$/i;
const nice = s => String(s || "").trim().toLowerCase().split(/\s+/).map((w, i) => KEEP.test(w) ? w.toUpperCase() : i && SMALL.test(w) ? w : w.replace(/(^|[-/&'(])([a-z])(?=[a-z])/g, (m, a, b) => a + (a === "'" ? b : b.toUpperCase())).replace(/^[a-z]$/, c => c.toUpperCase())).join(" ").replace(/\bMc([a-z])/g, (m, c) => "Mc" + c.toUpperCase());
function floodInfo(raw, zone) {
  let parts = []; try { parts = JSON.parse(raw || "[]"); } catch (e) { }
  if (!Array.isArray(parts) || !parts.length) parts = zone ? String(zone).split(/[;,]/).map(z => ({ zone: z.trim(), percent: null })) : [];
  if (!parts.length) return { known: false, pct: null, label: "Not in the parcel record", high: false };
  const high = parts.filter(p => /^(A|V)/i.test(p.zone || "")); const pct = high.reduce((s, p) => s + (+p.percent || 0), 0);
  return { known: true, high: high.length > 0, pct: high.length ? Math.min(100, Math.round(pct)) : 0, zones: parts, label: high.length ? (pct >= 1 ? Math.round(pct) + "% in a high-risk flood zone" : "Edge touches a high-risk flood zone") + " (" + [...new Set(high.map(p => p.zone))].join(", ") + ")" : "Outside the high-risk flood zone" };
}
/* Some counties file 1900 or 1901 when they don't know the date. */
const realDate = v => { if (!v) return null; const d = new Date(+v || v); return isNaN(d) || d.getUTCFullYear() < 1910 ? null : d; };
function toParcel(f) {
  const a = f.properties || {}; const acres = num(a.ll_gisacre);
  const address = nice(a.address), city = nice(a.scity || a.city), county = nice(a.county);
  return { id: a.id, uuid: a.ll_uuid, pin: a.parcelnumb || "", address, city, county, state: a.state2 || "", zip: a.szip5 || "", geoid: a.geoid || "",
    title: address || (a.owner ? "Land of " + nice(a.owner) : "Parcel " + (a.parcelnumb || "")), place: [city, a.state2].filter(Boolean).join(", "),
    owner: nice(a.owner), owner2: nice(a.owner2), ownerRaw: a.owner || "", mail: [nice(a.mailadd), nice(a.mail_city), [a.mail_state2, a.mail_zip].filter(Boolean).join(" ")].filter(Boolean).join(", "),
    absentee: !!(a.mailadd && a.address && !String(a.mailadd).toUpperCase().startsWith(String(a.address).toUpperCase().split(" ").slice(0, 2).join(" "))),
    use: nice(a.usedesc), zoning: a.zoning || "", zoningDesc: a.zoning_description || "", zoningType: a.zoning_type || "", zoningSub: a.zoning_subtype || "", zoningId: a.zoning_id, codeLink: /^https:/.test(a.zoning_code_link || "") ? a.zoning_code_link : "",
    acres, bldgs: num(a.ll_bldg_count), bldgSqft: num(a.ll_bldg_footprint_sqft), year: num(a.yearbuilt) || null, value: num(a.parval), land: num(a.landval), improv: num(a.improvval), sale: num(a.saleprice) || null, saleDate: realDate(a.saledate), tax: num(a.taxamt),
    legal: a.legaldesc || "", subdivision: nice(a.subdivision), lat: num(a.lat), lon: num(a.lon), flood: floodInfo(a.fema_flood_zone_raw, a.fema_flood_zone), qoz: /^y/i.test(a.qoz || ""), tract: a.census_tract || "",
    growthPast: num(a.population_growth_past_5_years), growthNext: num(a.population_growth_next_5_years), income: num(a.median_household_income), density: num(a.population_density), transM: num(a.transmission_line_distance), elevHi: num(a.highest_parcel_elevation), elevLo: num(a.lowest_parcel_elevation),
    refreshed: a.ll_last_refresh ? new Date(+a.ll_last_refresh || a.ll_last_refresh) : null, geometry: f.geometry || null, units: 1 };
}
/* Condo units share one outline. Keep one row per piece of land and say how many records sit on it. */
function dedupeStack(list) { const seen = new Map(); for (const p of list) { const k = p.lat != null && p.lon != null ? p.lat + "," + p.lon + "," + (p.acres || 0).toFixed(3) : p.uuid; const q = seen.get(k); if (q) q.units++; else seen.set(k, p); } return [...seen.values()]; }
function pickFromStack(fs) { const all = fs.map(toParcel); if (!all.length) return null; all.sort((a, b) => (a.acres || 1e9) - (b.acres || 1e9)); const p = all[0]; p.units = all.filter(q => Math.abs((q.acres || 0) - (p.acres || 0)) < 0.01).length; return p; }
/* Regrid writes negative codes such as -5555 or -9999 when an ordinance does not state a number. Those are not values. */
function toZoning(a) {
  const pos = v => { const n = num(v); return n != null && n >= 0 ? n : null; }, posNZ = v => { const n = pos(v); return n || null; };
  const words = s => String(s || "").split(",").map(x => x.trim().replace(/_(uses_)?(local_)?permitted$/, "").replace(/_/g, " ").replace(/\badu\b/, "accessory dwelling")).filter(Boolean);
  let groups = {}; try { groups = JSON.parse(a.permitted_land_uses || "{}") || {}; } catch (e) { }
  return { code: a.zoning, name: a.zoning_description, type: a.zoning_type, sub: a.zoning_subtype, objective: a.zoning_objective || "", link: /^https:/.test(a.zoning_code_link || "") ? a.zoning_code_link : "", place: a.municipality_name || "", date: a.zoning_data_date ? new Date(+a.zoning_data_date) : null,
    byRight: words(a.permitted_land_uses_as_of_right), conditional: words(a.permitted_land_uses_conditional), groups,
    front: pos(a.min_front_setback_ft), side: pos(a.min_side_setback_ft), rear: pos(a.min_rear_setback_ft), height: posNZ(a.max_building_height_ft), cover: posNZ(a.max_coverage_pct), imperv: posNZ(a.max_impervious_coverage_pct), far: posNZ(a.max_far), density: posNZ(a.max_density_du_per_acre), minLot: posNZ(a.min_lot_area_sq_ft), minWidth: posNZ(a.min_lot_width_ft) };
}

/* ---------- Finding a place by name ---------- */
const STATES = { alabama: "AL", alaska: "AK", arizona: "AZ", arkansas: "AR", california: "CA", colorado: "CO", connecticut: "CT", delaware: "DE", florida: "FL", georgia: "GA", hawaii: "HI", idaho: "ID", illinois: "IL", indiana: "IN", iowa: "IA", kansas: "KS", kentucky: "KY", louisiana: "LA", maine: "ME", maryland: "MD", massachusetts: "MA", michigan: "MI", minnesota: "MN", mississippi: "MS", missouri: "MO", montana: "MT", nebraska: "NE", nevada: "NV", "new hampshire": "NH", "new jersey": "NJ", "new mexico": "NM", "new york": "NY", "north carolina": "NC", "north dakota": "ND", ohio: "OH", oklahoma: "OK", oregon: "OR", pennsylvania: "PA", "rhode island": "RI", "south carolina": "SC", "south dakota": "SD", tennessee: "TN", texas: "TX", utah: "UT", vermont: "VT", virginia: "VA", washington: "WA", "west virginia": "WV", wisconsin: "WI", wyoming: "WY", "district of columbia": "DC" };
const FIPS = { AL: "01", AK: "02", AZ: "04", AR: "05", CA: "06", CO: "08", CT: "09", DE: "10", DC: "11", FL: "12", GA: "13", HI: "15", ID: "16", IL: "17", IN: "18", IA: "19", KS: "20", KY: "21", LA: "22", ME: "23", MD: "24", MA: "25", MI: "26", MN: "27", MS: "28", MO: "29", MT: "30", NE: "31", NV: "32", NH: "33", NJ: "34", NM: "35", NY: "36", NC: "37", ND: "38", OH: "39", OK: "40", OR: "41", PA: "42", RI: "44", SC: "45", SD: "46", TN: "47", TX: "48", UT: "49", VT: "50", VA: "51", WA: "53", WV: "54", WI: "55", WY: "56" };
const ABBR = Object.fromEntries(Object.entries(FIPS).map(([a, f]) => [f, a])); const STATE_NAME = Object.fromEntries(Object.entries(STATES).map(([n, a]) => [a, nice(n)]));
function splitState(text) { let t = String(text || "").trim().replace(/\s+/g, " "), st = null; const low = t.toLowerCase(); for (const n in STATES) if (low.endsWith(" " + n) || low.endsWith("," + n)) { st = STATES[n]; t = t.slice(0, -n.length); break; } if (!st) { const m = t.match(/[, ]+([A-Za-z]{2})\.?$/); if (m && FIPS[m[1].toUpperCase()] && (/,/.test(m[0]) || m[1] === m[1].toUpperCase())) { st = m[1].toUpperCase(); t = t.slice(0, m.index); } } return { name: t.replace(/[,\s]+$/, ""), state: st }; }
async function findPlace(text, near, o = {}) {
  const { name, state } = splitState(text); if (!name) return null; const isCounty = /\bcounty$/i.test(name); const base = sq(name.replace(/\s+county$/i, "")); const st = state ? ` AND STATE='${FIPS[state]}'` : "";
  const layers = isCounty ? [82] : [28, 30]; const rank = c => near ? Math.hypot((+c.lon - near[0]) * Math.cos(near[1] * Math.PI / 180), +c.lat - near[1]) : 0;
  const hits = (await Promise.all(layers.map(l => getJson(TIGER + "tigerWMS_Current/MapServer/" + l + "/query", { where: `UPPER(BASENAME)='${base.toUpperCase()}'${st}`, outFields: "NAME,BASENAME,STATE,GEOID,CENTLAT,CENTLON", returnGeometry: false, f: "json" }, { name: "Census boundaries" }).then(d => (d.features || []).map(f => ({ layer: l, geoid: f.attributes.GEOID, name: f.attributes.BASENAME + (isCounty ? " County" : ""), state: ABBR[f.attributes.STATE], lat: +f.attributes.CENTLAT, lon: +f.attributes.CENTLON }))).catch(() => [])))).flat().sort((a, b) => rank(a) - rank(b));
  if (hits.length) { const h = hits[0]; const g = await queryAll(TIGER + "tigerWMS_Current/MapServer/" + h.layer, { where: `GEOID='${h.geoid}'`, outFields: "GEOID", maxAllowableOffset: 0.0005 }, { name: "Census boundaries" }); if (g[0]) return { label: h.name + ", " + h.state, geometry: g[0].geometry, bbox: T.bbox(g[0]), lat: h.lat, lon: h.lon, others: hits.length - 1 }; }
  if (o.townsOnly) return null;
  const d = await getJson("https://photon.komoot.io/api/", { q: text, limit: 5, lang: "en", ...(near ? { lon: near[0].toFixed(3), lat: near[1].toFixed(3), zoom: 9 } : {}) }, { name: "Place search", timeout: 9000, tries: 2 });
  const f = (d.features || []).find(x => x.properties.countrycode === "US"); if (!f) return null; const p = f.properties, c = f.geometry.coordinates;
  const box = p.extent ? [p.extent[0], p.extent[3], p.extent[2], p.extent[1]] : padBox([c[0], c[1], c[0], c[1]], p.housenumber ? 0.15 : 2);
  return { label: [p.housenumber ? p.housenumber + " " + p.street : p.name || p.street, p.city || p.county, STATES[String(p.state || "").toLowerCase()]].filter(Boolean).join(", "), bbox: box, lat: c[1], lon: c[0], exact: !!p.housenumber };
}

/* ---------- Overture Maps ---------- */
const Overture = {
  release: null, files: {}, tiles: new Map(),
  async latest() { if (this.release) return this.release; const t = await fetch(OVERTURE + "?list-type=2&prefix=tiles/&delimiter=/").then(r => { if (!r.ok) throw new SourceError("Overture Maps could not be reached.", "offline"); return r.text(); }, () => { throw new SourceError("Overture Maps could not be reached.", "offline"); }); const all = [...t.matchAll(/<Prefix>tiles\/([^<\/]+)\/<\/Prefix>/g)].map(m => m[1]).sort(); if (!all.length) throw new SourceError("Overture Maps has no current release.", "source"); return this.release = all[all.length - 1]; },
  async file(theme) { const r = await this.latest(); return this.files[theme] || (this.files[theme] = new LLV.PMTiles(OVERTURE + "tiles/" + r + "/" + theme + ".pmtiles")); },
  date() { return this.release ? this.release.split(".")[0] : ""; },
  async read(theme, layers, box, z, within) {
    const f = await this.file(theme), n = 2 ** z; const tx = lon => Math.floor((lon + 180) / 360 * n), ty = lat => { const r = lat * Math.PI / 180; return Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n); };
    const jobs = []; for (let x = tx(box[0]); x <= tx(box[2]); x++) for (let y = ty(box[3]); y <= ty(box[1]); y++) { if (within) { const lat = v => Math.atan(Math.sinh(Math.PI * (1 - 2 * v / n))) * 180 / Math.PI; if (!T.booleanIntersects(T.bboxPolygon([x / n * 360 - 180, lat(y + 1), (x + 1) / n * 360 - 180, lat(y)]), within)) continue; } jobs.push([x, y]); }
    if (jobs.length > (within ? 1200 : 260)) throw new SourceError("That area is too large to read in detail.", "query");
    const out = []; let failed = 0; const next = async () => { for (let j; (j = jobs.shift());) { const [x, y] = j, key = [theme, z, x, y].join("/"); let data = this.tiles.get(key); if (data === undefined) { try { const r = await f.getZxy(z, x, y).catch(() => sleep(600).then(() => f.getZxy(z, x, y))); data = r ? r.data : null; if (this.tiles.size > 1500) this.tiles.clear(); this.tiles.set(key, data); } catch (e) { failed++; continue; } } if (!data) continue; const vt = new LLV.VectorTile(new LLV.PbfReader(new Uint8Array(data))); for (const name of layers) { const L = vt.layers[name]; if (!L) continue; for (let i = 0; i < L.length; i++) out.push({ layer: name, p: L.feature(i).properties, geo: () => L.feature(i).toGeoJSON(x, y, z).geometry }); } } };
    await Promise.all(Array.from({ length: 10 }, next)); if (failed) throw new SourceError("Some Overture map tiles did not load.", "offline"); return out;
  }
};
const js = s => { try { return typeof s === "string" ? JSON.parse(s) : s || {}; } catch (e) { return {}; } };
/* What each kind of project competes with, in Overture's categories, plus a first guess at the building. */
const USES = {
  grocer: { name: "Grocery store", one: "grocery store", noun: "chain grocery stores", tax: /^(grocery_store|supermarket)$/, chain: true, drop: /pickup|tire|optical|pharmacy|\bgas\b|fuel|\babc\b|liquor|\bwine\b/i, also: /^(walmart( supercenter| neighborhood market)?|target|costco( wholesale)?|(\w+ )?sam's club|bj's wholesale( club)?|aldi|lidl|publix( super ?market.*)?|food lion.*|harris teeter.*|kroger.*|whole foods.*|trader joe's|sprouts.*|(the )?fresh market|lowe'?s foods?( store)?|ingles\b.*|bi-lo|piggly wiggly.*|save[- ]a[- ]lot|earth fare|safeway|albertsons|h-?e-?b\b.*|wegmans|giant( food)?|stop & shop|shoprite|hy-vee.*|meijer|winn-dixie|winco.*|food city|market basket|hannaford|ralphs|vons)$/i, osm: "shop='supermarket' OR name IN ('Walmart','Walmart Supercenter','Target','Costco')", acres: [4, 12], zones: ["Commercial", "Mixed", "Planned"], sqft: 45000, floors: 1, park: 4.5 },
  bank: { reach: 10, name: "Bank branch", one: "bank branch", noun: "bank branches", tax: /^(bank_or_credit_union|bank|credit_union)$/, osm: "amenity='bank'", osmLayer: "Amenities", acres: [0.8, 2.5], zones: ["Commercial", "Mixed", "Planned"], sqft: 3500, floors: 1, park: 5 },
  storage: { name: "Self storage", one: "self storage facility", noun: "self storage facilities", tax: /^(self_storage_facility|storage_facility)$/, osm: "shop='storage_rental'", acres: [2.5, 7], zones: ["Commercial", "Industrial", "Mixed", "Planned"], sqft: 90000, floors: 3, park: 0.25 },
  homeimp: { name: "Home improvement", one: "home improvement store", noun: "home improvement stores", also: /^(lowe'?s( home improvement)?|the home depot|home depot|menards|ace hardware.*|true value.*|floor (&|and) decor|tractor supply.*|harbor freight.*|84 lumber)$/i, osm: "shop IN ('doityourself','hardware')", acres: [9, 20], zones: ["Commercial", "Planned", "Mixed"], sqft: 110000, floors: 1, park: 4 },
  qsr: { reach: 5, name: "Quick-service restaurant", one: "quick-service restaurant", noun: "quick-service restaurants", tax: /^(fast_food_restaurant|burger_restaurant|chicken_restaurant|coffee_shop|sandwich_shop)$/, osm: "amenity='fast_food'", osmLayer: "Amenities", acres: [0.7, 2], zones: ["Commercial", "Mixed", "Planned"], sqft: 2800, floors: 1, park: 12 },
  fuel: { reach: 10, name: "Gas and convenience", one: "gas and convenience store", noun: "gas stations", tax: /^(gas_station|truck_stop)$/, osm: "amenity='fuel'", osmLayer: "Amenities", acres: [1, 3], zones: ["Commercial", "Mixed", "Planned"], sqft: 5000, floors: 1, park: 6 },
  multifamily: { name: "Apartments", one: "apartment community", noun: "apartment communities", tax: /^(apartment_building|apartments|apartment_complex|apartment|condominium)$/, acres: [5, 25], zones: ["Residential", "Mixed", "Planned"], sub: /multi/i, sqft: 180000, floors: 4, park: 1.6 },
  industrial: { name: "Industrial or warehouse", one: "warehouse", noun: "warehouses", tax: /^(warehouse|distribution_service|industrial_facility|freight_and_cargo_service)$/, acres: [10, 60], zones: ["Industrial"], sqft: 150000, floors: 1, park: 0.7 },
  medical: { name: "Medical office", one: "medical office", noun: "medical offices", tax: /^(urgent_care_clinic|medical_center|doctors_office|outpatient_care_facility|primary_care_or_general_clinic|family_practice)$/, acres: [1, 5], zones: ["Commercial", "Mixed", "Planned"], sqft: 12000, floors: 1, park: 5 }
};
const baseName = s => String(s || "").toLowerCase().replace(/[’`]/g, "'").replace(/\b(supercenter|neighborhood market|home improvement|pharmacy|store|inc|llc|wholesale|supermarket|food (&|and) drug|bank|of .*)\b/g, "").replace(/^the /, "").replace(/[^a-z0-9]+/g, " ").trim();
async function competitors(use, area) { const box = T.bbox(area);
  const U = USES[use]; if (!U) return []; const rows = await Overture.read("places", ["place"], box, 14, area); const list = [];
  for (const r of rows) {
    const q = r.p, name = q["@name"] || ""; if (!name || /permanently_closed|temporarily_closed|closed/.test(q.operating_status || "") || (+q.confidence || 0) < 0.6) continue;
    const tax = js(q.taxonomy), cat = tax.primary || q.basic_category || ""; const notSame = /fuel|gas_station|pharmacy|atm|florist|auto|optical|vision|bakery|deli|money|mortgage|photo|garden/.test(cat);
    if (U.drop && U.drop.test(name)) continue; const brand = js(q.brand); const branded = !U.chain || !!(brand.names && brand.names.primary); if (!((U.tax && U.tax.test(cat) && branded) || (U.also && U.also.test(name.trim()) && !notSame))) continue; if (use === "bank" && /\batm\b|mortgage|advisor|officer/i.test(name)) continue;
    const g = r.geo().coordinates; if (g[0] < box[0] || g[0] > box[2] || g[1] < box[1] || g[1] > box[3]) continue;
    const ad = (js(q.addresses) || [])[0] || {}; list.push({ name, key: baseName(name), lon: g[0], lat: g[1], address: [ad.freeform, ad.locality].filter(Boolean).join(", "), conf: +q.confidence });
  }
  return mergeNear(list, 260);
}
function mergeNear(list, metres) { const out = []; for (const a of list.sort((x, y) => (y.conf || 0) - (x.conf || 0))) { if (out.some(b => (a.address && a.address === b.address && /\d/.test(a.address) && b.key === a.key) || (b.key === a.key || (a.key && b.key && (b.key.startsWith(a.key + " ") || a.key.startsWith(b.key + " ") || b.key.endsWith(" " + a.key) || a.key.endsWith(" " + b.key)))) && Math.hypot((a.lon - b.lon) * Math.cos(a.lat * Math.PI / 180), a.lat - b.lat) * 111320 < metres)) continue; out.push(a); } return out; }
/* Metro-wide store counts. OpenStreetMap keeps some stores as points and bigger ones as building outlines: both are read, then merged. */
async function metroStores(use, geometry, box) {
  const U = USES[use]; if (!U || !U.osm) return null; const q = { where: U.osm, ...bboxParams(box) }; const o = { name: "OpenStreetMap stores", timeout: 45000, max: 8000 };
  const [pts, bld] = await Promise.all([queryAll(ESRI_OSM + "OSM_NA_" + (U.osmLayer || "Shops") + "/FeatureServer/0", { ...q, outFields: "name,brand" }, o),
  (async () => { const out = []; let off = 0; for (;;) { const d = await getJson(ESRI_OSM + "OSM_NA_Buildings/FeatureServer/0/query", { ...q, outFields: "name,brand", returnGeometry: false, returnCentroid: true, outSR: 4326, f: "json", resultOffset: off || null }, o); const fs = d.features || []; out.push(...fs.filter(f => f.centroid).map(f => ({ properties: f.attributes, geometry: { coordinates: [f.centroid.x, f.centroid.y] } }))); off += fs.length; if (!d.exceededTransferLimit || !fs.length || off > 8000) return out; } })()]);
  const all = [...pts, ...bld].map(f => ({ name: f.properties.brand || f.properties.name || "", lon: f.geometry.coordinates[0], lat: f.geometry.coordinates[1] })).filter(s => s.name && T.booleanPointInPolygon([s.lon, s.lat], geometry)).map(s => ({ ...s, key: baseName(s.name) })); return mergeNear(all, 260);
}
async function surroundings(box) {
  const [base, bld, road] = await Promise.all([Overture.read("base", ["infrastructure", "water"], box, 13), Overture.read("buildings", ["building"], box, 14), Overture.read("transportation", ["segment"], box, 14)]);
  const bb = T.bboxPolygon(box).geometry; const inBox = g => { try { return T.booleanIntersects(g, bb); } catch (e) { return false; } }; const out = { power: [], substations: [], water: [], buildings: [], roads: [] };
  for (const r of base) { const c = r.p.class, g = r.geo(); if (!inBox(g)) continue; if (r.layer === "infrastructure") { if (/^(power_line|minor_line|cable)$/.test(c) && /Line/.test(g.type)) { const t = js(r.p.source_tags), kv = Math.max(0, ...String(t.voltage || "").split(";").map(v => +v / 1000 || 0)); out.power.push({ geometry: g, kind: c, kv: kv || null, under: /underground|cable/.test((t.location || "") + c) }); } else if (c === "substation" && /Polygon/.test(g.type)) out.substations.push({ geometry: g }); } else if (!/swimming_pool|fountain/.test(c)) out.water.push({ geometry: g, kind: c, line: /Line/.test(g.type) }); }
  const ids = new Map(); for (const r of bld) { const g = r.geo(); if (!/Polygon/.test(g.type) || !inBox(g)) continue; const a = T.area(g), had = ids.get(r.p.id); if (!had || had.area < a) ids.set(r.p.id, { geometry: g, area: a, kind: r.p.class || r.p.subtype || "", name: r.p["@name"] || "" }); } out.buildings = [...ids.values()];
  for (const r of road) { if (r.p.subtype !== "road" || /footway|path|steps|cycleway|track|driveway|parking_aisle|service|pedestrian|unknown/.test(r.p.class + " " + (r.p.subclass || ""))) continue; const g = r.geo(); if (/Line/.test(g.type) && inBox(g)) out.roads.push({ geometry: g, kind: r.p.class, name: r.p["@name"] || "" }); } return out;
}

/* ---------- Land constraints, elevation, traffic ---------- */
const floodAreas = box => queryAll(ESRI_LIVING + "USA_Flood_Hazard_Reduced_Set_gdb/FeatureServer/0", { where: "SFHA_TF='T'", ...bboxParams(box), outFields: "FLD_ZONE", geometryPrecision: 6 }, { name: "FEMA flood map" });
const wetlandAreas = box => queryAll(ESRI_LIVING + "USA_Wetlands/FeatureServer/0", { where: "1=1", ...bboxParams(box), outFields: "WETLAND_TYPE", geometryPrecision: 6 }, { name: "Wetlands map" });
async function elevationGrid(box, z = 15) {
  const n = 2 ** z, fx = lon => (lon + 180) / 360 * n, fy = lat => { const r = lat * Math.PI / 180; return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n; }; const x0 = Math.floor(fx(box[0])), x1 = Math.floor(fx(box[2])), y0 = Math.floor(fy(box[3])), y1 = Math.floor(fy(box[1])); if ((x1 - x0 + 1) * (y1 - y0 + 1) > 30) return elevationGrid(box, z - 1);
  const px = new Map(); await Promise.all([...Array(x1 - x0 + 1)].flatMap((_, i) => [...Array(y1 - y0 + 1)].map(async (_, j) => { const x = x0 + i, y = y0 + j; const img = new Image(); img.crossOrigin = "anonymous"; await new Promise((ok, no) => { const t = setTimeout(() => no(new SourceError("Elevation took too long.", "slow")), 20000); img.onload = () => { clearTimeout(t); ok(); }; img.onerror = () => { clearTimeout(t); no(new SourceError("Elevation could not be reached.", "offline")); }; img.src = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`; }); const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0); px.set(x + "/" + y, g.getImageData(0, 0, 256, 256).data); })));
  return (lon, lat) => { const X = fx(lon), Y = fy(lat), d = px.get(Math.floor(X) + "/" + Math.floor(Y)); if (!d) return null; const k = (Math.min(255, Math.floor((Y % 1) * 256)) * 256 + Math.min(255, Math.floor((X % 1) * 256))) * 4; return (d[k] * 256 + d[k + 1] + d[k + 2] / 256 - 32768) * FT; };
}
async function trafficNear(geometry, maxFt = 400) {
  const box = padBox(T.bbox(geometry), maxFt / 5280); const fs = await queryAll(HPMS, { where: "AADT>0", ...bboxParams(box), outFields: "RouteName,RouteNumber,AADT,DATA_YEAR,THROUGH_LANES,F_SYSTEM,ACCESS_CONTROL" }, { name: "Traffic counts" });
  const near = T.buffer(T.polygon(geometry.type === "Polygon" ? geometry.coordinates : geometry.coordinates[0]), maxFt / FT, { units: "meters" }); const by = new Map(); for (const f of fs) { if (!f.geometry || !T.booleanIntersects(f, near)) continue; const a = f.properties, k = nice(String(a.RouteName || "").replace(/_/g, " / ")).replace(/\b([a-z]{2}|i|us|sr|cr|fm)-(?=\d)/gi, s => s.toUpperCase()) || "the adjoining road"; const h = by.get(k); if (!h || h.aadt < a.AADT) by.set(k, { road: k, aadt: a.AADT, year: a.DATA_YEAR, lanes: a.THROUGH_LANES, limited: +a.F_SYSTEM === 1 || +a.F_SYSTEM === 2 || +a.ACCESS_CONTROL === 1 }); } return [...by.values()].sort((a, b) => b.aadt - a.aadt).slice(0, 4);
}

/* ---------- Drive times and people ---------- */
const driveCache = new Map();
async function driveAreas(lon, lat, minutes) {
  const key = [lon.toFixed(4), lat.toFixed(4), minutes].join(); if (driveCache.has(key)) return driveCache.get(key);
  const d = await getJson("https://valhalla1.openstreetmap.de/isochrone", { json: JSON.stringify({ locations: [{ lat, lon }], costing: "auto", contours: minutes.map(time => ({ time })), polygons: true, denoise: 0.6, generalize: 150 }) }, { name: "Drive times", tries: 3 });
  const out = minutes.map(m => { const fs = (d.features || []).filter(f => Math.round(f.properties.contour) === m).sort((a, b) => T.area(b) - T.area(a)); return fs[0] ? { min: m, geometry: fs[0].geometry } : null; }).filter(Boolean); if (out.length < minutes.length) throw new SourceError("Drive times are not available here.", "source"); driveCache.set(key, out); return out;
}
const acsCache = new Map(); let ACS_RELEASE = null;
async function acs(tables, geos) { const key = tables + "|" + geos.join(); if (acsCache.has(key)) return acsCache.get(key); const d = await getJson("https://api.censusreporter.org/1.0/data/show/latest", { table_ids: tables, geo_ids: geos.join(",") }, { name: "Census data", timeout: 45000 }); ACS_RELEASE = d.release || ACS_RELEASE; const out = { data: d.data || {}, release: d.release, geography: d.geography || {} }; acsCache.set(key, out); return out; }
const est = (row, table, n) => { const v = row && row[table] && row[table].estimate && row[table].estimate[table + String(n).padStart(3, "0")]; return v == null ? null : v; };
const INCOME_TOPS = [10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 100, 125, 150, 200, Infinity].map(v => v * 1000);
/* Medians cannot be averaged, so the area's median is read from its combined household income brackets. */
function medianFromBins(bins) { const tot = bins.reduce((a, b) => a + b, 0); if (tot < 1) return null; let c = 0, lo = 0; for (let i = 0; i < 16; i++) { if (c + bins[i] >= tot / 2) return INCOME_TOPS[i] === Infinity ? 200000 : lo + (INCOME_TOPS[i] - lo) * (tot / 2 - c) / bins[i]; c += bins[i]; lo = INCOME_TOPS[i]; } return null; }
const bgCache = new Map();
async function blockGroups(box) {
  const key = box.map(v => v.toFixed(3)).join(); if (bgCache.has(key)) return bgCache.get(key); const fs = await queryAll(TIGER + "tigerWMS_Current/MapServer/10", { where: "1=1", ...bboxParams(box), outFields: "GEOID", maxAllowableOffset: 0.0003, geometryPrecision: 5 }, { name: "Census boundaries" }); if (fs.capped) throw new SourceError("That area is too large for a people count.", "query");
  const counties = [...new Set(fs.map(f => f.properties.GEOID.slice(0, 5)))]; const rows = {}; await Promise.all(counties.map(async c => Object.assign(rows, (await acs("B01003,B19001,B25003", ["150|05000US" + c])).data))); const out = fs.map(f => ({ f, a: T.area(f), box: T.bbox(f), row: rows["15000US" + f.properties.GEOID] })); bgCache.set(key, out); return out;
}
async function peopleIn(areas) {
  const all = T.bbox(T.featureCollection(areas.map(a => ({ type: "Feature", properties: {}, geometry: a.geometry })))); const bgs = await blockGroups(all);
  return areas.map(area => { const ab = T.bbox(area.geometry), A = { type: "Feature", properties: {}, geometry: area.geometry }; let pop = 0, hh = 0, own = 0, rent = 0, missing = 0; const bins = Array(16).fill(0); for (const b of bgs) { if (b.box[0] > ab[2] || b.box[2] < ab[0] || b.box[1] > ab[3] || b.box[3] < ab[1]) continue; let x; try { x = T.intersect(T.featureCollection([A, b.f])); } catch (e) { missing++; continue; } if (!x) continue; const s = Math.min(1, T.area(x) / b.a); if (!b.row) { if (s > 0.02) missing++; continue; } pop += s * (est(b.row, "B01003", 1) || 0); hh += s * (est(b.row, "B19001", 1) || 0); own += s * (est(b.row, "B25003", 2) || 0); rent += s * (est(b.row, "B25003", 3) || 0); for (let i = 0; i < 16; i++) bins[i] += s * (est(b.row, "B19001", i + 2) || 0); } return { min: area.min, pop: Math.round(pop), hh: Math.round(hh), income: medianFromBins(bins), ownPct: own + rent ? own / (own + rent) : null, missing }; });
}
/* The metro around a point (or its county when it is outside any metro), against its state and the country. */
async function marketFor(lon, lat) {
  const at = async l => ((await getJson(TIGER + "tigerWMS_Current/MapServer/" + l + "/query", { ...pointParams(lon, lat), where: "1=1", outFields: "*", returnGeometry: false, f: "json" }, { name: "Census boundaries" })).features || []).map(f => f.attributes)[0]; const [metro, county] = await Promise.all([at(93), at(82)]); if (!county) throw new SourceError("No US county at that point.", "query");
  const st = county.STATE, geo = metro ? "31000US" + metro.GEOID : "05000US" + county.GEOID;
  const counties = metro ? await queryAll(TIGER + "tigerWMS_Current/MapServer/82", { where: `CBSA='${metro.GEOID}'`, outFields: "GEOID,BASENAME,STATE", maxAllowableOffset: 0.004, geometryPrecision: 4 }, { name: "Census boundaries" }) : await queryAll(TIGER + "tigerWMS_Current/MapServer/82", { where: `GEOID='${county.GEOID}'`, outFields: "GEOID,BASENAME,STATE", maxAllowableOffset: 0.002, geometryPrecision: 4 }, { name: "Census boundaries" }); const ids = counties.map(c => c.properties.GEOID);
  const inList = `GEOID IN (${ids.map(i => `'${i}'`).join(",")})`; const pop = async (svc, l) => { const d = await getJson(TIGER + svc + "/MapServer/" + l + "/query", { where: inList, outFields: "GEOID,POP100", returnGeometry: false, f: "json" }, { name: "Census counts" }); const fs = d.features || []; return fs.length === ids.length ? fs.reduce((s, f) => s + (+f.attributes.POP100 || 0), 0) : null; };
  const [stats, p10, p20, tracts, trInc] = await Promise.all([acs("B01003,B19013,B25003,B25002,B23025,B15003,C24030", [geo, "04000US" + st, "01000US"]), pop("tigerWMS_Census2010", 100).catch(() => null), pop("tigerWMS_Census2020", 82).catch(() => null),
  queryAll(TIGER + "tigerWMS_Current/MapServer/8", { where: ids.map(i => `(STATE='${i.slice(0, 2)}' AND COUNTY='${i.slice(2)}')`).join(" OR "), outFields: "GEOID", maxAllowableOffset: 0.003, geometryPrecision: 4 }, { name: "Census boundaries", timeout: 45000, max: 8000 }), Promise.all(ids.map(i => acs("B19013", ["140|05000US" + i]))).then(a => Object.assign({}, ...a.map(x => x.data)))]);
  const col = g => { const r = stats.data[g]; if (!r) return null; const e = (t, n) => est(r, t, n), pct = (a, b) => b ? a / b : null; let ba = 0; for (let i = 22; i <= 25; i++) ba += e("B15003", i) || 0; return { pop: e("B01003", 1), income: e("B19013", 1), own: pct(e("B25003", 2), e("B25003", 1)), vacant: pct(e("B25002", 3), e("B25002", 1)), units: e("B25002", 1), unemp: pct(e("B23025", 5), e("B23025", 3)), degree: pct(ba, e("B15003", 1)) }; };
  const C = stats.data[geo], ind = (m, f) => (est(C, "C24030", m) || 0) + (est(C, "C24030", f) || 0), totJobs = est(C, "C24030", 1); const jobs = [["Construction", 6, 33], ["Manufacturing", 7, 34], ["Wholesale trade", 8, 35], ["Retail trade", 9, 36], ["Transport and utilities", 10, 37], ["Information", 13, 40], ["Finance and real estate", 14, 41], ["Professional and business", 17, 44], ["Education and health", 21, 48], ["Hotels, food and leisure", 24, 51], ["Other services", 27, 54], ["Government", 28, 55]].map(([n, m, f]) => ({ name: n, share: totJobs ? ind(m, f) / totJobs : 0 })).sort((a, b) => b.share - a.share);
  return { name: metro ? metro.BASENAME : county.BASENAME + " County, " + ABBR[st], kind: metro ? "metro" : "county", county: county.BASENAME + " County", countyId: county.GEOID, state: STATE_NAME[ABBR[st]] || ABBR[st], counties, tracts: tracts.map(t => ({ geometry: t.geometry, income: est(trInc["14000US" + t.properties.GEOID], "B19013", 1) })), here: col(geo), st: col("04000US" + st), us: col("01000US"), p10, p20, jobs, release: stats.release, geometry: { type: "MultiPolygon", coordinates: counties.flatMap(c => c.geometry.type === "Polygon" ? [c.geometry.coordinates] : c.geometry.coordinates) } };
}
