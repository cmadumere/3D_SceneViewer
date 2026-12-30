/* ===== Land Logic geo engine: SDK loading, data adapters (live with offline fallback), spatial analysis, rendering ===== */
const SDK_BASE = "__SDK_BASE__"; // e.g. https://js.arcgis.com/5.2/@arcgis/core/
const GEO = { mods:null, map:null, view:null, is3D:false, layers:{}, status:{}, cache:new Map(), selected:null, aoi:null, onStatus:null, onSelect:null, onAoi:null, sketch:null, measurement:null, demDown:false, osmDataUsed:false, acsSource:null, currentBasemap:null };
const MOD_NAMES = ["config","Map","views/MapView","views/SceneView","Basemap","Graphic","layers/GraphicsLayer","layers/GeoJSONLayer","layers/FeatureLayer","layers/WebTileLayer","layers/TileLayer","layers/VectorTileLayer","geometry/Point","geometry/Polygon","geometry/Polyline","geometry/Extent","geometry/SpatialReference","geometry/support/jsonUtils","geometry/support/webMercatorUtils","widgets/Sketch","widgets/Measurement","widgets/Legend","widgets/LayerList","widgets/ScaleBar","widgets/Home","widgets/Expand","widgets/Attribution","geometry/operators/geodesicBufferOperator","geometry/operators/bufferOperator","geometry/operators/intersectionOperator","geometry/operators/areaOperator","geometry/operators/geodeticAreaOperator","geometry/operators/distanceOperator","geometry/operators/unionOperator","geometry/operators/containsOperator","geometry/operators/projectOperator","geometry/operators/centroidOperator","geometry/operators/simplifyOperator","geometry/operators/differenceOperator","geometry/operators/intersectsOperator","geometry/operators/convexHullOperator","geometry/operators/geodeticLengthOperator"];
async function loadSDK(){
  GEO.stage="loading modules"; let entries;
  if(window.$arcgis&&typeof window.$arcgis.import==="function"){ // the CDN loader: <script type="module" src="https://js.arcgis.com/5.2/">
    const loaded=await window.$arcgis.import(MOD_NAMES.map(n=>"@arcgis/core/"+n+".js")); entries=MOD_NAMES.map((n,i)=>[n.split("/").pop(), loaded[i]]);
  } else { // deep per-file ESM imports (documented for older releases; kept as a fallback)
    entries = await Promise.all(MOD_NAMES.map(async n=>{ const m=await import(SDK_BASE+n+".js"); return [n.split("/").pop(), m.default||m]; }));
  }
  const mods=Object.fromEntries(entries); GEO.stage="modules loaded";
  for(const [k,op] of Object.entries(mods)){ if(!/Operator$/.test(k)||!op) continue; // 5.2 prefers prefixed names (geodesicBufferExecute); alias the generic ones if a build lacks them
    const pre=k.replace(/Operator$/,""); for(const g of ["execute","executeMany","load","isLoaded","accelerateGeometry"]){ const pn=pre+g[0].toUpperCase()+g.slice(1); if(!op[g]&&op[pn]) { try{ op[g]=op[pn]; }catch(e){} } } }
  for(const k of ["geodesicBufferOperator","projectOperator","geodeticAreaOperator","geodeticLengthOperator"]){ const op=mods[k]; GEO.stage="loading operator "+k; if(op&&op.load&&!(op.isLoaded&&op.isLoaded())) await Promise.race([op.load(), new Promise((_,rej)=>setTimeout(()=>rej(new Error(k+" load timed out")),20000))]); } GEO.stage="operators ready";
  GEO.mods=mods; return mods;
}
const COS_LAT = Math.cos(35.45*Math.PI/180);
const SQFT_PER_ACRE=43560;
const setStatus=(key,patch)=>{ GEO.status[key]={...(GEO.status[key]||{}),...patch}; GEO.onStatus&&GEO.onStatus(GEO.status); };
GEO.setStatus=setStatus;
const fetchT=(url,opts={},ms=9000)=>{ const c=new AbortController(); const t=setTimeout(()=>c.abort(),ms); return fetch(url,{...opts,signal:c.signal}).finally(()=>clearTimeout(t)); };
async function arcgisQuery(layerUrl, params, ms){
  const body=new URLSearchParams({f:"json", outFields:"*", returnGeometry:"true", outSR:"4326", ...params});
  const r=await fetchT(layerUrl.replace(/\/$/,"")+"/query",{method:"POST",body},ms); if(!r.ok) throw new Error("HTTP "+r.status);
  const j=await r.json(); if(j.error) throw new Error(j.error.message||"service error"); return j;
}
/* Resolve configured field names against the live layer schema. A field value may be a string (used as is), an array of
   candidate names (first present wins, case-insensitive) or {re:"pattern"} (first field whose name matches).
   The result is cached on the source only when the schema probe succeeded (or none was needed); a failed probe is retried next call. */
async function resolveFields(src){
  if(src._f) return src._f; const needsProbe=Object.values(src.fields||{}).some(v=>v&&typeof v!=="string");
  let names=null, probed=!needsProbe;
  if(needsProbe){ try{ const r=await fetchT(src.url.replace(/\/$/,"")+"?f=json",{},8000); if(!r.ok) throw new Error("HTTP "+r.status); const j=await r.json(); if(j.error) throw new Error(j.error.message); names=(j.fields||[]).map(f=>f.name); src._meta={maxRecordCount:j.maxRecordCount, name:j.name, supportsPagination:!!(j.advancedQueryCapabilities&&j.advancedQueryCapabilities.supportsPagination), objectIdFieldName:j.objectIdField||j.objectIdFieldName||"OBJECTID"}; probed=true; }catch(e){ console.warn("schema probe failed",src.label||src.url,e.message); } }
  const out={};
  for(const [k,v] of Object.entries(src.fields||{})){
    if(!v) { out[k]=null; continue; }
    if(typeof v==="string") { out[k]=v; continue; }
    if(Array.isArray(v)) { out[k]= names? (v.find(c=>names.some(n=>n.toLowerCase()===c.toLowerCase()))||null) : v[0]; if(out[k]&&names) out[k]=names.find(n=>n.toLowerCase()===out[k].toLowerCase()); continue; }
    if(v.re) { const re=new RegExp(v.re,"i"); out[k]= names? (names.find(n=>re.test(n))||null) : (v.fallback||null); continue; }
    out[k]=null;
  }
  if(probed) src._f=out; return out;
}
function polyParam(geom){ // AOI polygon in 4326 as Esri JSON
  return {geometry:JSON.stringify({rings:geom.rings, spatialReference:{wkid:4326}}), geometryType:"esriGeometryPolygon", inSR:"4326", spatialRel:"esriSpatialRelIntersects"};
}
/* Esri JSON -> Graphics. Service rings arrive simple and clockwise, so only parcels (the left operand of every intersection) are simplified. */
function featuresToGraphics(fs, simplify=false){ const {jsonUtils,Graphic,simplifyOperator}=GEO.mods; const sr={wkid:4326}; return (fs.features||[]).map(f=>{ let g=f.geometry? jsonUtils.fromJSON({...f.geometry,spatialReference:sr}):null; if(simplify&&g&&g.type==="polygon") g=simplifyOperator.execute(g)||g; return new Graphic({geometry:g, attributes:f.attributes||{}}); }); }
/* GeoJSON (demo layers, isochrones) -> Graphics. RFC 7946 exteriors are counter-clockwise, which areaOperator reads as negative, so demo polygons keep the simplify pass (a few hundred small shapes). */
function geojsonToGraphics(fc){ const {Polygon,Point,Polyline,Graphic,simplifyOperator}=GEO.mods; const sr={wkid:4326}; return fc.features.map(f=>{ const g=f.geometry; let geom=null; if(g.type==="Polygon") geom=simplifyOperator.execute(new Polygon({rings:g.coordinates,spatialReference:sr})); else if(g.type==="MultiPolygon") geom=simplifyOperator.execute(new Polygon({rings:g.coordinates.flat(),spatialReference:sr})); else if(g.type==="Point") geom=new Point({longitude:g.coordinates[0],latitude:g.coordinates[1],spatialReference:sr}); else if(g.type==="LineString") geom=new Polyline({paths:[g.coordinates],spatialReference:sr}); return new Graphic({geometry:geom, attributes:{...f.properties}}); }); }
/* ---------- init ---------- */
GEO.init = async function(container, opts={}){
  const m=await loadSDK(); const {config,Map,MapView,GraphicsLayer}=m;
  if(opts.apiKey) config.apiKey=opts.apiKey;
  GEO.layers.context=new GraphicsLayer({title:"Context (flood, wetlands, zoning in area)", listMode:"show"});
  GEO.layers.tracts=new GraphicsLayer({title:"Census tracts used for trade areas", visible:false});
  GEO.layers.aadt=new GraphicsLayer({title:"Traffic counts (AADT)"});
  GEO.layers.parcels=new GraphicsLayer({title:"Candidate parcels"});
  GEO.layers.results=new GraphicsLayer({title:"Screen results"});
  GEO.layers.rings=new GraphicsLayer({title:"Trade areas and drive time"});
  GEO.layers.fit=new GraphicsLayer({title:"Test-fit concept"});
  GEO.layers.aoi=new GraphicsLayer({title:"Search area"});
  GEO.layers.tracked=new GraphicsLayer({title:"Tracked parcels (portfolio)"});
  GEO.currentBasemap=opts.basemap||CFG.basemaps[0].id;
  GEO.map=new Map({basemap:GEO.makeBasemap(GEO.currentBasemap), ground: opts.ground||"world-elevation", layers:[GEO.layers.tracts,GEO.layers.context,GEO.layers.aadt,GEO.layers.parcels,GEO.layers.results,GEO.layers.tracked,GEO.layers.rings,GEO.layers.fit,GEO.layers.aoi]});
  GEO.stage="creating view"; GEO.view=new MapView({container, map:GEO.map, center:CFG.home.center, zoom:CFG.home.zoom, popupEnabled:false, constraints:{snapToZoom:false}, ui:{components:[]}});
  GEO.addWidgets(GEO.view);
  GEO.view.on("click", async ev=>{ const ht=await GEO.view.hitTest(ev,{include:[GEO.layers.results,GEO.layers.parcels,GEO.layers.tracked]}); const g=ht.results.find(r=>r.graphic&&r.graphic.attributes&&r.graphic.attributes.__pid); if(g&&GEO.onSelect) GEO.onSelect(g.graphic.attributes.__pid); else if(!g&&GEO.onMapClick) GEO.onMapClick(ev.mapPoint); }); // an empty tap answers an open site-first flow (UI hook)
  GEO.stage="waiting for view"; try{ await Promise.race([GEO.view.when(), new Promise(r=>setTimeout(r,8000))]); }catch(e){ console.warn("view not ready", e); } GEO.stage="view ready";
  GEO.map.basemap.load().catch(()=>GEO.basemapFallback());
  return GEO;
};
GEO.makeBasemap=function(id){ const {Basemap,WebTileLayer,TileLayer,VectorTileLayer}=GEO.mods; const def=CFG.basemaps.find(b=>b.id===id)||CFG.basemaps[0];
  if(def.kind==="esri") return def.id; // keyless legacy id string; Basemap.fromId happens in Map
  if(def.kind==="style") return new Basemap({style:{id:def.style}});
  if(def.kind==="osm") return new Basemap({title:def.title, baseLayers:[new WebTileLayer({urlTemplate:def.url, copyright:def.copyright, subDomains:def.subDomains||undefined})]});
  if(def.kind==="tile") return new Basemap({title:def.title, baseLayers:[new TileLayer({url:def.url})]});
  if(def.kind==="vectortile") return new Basemap({title:def.title, baseLayers:[new VectorTileLayer({url:def.url})]});
  return def.id; };
GEO.setBasemap=function(id){ GEO.currentBasemap=id; GEO.map.basemap=GEO.makeBasemap(id); GEO.map.basemap.load&&GEO.map.basemap.load().catch(()=>GEO.basemapFallback()); };
GEO.basemapFallback=function(){ const fb=CFG.basemaps.find(b=>b.fallback); if(fb&&GEO.currentBasemap!==fb.id){ GEO.currentBasemap=fb.id; GEO.map.basemap=GEO.makeBasemap(fb.id); setStatus("basemap",{mode:"demo",note:"Esri basemap unavailable; using "+fb.title}); } };
/* Attribution text for package captions: basemap credit plus the ODbL line whenever OSM-derived routing or search results are on show */
GEO.basemapCredit=function(){ const def=CFG.basemaps.find(b=>b.id===GEO.currentBasemap); const osm=!!(def&&def.kind==="osm"); const parts=[osm? "Basemap © OpenStreetMap contributors":"Basemap: Powered by Esri, © Esri and partners"];
  const ringsOsm=!!(GEO.layers.rings&&GEO.layers.rings.graphics&&GEO.layers.rings.graphics.some(g=>g.attributes&&g.attributes.contour!=null)); if(GEO.osmDataUsed||ringsOsm) parts.push("Routing/search data © OpenStreetMap contributors"); return parts.join(". "); };
function tryAddAttribution(view){ const {Attribution}=GEO.mods; try{ view.ui.add(new Attribution({view}),"bottom-left"); }catch(e){ console.warn("attribution widget unavailable; static credits shown",e&&e.message); const el=document.getElementById("credits"); if(el) el.style.display="block"; } }
GEO.addWidgets=function(view){ const {Home,ScaleBar,Legend,LayerList,Expand,Sketch,Measurement,Attribution}=GEO.mods;
  tryAddAttribution(view); const tryAdd=(label,fn)=>{ try{ fn(); }catch(e){ console.warn("widget skipped:",label,e&&e.message); GEO.widgetErrors=(GEO.widgetErrors||[]).concat(label); } };
  tryAdd("home",()=>view.ui.add(new Home({view}),"top-right")); tryAdd("scalebar",()=>view.ui.add(new ScaleBar({view,unit:"dual"}),"bottom-right"));
  tryAdd("legend",()=>view.ui.add(new Expand({view, content:new Legend({view}), expandTooltip:"Legend"}),"top-right"));
  tryAdd("layerlist",()=>view.ui.add(new Expand({view, content:new LayerList({view}), expandTooltip:"Layers"}),"top-right"));
  if(!GEO.is3D){ tryAdd("sketch",()=>{ GEO.sketch=new Sketch({view, layer:GEO.layers.aoi, creationMode:"single", visibleElements:{createTools:{point:false,polyline:false,circle:true,rectangle:true,polygon:true},selectionTools:{"lasso-selection":false,"rectangle-selection":false},settingsMenu:false,undoRedoMenu:false}});
    GEO.sketch.on("create", ev=>{ if(ev.state==="complete"){ GEO.layers.aoi.removeAll(); GEO.layers.aoi.add(ev.graphic); ev.graphic.symbol=GEO.sym.aoi; GEO.aoi={name:"drawn area", geometry:GEO.to4326(ev.graphic.geometry)}; GEO.onAoi&&GEO.onAoi(GEO.aoi); } });
    GEO.sketch.on("update", ev=>{ if(ev.state==="complete"&&ev.graphics[0]){ GEO.aoi={name:"drawn area", geometry:GEO.to4326(ev.graphics[0].geometry)}; GEO.onAoi&&GEO.onAoi(GEO.aoi); } }); });
    tryAdd("measurement",()=>{ GEO.measurement=new Measurement({view}); view.ui.add(GEO.measurement,"bottom-right"); }); }
};
GEO.sym={ road:(v)=>({type:"simple-line",color:[80,80,90, v? 0.75:0.45],width: v? Math.min(5,1+v/12000):1.2}), aoi:{type:"simple-fill",color:[11,110,99,0.06],outline:{color:[11,110,99,1],width:2,style:"dash"}},
  pass:{type:"simple-fill",color:[11,110,99,0.55],outline:{color:[11,110,99,1],width:1.5}}, close:{type:"simple-fill",color:[224,181,74,0.5],outline:{color:[148,98,0,1],width:1.5}}, fail:{type:"simple-fill",color:[184,65,15,0.22],outline:{color:[184,65,15,0.9],width:1}},
  candidate:{type:"simple-fill",color:[81,97,106,0.08],outline:{color:[81,97,106,0.8],width:0.75}}, tracked:{type:"simple-fill",color:[0,0,0,0],outline:{color:[22,38,42,1],width:2.5}}, sel:{type:"simple-fill",color:[0,0,0,0],outline:{color:[22,38,42,1],width:4}},
  flood:{type:"simple-fill",color:[70,130,200,0.25],outline:{color:[70,130,200,0.8],width:0.5}}, wet:{type:"simple-fill",color:[60,160,120,0.3],outline:{color:[40,120,90,0.9],width:0.5}}, zoning:{type:"simple-fill",color:[0,0,0,0],outline:{color:[120,90,160,0.6],width:0.75,style:"dot"}},
  tract:{type:"simple-fill",color:[0,0,0,0],outline:{color:[150,150,150,0.6],width:0.5}}, ring:{type:"simple-fill",color:[11,110,99,0.05],outline:{color:[11,110,99,0.9],width:1.5}}, drive:{type:"simple-fill",color:[184,65,15,0.08],outline:{color:[184,65,15,0.9],width:1.5,style:"short-dash"}},
  aadt:v=>({type:"simple-marker",style:"circle",size:Math.max(5,Math.min(16,Math.sqrt(v||0)/16)),color:[22,38,42,0.75],outline:{color:[255,255,255,0.9],width:1}}),
  bldg:{type:"simple-fill",color:[11,110,99,0.85],outline:{color:[255,255,255,1],width:1}}, park:{type:"simple-fill",color:[255,255,255,0.75],outline:{color:[81,97,106,0.9],width:0.5}}, buildable:{type:"simple-fill",color:[0,0,0,0],outline:{color:[22,38,42,0.9],width:1,style:"dash"}}, dock:{type:"simple-fill",color:[81,97,106,0.5],outline:{color:[255,255,255,1],width:0.5}}, stack:{type:"simple-fill",color:[224,181,74,0.6],outline:{color:[148,98,0,1],width:0.5}} };
GEO.to4326=function(g){ const {webMercatorUtils}=GEO.mods; if(!g) return g; if(g.spatialReference&&(g.spatialReference.wkid===4326)) return g; if(g.spatialReference&&g.spatialReference.isWebMercator) return webMercatorUtils.webMercatorToGeographic(g); return GEO.mods.projectOperator.execute(g, GEO.mods.SpatialReference.WGS84); };
GEO.toMerc=function(g){ const {webMercatorUtils,SpatialReference,projectOperator}=GEO.mods; if(g.spatialReference&&g.spatialReference.isWebMercator) return g; if(g.spatialReference&&g.spatialReference.wkid===4326) return webMercatorUtils.geographicToWebMercator(g); return projectOperator.execute(g, SpatialReference.WebMercator); };
GEO.acres=g=>GEO.mods.geodeticAreaOperator.execute(g,{unit:"acres"});
GEO.sqft=g=>GEO.mods.geodeticAreaOperator.execute(g,{unit:"square-feet"});
GEO.feetBetween=(a,b)=>{ const {distanceOperator}=GEO.mods; const d=distanceOperator.execute(GEO.toMerc(a),GEO.toMerc(b),{unit:"meters"}); return d*COS_LAT*3.28084; };
/* ---------- 2D / 3D ---------- */
GEO.toggle3D=async function(container){ const {SceneView,MapView}=GEO.mods; const old=GEO.view; const vp=old.viewpoint; const map=GEO.map; old.container=null; GEO.is3D=!GEO.is3D;
  GEO.view=GEO.is3D? new SceneView({container, map, viewpoint:vp, popupEnabled:false, ui:{components:[]}}) : new MapView({container, map, viewpoint:vp, popupEnabled:false, ui:{components:[]}});
  GEO.addWidgets(GEO.view); GEO.view.on("click", async ev=>{ const ht=await GEO.view.hitTest(ev,{include:[GEO.layers.results,GEO.layers.parcels,GEO.layers.tracked]}); const g=ht.results.find(r=>r.graphic&&r.graphic.attributes&&r.graphic.attributes.__pid); if(g&&GEO.onSelect) GEO.onSelect(g.graphic.attributes.__pid); else if(!g&&GEO.onMapClick) GEO.onMapClick(ev.mapPoint); }); // an empty tap answers an open site-first flow (UI hook)
  try{ await GEO.view.when(); }catch(e){} return GEO.is3D; };
/* ---------- AOI ---------- */
GEO.setAoiFromExtent=function(){ const {Polygon}=GEO.mods; const ext=GEO.view.extent; if(!ext) return null; const poly=GEO.to4326(Polygon.fromExtent(ext)); GEO.layers.aoi.removeAll(); GEO.layers.aoi.add(new GEO.mods.Graphic({geometry:poly,symbol:GEO.sym.aoi})); GEO.aoi={name:"current map view",geometry:poly}; GEO.onAoi&&GEO.onAoi(GEO.aoi); return GEO.aoi; };
GEO.setAoiFromPlaces=function(jurisdictions){ const {Polygon,Graphic,unionOperator}=GEO.mods; const polys=jurisdictions.map(j=>CFG.places[j]).filter(Boolean).map(r=>new Polygon({rings:[r],spatialReference:{wkid:4326}})); if(!polys.length) return null; const u=polys.length>1? unionOperator.executeMany(polys):polys[0]; GEO.layers.aoi.removeAll(); GEO.layers.aoi.add(new Graphic({geometry:u,symbol:GEO.sym.aoi})); GEO.aoi={name:jurisdictions.join(", "),geometry:u}; GEO.onAoi&&GEO.onAoi(GEO.aoi); return GEO.aoi; };
GEO.clearAoi=function(){ GEO.layers.aoi.removeAll(); GEO.aoi=null; GEO.onAoi&&GEO.onAoi(null); };
GEO.startDraw=function(){ if(GEO.sketch) GEO.sketch.create("polygon"); };
/* Context cache key: the full extent (all four edges) plus the AOI name; optionally keyed on a passed geometry (openSite's 0.5-mile area) */
GEO.aoiKey=(geom)=>{ const g=geom||(GEO.aoi&&GEO.aoi.geometry); if(!g||!g.extent) return "none"; const e=g.extent; return [e.xmin,e.ymin,e.xmax,e.ymax].map(v=>v.toFixed(5)).join(",")+"|"+(GEO.aoi? GEO.aoi.name:""); };
const CTX_MAX=3; // LRU of context entries kept in GEO.cache
const cacheCtx=(key,ctx)=>{ const k="ctx:"+key; GEO.cache.delete(k); GEO.cache.set(k,ctx); const keys=[...GEO.cache.keys()].filter(x=>x.startsWith("ctx:")); while(keys.length>CTX_MAX) GEO.cache.delete(keys.shift()); }; // Map.set keeps an existing key's position, so delete first (true LRU)
/* ---------- data adapters ---------- */
GEO.mode=()=>APP.state.settings.dataMode||"auto";
/* Runs the live adapter unless Settings say demo; falls back to demo data in auto mode. Notes written by the live function (fallback source used,
   fallback layer used) are kept and merged with the truncation note; the returned record carries {mode,data,truncated,note}. */
async function liveOrDemo(key, liveFn, demoFn, label){
  const mode=GEO.mode(); const t0=performance.now(); setStatus(key,{mode:"busy",label,note:"",truncated:false});
  if(mode!=="demo"){ try{ const r=await liveFn(); const tr=!!r.truncated; const note=[(GEO.status[key]||{}).note||"", tr? "first "+r.length+" of more":""].filter(Boolean).join("; "); setStatus(key,{mode:"live",ms:Math.round(performance.now()-t0),count:r.length,note,truncated:tr}); return {mode:"live",data:r,truncated:tr,note}; }
    catch(e){ if(mode==="live"){ const note=String(e.message||e); setStatus(key,{mode:"err",ms:Math.round(performance.now()-t0),count:0,note,truncated:false}); return {mode:"err",data:[],error:e,truncated:false,note}; } setStatus(key,{note:"live failed ("+String(e.message||e).slice(0,60)+"); demo data"}); } }
  const r=await demoFn(); const note=(GEO.status[key]||{}).note||""; setStatus(key,{mode:"demo",ms:Math.round(performance.now()-t0),count:r.length,truncated:false}); return {mode:"demo",data:r,truncated:false,note};
}
/* Pages through a layer query with resultOffset; dedupes by object id (servers without pagination support resend page one), stops when a page
   brings nothing new, and flags out.truncated when the cap was hit while the server still had more or when duplicates appeared. */
async function pagedQuery(url, params, cap, ms){ const out=[]; const seen=new Set(); let offset=0, truncated=false; const page=Math.min(cap,1000);
  while(out.length<cap){ const j=await arcgisQuery(url,{...params,resultRecordCount:String(page),resultOffset:String(offset)},ms); const fs=j.features||[]; const oidF=j.objectIdFieldName||"OBJECTID"; let fresh=0, i=0;
    for(;i<fs.length;i++){ const f=fs[i]; const id=f.attributes? f.attributes[oidF]:undefined; if(id!=null){ if(seen.has(id)) continue; seen.add(id); } out.push(f); fresh++; if(out.length>=cap) break; }
    const more=!!j.exceededTransferLimit&&fs.length>0; if(fs.length&&fresh===0){ truncated=true; break; } if(out.length>=cap){ if(more||i<fs.length-1) truncated=true; break; } if(!more) break; offset+=fs.length; }
  out.truncated=truncated; return out; }
const keepT=(from,to)=>{ to.truncated=!!from.truncated; return to; };
const demoGraphics=(key)=>{ if(!GEO.cache.has("demo:"+key)) GEO.cache.set("demo:"+key, geojsonToGraphics(DEMO[key])); return GEO.cache.get("demo:"+key); };
const within=(graphics, aoi)=>{ const {intersectsOperator}=GEO.mods; return graphics.filter(g=>g.geometry&&intersectsOperator.execute(aoi,g.geometry)); };
/* parcels: normalized {pid,name,address,owner,jurisdiction,county,zoningAttr,acresAttr,landuse,geometry,source}; returns {mode,data,truncated,note} */
GEO.fetchParcels=async function(aoi, spec){
  const acresMin=Math.max(0.1,spec.fields.acresMin.value*0.85), acresMax=spec.fields.acresMax.value*1.15;
  const live=async()=>{ const out=[]; const srcs=CFG.sources.parcels.filter(s=>!s.counties||s.counties.some(c=>spec.fields.jurisdictions.value.some(j=>CFG.jurisdictionCounty[j]===c)));
    const errors=[]; const notes=[];
    for(let s of srcs){ let F; try{ F=await resolveFields(s); } catch(e){ errors.push(s.label); continue; }
      const acresWhere = F.acres? `${F.acres} >= ${acresMin} AND ${F.acres} <= ${acresMax}` : "1=1"; const where = s.where? `(${s.where}) AND (${acresWhere})` : acresWhere;
      let fs; try{ fs=await pagedQuery(s.url,{where,...polyParam(aoi)}, CFG.limits.parcels); }catch(e){ console.warn("parcel source failed",s.label,e.message); errors.push(s.label); if(s.fallback){ try{ const fb=s.fallback; const FB=await resolveFields(fb); const w2=FB.acres? `${FB.acres} >= ${acresMin} AND ${FB.acres} <= ${acresMax}`:"1=1"; fs=await pagedQuery(fb.url,{where: fb.where? `(${fb.where}) AND (${w2})`:w2,...polyParam(aoi)}, CFG.limits.parcels); s=Object.assign({},fb,{county:s.county,defaultJurisdiction:s.defaultJurisdiction}); F=FB; notes.push(s.county+": county service unreachable; statewide NC OneMap parcels used"); }catch(e2){ console.warn("fallback parcel source failed",e2.message); continue; } } else continue; }
      if(fs.truncated) out.truncated=true;
      const gs=featuresToGraphics({features:fs},true);
      for(const g of gs){ const a=g.attributes; const pick=k=>F[k]? a[F[k]]:undefined; const ownerTxt=[pick("owner"),pick("owner2")].filter(Boolean).join(" ").trim(); out.push({pid:String(pick("pin")||a.OBJECTID||a.objectid), name:(pick("address")||("Parcel "+(pick("pin")||""))).toString().trim(), address:(pick("address")||"").toString().trim(), owner:ownerTxt, jurisdiction:GEO.jurisdictionFor(pick("jurisdiction"), g.geometry, s.defaultJurisdiction), county:s.county, zoningAttr:pick("zoning")||null, acresAttr:pick("acres")!=null? +pick("acres"):null, landuse:pick("landuse")||"", geometry:g.geometry, source:s.label, sourceInfo:{label:s.label,vintage:s.vintage,licence:s.licence}}); } }
    if(!out.length) throw new Error(errors.length? "parcel services unreachable ("+errors.join(", ")+")":"no parcels returned in this area");
    if(notes.length) setStatus("parcels",{note:notes.join("; ")}); return out; };
  const demo=async()=>within(demoGraphics("parcels"),aoi).filter(g=>g.attributes.acres>=acresMin*0.5&&g.attributes.acres<=acresMax*1.5).map(g=>({pid:g.attributes.pin,name:g.attributes.name,address:g.attributes.address,owner:g.attributes.owner,jurisdiction:g.attributes.jurisdiction,county:g.attributes.county,zoningAttr:g.attributes.zoning,acresAttr:g.attributes.acres,landuse:g.attributes.landuse,slopeAttr:g.attributes.slopePct,deedRef:g.attributes.deedRef,geometry:g.geometry,source:"Demo parcels (synthetic)",sourceInfo:CFG.demoSources.parcels}));
  return liveOrDemo("parcels",live,demo,"County parcels");
};
GEO.jurisdictionFor=function(attr, geom, dflt){ if(attr){ const a=String(attr).toLowerCase(); for(const j of Object.keys(JURIS)) if(a.includes(j.toLowerCase().split(" ")[0])) return j; } if(geom){ const {Polygon,containsOperator,centroidOperator}=GEO.mods; const c=centroidOperator.execute(geom); for(const [j,ring] of Object.entries(CFG.places)){ if(containsOperator.execute(new Polygon({rings:[ring],spatialReference:{wkid:4326}}),c)) return j; } } return dflt||"Mecklenburg County"; };
/* ---------- spatial grid index (0.01 degree cells, about 1.1 km) over context features; candidates = cells touching the padded query extent ---------- */
const GRID_CELL=0.01;
const extOf=g=>{ if(!g) return null; if(g.type==="point") return {xmin:g.x,ymin:g.y,xmax:g.x,ymax:g.y}; const e=g.extent; return e? {xmin:e.xmin,ymin:e.ymin,xmax:e.xmax,ymax:e.ymax}:null; };
function gridIndex(items){ const cells=new Map(); const key=(cx,cy)=>cx+","+cy; let stamp=0;
  for(const it of items){ const e=it.ext; if(!e) continue; const x0=Math.floor(e.xmin/GRID_CELL),x1=Math.floor(e.xmax/GRID_CELL),y0=Math.floor(e.ymin/GRID_CELL),y1=Math.floor(e.ymax/GRID_CELL); for(let cx=x0;cx<=x1;cx++) for(let cy=y0;cy<=y1;cy++){ const k=key(cx,cy); let a=cells.get(k); if(!a){ a=[]; cells.set(k,a); } a.push(it); } }
  return { size:items.length, query(ext,pad=0){ if(!ext) return []; stamp++; const out=[]; const xa=ext.xmin-pad, xb=ext.xmax+pad, ya=ext.ymin-pad, yb=ext.ymax+pad; const x0=Math.floor(xa/GRID_CELL),x1=Math.floor(xb/GRID_CELL),y0=Math.floor(ya/GRID_CELL),y1=Math.floor(yb/GRID_CELL);
    for(let cx=x0;cx<=x1;cx++) for(let cy=y0;cy<=y1;cy++){ const a=cells.get(key(cx,cy)); if(!a) continue; for(const it of a){ if(it._s===stamp) continue; it._s=stamp; const e=it.ext; if(e.xmax<xa||e.xmin>xb||e.ymax<ya||e.ymin>yb) continue; out.push(it); } } return out; } }; }
/* Derived per-context structures: Mercator copies, extents, grids, tract areas and the apportionment memo. Idempotent; called by fetchContext. */
function indexContext(ctx){ if(ctx.grid) return ctx; const S=CFG.sources; const AS=(ctx.aadt&&ctx.aadt.src)||S.aadt;
  const aadtVal=a=>{ const F=AS.fields; const cands=Array.isArray(F.aadt)? F.aadt:[F.aadt]; for(const c of cands){ const raw=a[c]; const n=parseInt(String(raw??"").trim(),10); if(Number.isFinite(n)&&n>0) return {v:n, year:((F.year&&a[F.year])??(c.match(/(\d{4})/)||[])[1]??"")}; } if(a.aadt!=null) return {v:+a.aadt, year:a.year||""}; return {v:0,year:""}; };
  const RF=ctx.roads.fields||S.roads._f||Object.fromEntries(Object.entries(S.roads.fields).map(([k,v])=>[k,Array.isArray(v)? v[0]:v])); const roadVal=a=>{ const cands=Array.isArray(RF.aadt)? RF.aadt:[RF.aadt]; for(const c of cands){ if(!c) continue; const n=parseInt(String(a[c]??"").trim(),10); if(Number.isFinite(n)&&n>0) return {v:n,year:String((RF.year&&a[RF.year])||(c.match(/(\d{4})/)||[])[1]||"")}; } if(a.aadt!=null&&+a.aadt>0) return {v:+a.aadt,year:String(a.year||"")}; return {v:null,year:""}; };
  ctx.aadtM=ctx.aadt.filter(g=>g.geometry).map(g=>{ const a=g.attributes; const {v,year}=aadtVal(a); const F=AS.fields; const route=(F.route&&a[F.route])??a.route??""; const cross=F.cross? a[F.cross]:null; return {g, m:GEO.toMerc(g.geometry), ext:extOf(g.geometry), v, route:String(route).trim(), cross, year}; });
  const aadtGrid=gridIndex(ctx.aadtM); const {distanceOperator}=GEO.mods;
  // live NCDOT segments carry only the LRS RouteID (digits), while stations carry the street name (Located_On); a segment takes the name of the count station lying on it (<= 100 ft) so both describe the same route and the corner test, aadtRoad and the state-road regex compare names, not an id against a name
  const segName=(m,ext,raw)=>{ if(raw&&!/^\d+$/.test(raw)) return raw; let best=null, bd=Infinity; for(const a of aadtGrid.query(ext,0.0004)){ const d=distanceOperator.execute(m,a.m,{unit:"meters"})*COS_LAT*3.28084; if(d<bd){ bd=d; best=a; } } return (best&&bd<=100&&best.route)? best.route : (raw? "route "+raw:""); };
  ctx.roadsM=ctx.roads.filter(g=>g.geometry&&g.geometry.type==="polyline").map(g=>{ const a=g.attributes; const {v,year}=roadVal(a); const raw=String((RF.route&&a[RF.route])??a.name??a.route??"").trim(); const m=GEO.toMerc(g.geometry), ext=extOf(g.geometry); return {g, m, ext, route:segName(m,ext,raw), routeId:raw, v, year, state:a.state===true}; });
  const nameById=new Map(); for(const r of ctx.roadsM) if(r.routeId&&r.route&&!/^route \d+$/.test(r.route)) nameById.set(r.routeId,r.route); // a segment with no station on it takes the name a sibling segment of the same RouteID got
  for(const r of ctx.roadsM){ if(/^route \d+$/.test(r.route)&&nameById.has(r.routeId)) r.route=nameById.get(r.routeId); r.state=r.state||/^(NC|US|I)[ -]?\d/.test(r.route); }
  const TF=ctx.tracts.fields||S.tracts._f||S.tracts.fields; const {areaOperator}=GEO.mods;
  ctx.tractsA=ctx.tracts.filter(g=>g.geometry).map(g=>{ const a=g.attributes; const al=+a[TF.areaLand||"AREALAND"], aw=+a[TF.areaWater||"AREAWATER"]; const landFr=(Number.isFinite(al)&&Number.isFinite(aw)&&al>0&&al+aw>0)? al/(al+aw):1; return {g, area:Math.abs(areaOperator.execute(g.geometry)), landFr, ext:extOf(g.geometry)}; });
  const wrap=gs=>gs.filter(g=>g.geometry).map(g=>({g, ext:extOf(g.geometry)}));
  ctx.floodI=wrap(ctx.flood); ctx.wetI=wrap(ctx.wet); ctx.zoningI=wrap(ctx.zoning);
  ctx.grid={ flood:gridIndex(ctx.floodI), wet:gridIndex(ctx.wetI), zoning:gridIndex(ctx.zoningI), aadt:aadtGrid, roads:gridIndex(ctx.roadsM), tracts:gridIndex(ctx.tractsA) };
  ctx.apporCache=new Map(); return ctx; }
GEO.fetchContext=async function(aoi){
  const key=GEO.aoiKey(aoi); if(GEO.cache.has("ctx:"+key)){ const c=GEO.cache.get("ctx:"+key); cacheCtx(key,c); GEO.renderContext(c); return c; }
  const {geodesicBufferOperator}=GEO.mods; const aoi3=geodesicBufferOperator.execute(aoi,3.2,{unit:"miles"}); const aoiQ=geodesicBufferOperator.execute(aoi,0.3,{unit:"miles"});
  // polygon layers (NFHL, NWI, zoning, tracts) are heavy: 30 s per page, 6-decimal coordinates and a 2 m generalisation tolerance
  const q=async(src,geom,cap,poly)=>{ const F=await resolveFields(src); const params={where:src.where||"1=1",outFields:src.outFields||"*",...polyParam(geom)}; if(poly){ params.geometryPrecision="6"; params.maxAllowableOffset="0.00002"; } const fs=await pagedQuery(src.url,params,cap,poly? 30000:12000); const gs=keepT(fs,featuresToGraphics({features:fs})); gs.fields=F; return gs; }; // gs.fields: the resolved field map (also returned when the schema probe failed and src._f was not cached)
  const S=CFG.sources;
  const floodFilter=(g,F)=>{ const zone=String(g.attributes[F.zone]||"").trim().toUpperCase(); return String(g.attributes[F.sfha]||"").toUpperCase().startsWith("T")||/^(A|V)(E|H|O|R|99|\d*)?$/.test(zone); };
  const nwiFilter=gs=>{ const F=gs.fields||S.nwi._f||{}; const tf=F.type||(Array.isArray(S.nwi.fields.type)? S.nwi.fields.type.find(c=>gs.some(g=>g.attributes[c]!==undefined)):S.nwi.fields.type); const ex=S.nwi.excludeType; if(!tf||!ex) return gs; return keepT(gs,gs.filter(g=>String(g.attributes[tf]||"").trim().toLowerCase()!==ex.toLowerCase())); };
  const [flood,wet,aadt,zoning,tracts,roads]=await Promise.all([
    liveOrDemo("flood",()=>q(S.flood,aoiQ,CFG.limits.context,true).then(gs=>{ const F=gs.fields||S.flood._f||S.flood.fields; return keepT(gs,gs.filter(g=>floodFilter(g,F))); }),()=>within(demoGraphics("flood"),aoiQ),"FEMA flood zones"),
    liveOrDemo("nwi",()=>q(S.nwi,aoiQ,CFG.limits.context,true).then(nwiFilter),()=>within(demoGraphics("wetlands"),aoiQ),"Wetlands (NWI)"),
    liveOrDemo("aadt",async()=>{ try{ const gs=await q(S.aadt,aoiQ,CFG.limits.context); gs.src=S.aadt; return gs; }catch(e){ if(!S.aadt.fallback) throw e; console.warn("AADT 2025 stations failed, trying 2024 layer",e.message); const gs=await q(S.aadt.fallback,aoiQ,CFG.limits.context); gs.src=S.aadt.fallback; setStatus("aadt",{note:"2025 stations unavailable; "+S.aadt.fallback.label+" used"}); return gs; } },()=>within(demoGraphics("aadt"),aoiQ),"NCDOT traffic counts"),
    liveOrDemo("zoning",async()=>{ const all=[]; for(const z of S.zoning){ try{ const gs=await q(z,aoiQ,CFG.limits.context,true); const F=gs.fields||z._f||{}; gs.forEach(g=>{g.attributes.__code=F.code? g.attributes[F.code]:null; g.attributes.__jur=z.jurisdiction;}); if(gs.truncated) all.truncated=true; all.push(...gs);}catch(e){ console.warn("zoning source failed",z.label,e);} } if(!all.length) throw new Error("no zoning"); return all; },()=>within(demoGraphics("zoning"),aoiQ).map(g=>{g.attributes.__code=g.attributes.code; g.attributes.__jur=g.attributes.jurisdiction; return g;}),"Zoning districts"),
    liveOrDemo("acs",async()=>{ const gs=await q(S.tracts,aoi3,CFG.limits.tracts,true); const gf=(gs.fields&&gs.fields.geoid)||(S.tracts._f&&S.tracts._f.geoid)||"GEOID"; const geoids=gs.map(g=>String(g.attributes[gf])); const acs=await GEO.fetchACS(geoids); gs.forEach(g=>{ const r=acs.get(String(g.attributes[gf])); g.attributes.__pop=r? r.pop:0; g.attributes.__income=r? r.income:null; g.attributes.__workers=r? r.workers:null; }); return gs; },()=>within(demoGraphics("tracts"),aoi3).map(g=>{g.attributes.__pop=g.attributes.pop; g.attributes.__income=g.attributes.medianIncome; g.attributes.__workers=g.attributes.workers; return g;}),"Census tracts + ACS"),
    liveOrDemo("roads",()=>q(S.roads,aoiQ,CFG.limits.context),()=>within(demoGraphics("roads"),aoiQ),"NCDOT traffic segments")
  ]);
  const ctx={flood:flood.data,wet:wet.data,aadt:aadt.data,zoning:zoning.data,tracts:tracts.data,roads:roads.data,aoiQ,aoi3,modes:{flood:flood.mode,nwi:wet.mode,aadt:aadt.mode,zoning:zoning.mode,acs:tracts.mode,roads:roads.mode},truncated:{flood:flood.truncated,nwi:wet.truncated,zoning:zoning.truncated,aadt:aadt.truncated,roads:roads.truncated,tracts:tracts.truncated}};
  indexContext(ctx); cacheCtx(key,ctx); GEO.renderContext(ctx); return ctx;
};
GEO.fetchACS=async function(geoids){ const S=CFG.sources.acs; const out=new Map(); const num=v=>{const n=+v; return (Number.isFinite(n)&&n>=0&&n<1e9)? n:null;};
  const viaReporter=async()=>{ const R=S.reporter; const chunks=[]; for(let i=0;i<geoids.length;i+=R.chunk||80) chunks.push(geoids.slice(i,i+(R.chunk||80)));
    for(const ch of chunks){ const url=`${R.url}?table_ids=${R.tables.join(",")}&geo_ids=${ch.map(g=>"14000US"+g).join(",")}`; const r=await fetchT(url,{},15000); if(!r.ok) throw new Error("Census Reporter "+r.status); const j=await r.json(); const d=j.data||{};
      for(const g of ch){ const rec=d["14000US"+g]; if(!rec) continue; const est=t=>rec[t]&&rec[t].estimate||{}; out.set(g,{pop:num(est(R.popTable)[R.popCol])||0, income:num(est(R.incomeTable)[R.incomeCol]), workers:R.workersTable? num(est(R.workersTable)[R.workersCol]):null}); } }
    if(!out.size) throw new Error("Census Reporter returned no tracts"); GEO.acsSource=R.label; return out; };
  const viaCensusApi=async()=>{ const key=APP.state.settings.censusKey; if(!key) throw new Error("Census Data API needs a key (Settings)"); const counties=[...new Set(geoids.map(g=>g.slice(0,5)))];
    for(const c of counties){ const url=`${S.base}?get=${S.vars.join(",")}&for=tract:*&in=state:${c.slice(0,2)}%20county:${c.slice(2)}&key=${encodeURIComponent(key)}`; const r=await fetchT(url,{},12000); if(!r.ok) throw new Error("Census API "+r.status); const rows=await r.json(); const h=rows[0]; const ix=k=>h.indexOf(k);
      for(const row of rows.slice(1)){ const geoid=row[ix("state")]+row[ix("county")]+row[ix("tract")]; out.set(geoid,{pop:num(row[ix(S.popVar)])||0, income:num(row[ix(S.incomeVar)]), workers:S.workersVar? num(row[ix(S.workersVar)]):null}); } }
    GEO.acsSource=S.label; return out; };
  try{ return await viaReporter(); } catch(e){ console.warn("Census Reporter failed, trying Census API", e.message); return await viaCensusApi(); } };
GEO.renderContext=function(ctx){ const {Graphic}=GEO.mods; const L=GEO.layers; L.context.removeAll(); L.aadt.removeAll(); L.tracts.removeAll(); const cg=[], ag=[], tg=[];
  for(const g of ctx.flood) if(g.geometry) cg.push(new Graphic({geometry:g.geometry,symbol:GEO.sym.flood,attributes:{kind:"flood"}})); for(const g of ctx.wet) if(g.geometry) cg.push(new Graphic({geometry:g.geometry,symbol:GEO.sym.wet,attributes:{kind:"wetland"}})); for(const g of ctx.zoning) if(g.geometry) cg.push(new Graphic({geometry:g.geometry,symbol:GEO.sym.zoning,attributes:{kind:"zoning"}}));
  for(const r of (ctx.roadsM||[])) ag.push(new Graphic({geometry:r.g.geometry,symbol:GEO.sym.road(r.v),attributes:{kind:"road",route:r.route,aadt:r.v}}));
  for(const a of (ctx.aadtM||[])) ag.push(new Graphic({geometry:a.g.geometry,symbol:GEO.sym.aadt(a.v),attributes:{aadt:a.v,route:a.route}})); for(const g of ctx.tracts) if(g.geometry) tg.push(new Graphic({geometry:g.geometry,symbol:GEO.sym.tract}));
  L.context.addMany(cg); L.aadt.addMany(ag); L.tracts.addMany(tg); };
/* ---------- per-parcel metrics ---------- */
const normRoute=r=>String(r).split(" (")[0].replace(/\s+(N|S|E|W|NB|SB|EB|WB)$/i,"").trim().toLowerCase();
GEO.metricsFor=function(p, ctx, opts={}){
  const {intersectionOperator,areaOperator,geodesicBufferOperator,centroidOperator,containsOperator,intersectsOperator,distanceOperator}=GEO.mods; indexContext(ctx); const G=ctx.grid;
  const geom=p.geometry; const acres=GEO.acres(geom); const areaSf=GEO.sqft(geom); const areaDeg=Math.abs(areaOperator.execute(geom))||1e-12; const centroid=centroidOperator.execute(geom); const pm=GEO.toMerc(geom); const E=geom.extent;
  if(intersectsOperator.accelerateGeometry){ try{ intersectsOperator.accelerateGeometry(geom); }catch(e){} }
  // overlap share from grid candidates only; ratios use planar degree areas on both sides so the units cancel
  const shareOf=(cands)=>{ let s=0, first=null; for(const c of cands){ if(!intersectsOperator.execute(geom,c.g.geometry)) continue; if(!first) first=c.g; const i=intersectionOperator.execute(geom,c.g.geometry); if(i&&i.type==="polygon") s+=Math.abs(areaOperator.execute(i)); } return {share:Math.min(1,s/areaDeg), first}; };
  const fl=shareOf(G.flood.query(E,0)); const we=shareOf(G.wet.query(E,0)); const floodShare=fl.share, wetShare=we.share;
  const floodZone=(()=>{ const f=fl.first; const F=CFG.sources.flood._f||CFG.sources.flood.fields; return f? (f.attributes[F.zone]||f.attributes.zone||"A"):null; })();
  // traffic: counted stations within 1,000 ft (grid pad 0.0035 deg) and counted segments within 300 ft of the parcel
  const near=[]; for(const a of G.aadt.query(E,0.0035)){ const d=distanceOperator.execute(pm,a.m,{unit:"meters"})*COS_LAT*3.28084; if(d<=1000) near.push({...a,d}); }
  const segs=[]; for(const r of G.roads.query(E,0.0011)){ const d=distanceOperator.execute(pm,r.m,{unit:"meters"})*COS_LAT*3.28084; if(d<=300) segs.push({...r,d}); }
  for(const sgm of segs){ if(sgm.v) near.push({g:sgm.g,m:sgm.m,v:sgm.v,route:sgm.route,year:sgm.year,d:sgm.d,segment:true}); }
  near.sort((x,y)=>(y.v-x.v)||(x.d-y.d)); const best=near[0]; // highest count, nearest on ties
  // corner = two distinct routes among segments within 150 ft and count stations within 300 ft (union); a station lying on a frontage segment (< 60 ft) is that segment's road, so it is not counted again under its own name
  const frontage=segs.filter(sg=>sg.d<=150); const onFrontage=n=>frontage.some(sg=>distanceOperator.execute(n.m,sg.m,{unit:"meters"})*COS_LAT*3.28084<60); const routes300=[...new Set([...frontage.map(sg=>normRoute(sg.route)), ...near.filter(n=>n.d<=300&&!n.segment&&!onFrontage(n)).map(n=>normRoute(n.route))].filter(Boolean))];
  // zoning: district containing the centroid (else intersecting), from grid candidates
  let zoning=p.zoningAttr||null, zJur=p.jurisdiction; if(!zoning){ const zc=G.zoning.query(E,0); const z=zc.find(c=>containsOperator.execute(c.g.geometry,centroid))||zc.find(c=>intersectsOperator.execute(c.g.geometry,geom)); if(z){ zoning=z.g.attributes.__code; zJur=z.g.attributes.__jur||zJur; } }
  // trade areas: land-area-apportioned tract population in 2 and 3 mile geodesic rings, memoised per 0.002 degree (about 200 m) centroid cell
  const appor=(ring)=>{ let pop=0, incW=0, incPop=0, workers=0; if(intersectsOperator.accelerateGeometry){ try{ intersectsOperator.accelerateGeometry(ring); }catch(e){} } for(const t of G.tracts.query(ring.extent,0)){ if(!intersectsOperator.execute(ring,t.g.geometry)) continue; const i=intersectionOperator.execute(ring,t.g.geometry); if(!i) continue; const fr=Math.min(1,Math.abs(areaOperator.execute(i))/((t.area*t.landFr)||1e-12)); const pp=(t.g.attributes.__pop||0)*fr; pop+=pp; if(t.g.attributes.__income!=null){incW+=t.g.attributes.__income*pp; incPop+=pp;} workers+=(t.g.attributes.__workers||0)*fr; } return {pop, income: incPop? incW/incPop:null, workers}; };
  const qk=Math.round(centroid.x/0.002)+","+Math.round(centroid.y/0.002); let A=ctx.apporCache.get(qk); if(!A){ const ring2=geodesicBufferOperator.execute(centroid,2,{unit:"miles"}), ring3=geodesicBufferOperator.execute(centroid,3,{unit:"miles"}); A={a2:appor(ring2),a3:appor(ring3)}; ctx.apporCache.set(qk,A); } const {a2,a3}=A;
  const sources={ parcels:{...p.sourceInfo,mode:p.source&&p.source.startsWith("Demo")?"demo":"live"}, aadt:GEO.srcInfo("aadt",ctx.modes.aadt), fema:GEO.srcInfo("flood",ctx.modes.flood), nwi:GEO.srcInfo("nwi",ctx.modes.nwi), zoning:GEO.srcInfo("zoning",ctx.modes.zoning), acs:GEO.srcInfo("acs",ctx.modes.acs), dem:GEO.srcInfo("dem",p.slopeAttr!=null?"demo":"live"), storage:{...CFG.demoSources.storage,mode:"demo"} };
  return { pid:p.pid, acres, areaSf, centroid, geometry:geom, jurisdiction:zJur||p.jurisdiction, aadtMax:best? best.v:null, aadtRoad:best? best.route:null, aadtYear:best? best.year:null, aadtDistFt:best? best.d:null, routesNear:routes300, corner:routes300.length>=2, stateRoad:segs.some(sg=>sg.state)||near.some(n=>/NC-|US-|I-|\bSR\b|\bNC\b|\bUS\b/.test(String(n.route))||n.g.attributes.state===true), frontageRoads:routes300, pop2:a2.pop, pop3:a3.pop, income:a3.income, workers3:a3.workers, storagePerCap: opts.storagePerCap!=null? opts.storagePerCap:null, zoning, floodShare, floodZone, wetlandShare:wetShare, slopePct:p.slopeAttr!=null? p.slopeAttr:null, owner:p.owner, deedRef:p.deedRef||"", sources };
};
/* Source descriptor for a fact; "err" (live-only mode, service down) is its own mode so the fact reads "not checked" rather than citing demo data */
GEO.srcInfo=function(key,mode){ if(mode==="err") return {label:"not checked (service unavailable)", vintage:"", licence:"", mode:"err"}; const live=CFG.liveSources[key]; const demo=CFG.demoSources[key]; const s=(mode==="live"&&live)? live : demo; const o={...s, mode: mode==="live"?"live":"demo"}; if(key==="acs"&&mode==="live"&&GEO.acsSource) o.label="Census TIGERweb tracts (2020 vintage) + "+GEO.acsSource; return o; };
/* ---------- elevation / slope (live USGS 3DEP, then EPQS for shortlisted parcels; after one 3DEP failure the session goes straight to EPQS) ---------- */
GEO.slopeFor=async function(geom){ const {containsOperator,Point}=GEO.mods; const ext=geom.extent; const sr={wkid:4326};
  const pts=[]; for(let i=0;i<4;i++) for(let j=0;j<4;j++){ const x=ext.xmin+(i+0.5)/4*ext.width, y=ext.ymin+(j+0.5)/4*ext.height; if(containsOperator.execute(geom,new Point({x,y,spatialReference:sr}))) pts.push([x,y]); }
  if(pts.length<3){ const c=ext.center; pts.push([c.x,c.y],[ext.xmin,ext.ymin],[ext.xmax,ext.ymax]); }
  let zs=[]; let src="dem";
  try{ if(GEO.demDown) throw new Error("3DEP marked unavailable this session"); const S=CFG.sources.dem3dep; const body=new URLSearchParams({geometry:JSON.stringify({points:pts,spatialReference:sr}),geometryType:"esriGeometryMultipoint",returnFirstValueOnly:"true",f:"json"}); const r=await fetchT(S.url.replace(/\/$/,"")+"/getSamples",{method:"POST",body},12000); if(!r.ok) throw new Error("3DEP "+r.status); const j=await r.json(); if(j.error) throw new Error(j.error.message); zs=(j.samples||[]).map(s=>+s.value).filter(Number.isFinite); if(zs.length<3) throw new Error("3DEP returned too few samples"); }
  catch(e){ if(!GEO.demDown) console.warn("3DEP getSamples failed, trying EPQS", e.message); GEO.demDown=true; const S=CFG.sources.epqs; zs=[]; for(const [x,y] of pts.slice(0,5)){ const r=await fetchT(`${S.url}?x=${x}&y=${y}&units=Meters&wkid=4326&includeDate=false`,{},8000); if(!r.ok) throw new Error("EPQS "+r.status); const j=await r.json(); const z=+(j.value); if(!Number.isFinite(z)||z<-1000) throw new Error("EPQS no value"); zs.push(z); } src="epqs"; }
  const runFt=Math.max(50, Math.sqrt(GEO.sqft(geom))/1.4); const riseFt=(Math.max(...zs)-Math.min(...zs))*3.28084; return {slopePct:+(riseFt/runFt*100).toFixed(1), samples:zs.length, source:src}; };
/* ---------- rendering results ---------- */
GEO.renderResults=function(results, tracked){ const {Graphic}=GEO.mods; const L=GEO.layers; L.results.removeAll(); L.parcels.removeAll();
  L.results.addMany(results.map(r=>new Graphic({geometry:r.metrics.geometry, symbol:GEO.sym[r.eval.status], attributes:{__pid:r.parcel.pid, status:r.eval.status, score:r.eval.score}})));
  GEO.renderTracked(tracked||[]); };
GEO.renderTracked=function(parcels){ const {Graphic}=GEO.mods; GEO.layers.tracked.removeAll(); GEO.layers.tracked.addMany(parcels.filter(p=>p.geometry).map(p=>new Graphic({geometry:p.geometry,symbol:GEO.sym.tracked,attributes:{__pid:p.pid}}))); };
GEO.highlight=function(geom){ const {Graphic}=GEO.mods; GEO.layers.rings.removeAll(); GEO.layers.fit.removeAll(); if(GEO.selGraphic) GEO.layers.results.remove(GEO.selGraphic); GEO.selGraphic=new Graphic({geometry:geom,symbol:GEO.sym.sel}); GEO.layers.results.add(GEO.selGraphic); return GEO.view.goTo({target:geom.extent.clone().expand(2.2)},{duration:600}).catch(()=>{}); };
/* resolves when the view has finished drawing (view.updating false) or after ms, polled every 100 ms */
GEO.waitIdle=function(ms=2500){ return new Promise(res=>{ const t0=performance.now(); const tick=()=>{ if(!GEO.view||!GEO.view.updating||performance.now()-t0>=ms) return res(); setTimeout(tick,100); }; setTimeout(tick,100); }); };
GEO.drawRings=function(centroid, miles=[1,2,3]){ const {Graphic,geodesicBufferOperator}=GEO.mods; GEO.layers.rings.removeAll(); GEO.layers.rings.addMany(miles.map(mi=>new Graphic({geometry:geodesicBufferOperator.execute(centroid,mi,{unit:"miles"}),symbol:GEO.sym.ring,attributes:{miles:mi}}))); GEO.view.goTo({target:GEO.layers.rings.graphics.getItemAt(GEO.layers.rings.graphics.length-1).geometry.extent.clone().expand(1.15)},{duration:600}).catch(()=>{}); };
GEO.clearRings=function(){ GEO.layers.rings.removeAll(); };
GEO.driveTime=async function(centroid, minutes=[5,10]){ const S=CFG.sources.valhalla; const {Graphic,Polygon,geodesicBufferOperator}=GEO.mods; GEO.layers.rings.removeAll();
  try{ const body={locations:[{lat:centroid.latitude,lon:centroid.longitude}],costing:"auto",contours:minutes.map(m=>({time:m})),polygons:true,denoise:0.3,generalize:50};
    const r=await fetchT(S.url+"?json="+encodeURIComponent(JSON.stringify(body)),{},12000); if(!r.ok) throw new Error("Valhalla "+r.status); const fc=await r.json(); const gs=geojsonToGraphics(fc); gs.reverse().forEach(g=>{ g.symbol=GEO.sym.drive; }); GEO.layers.rings.addMany(gs); GEO.osmDataUsed=true; setStatus("drive",{mode:"live",note:"Valhalla isochrones; routing data © OpenStreetMap contributors"}); GEO.view.goTo({target:GEO.layers.rings.graphics.getItemAt(0).geometry.extent.clone().expand(1.15)},{duration:600}).catch(()=>{}); return {mode:"live",minutes}; }
  catch(e){ // fallback: straight-line equivalents at 25 mph average
    GEO.layers.rings.addMany(minutes.map(m=>new Graphic({geometry:geodesicBufferOperator.execute(centroid,m/60*25,{unit:"miles"}),symbol:GEO.sym.drive,attributes:{minutes:m}}))); setStatus("drive",{mode:"demo",note:"routing service unreachable; straight-line proxy at 25 mph"}); GEO.view.goTo({target:GEO.layers.rings.graphics.getItemAt(GEO.layers.rings.graphics.length-1).geometry.extent.clone().expand(1.15)},{duration:600}).catch(()=>{}); return {mode:"demo",minutes,error:String(e.message||e)}; } };
/* ---------- test-fit placement on the real parcel geometry ---------- */
const shoelace=r=>{ let s=0; for(let i=0;i<r.length-1;i++) s+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1]; return s/2; };
GEO.testFit=function(m, use, ctx){
  const {Graphic,Polygon,bufferOperator,intersectionOperator,differenceOperator,areaOperator,containsOperator,intersectsOperator,distanceOperator}=GEO.mods;
  const j=JURIS[m.jurisdiction]||JURIS["Mecklenburg County"]; const sb=j.setbacks; const pm=GEO.toMerc(m.geometry); const ftToM=f=>f/3.28084/COS_LAT; // mercator metres at this latitude
  if(ctx) indexContext(ctx); const G=ctx&&ctx.grid; const E=m.geometry.extent; const proto=(PROFILES[use]||PROFILES.grocer).proto;
  // frontage side: the edge of the largest ring nearest the closest counted station within 1,000 ft (else the longest edge)
  const ring=pm.rings.reduce((b,r)=>Math.abs(shoelace(r))>Math.abs(shoelace(b))? r:b, pm.rings[0]); let edges=[]; for(let i=0;i<ring.length-1;i++){ const a=ring[i], b=ring[i+1]; const len=Math.hypot(b[0]-a[0],b[1]-a[1]); edges.push({i,a,b,len,mid:[(a[0]+b[0])/2,(a[1]+b[1])/2]}); }
  let frontEdge=edges.reduce((x,y)=>y.len>x.len?y:x); const road=G? G.aadt.query(E,0.0035).reduce((x,y)=>{ const d=distanceOperator.execute(pm,y.m,{unit:"meters"}); return (!x||d<x.d)?{d,m:y.m}:x; },null):null;
  if(road){ frontEdge=edges.reduce((x,y)=>{ const dy=Math.hypot(road.m.x-y.mid[0],road.m.y-y.mid[1]); const dx=Math.hypot(road.m.x-x.mid[0],road.m.y-x.mid[1]); return dy<dx? y:x; }); }
  // buildable = parcel shrunk by the side setback, minus front/rear strips measured from the parcel edge, minus flood and wetland
  let buildable=bufferOperator.execute(pm,-ftToM(sb.side)); if(!buildable||!buildable.rings.length) buildable=bufferOperator.execute(pm,-ftToM(5));
  const ang=Math.atan2(frontEdge.b[1]-frontEdge.a[1], frontEdge.b[0]-frontEdge.a[0]); const cx=pm.extent.center.x, cy=pm.extent.center.y;
  const rot=(x,y,t)=>[cx+(x-cx)*Math.cos(t)-(y-cy)*Math.sin(t), cy+(x-cx)*Math.sin(t)+(y-cy)*Math.cos(t)];
  const rotPoly=(poly,t)=>new Polygon({rings:poly.rings.map(r=>r.map(([x,y])=>rot(x,y,t))),spatialReference:pm.spatialReference});
  // rotate so the frontage is horizontal at the bottom; flip is decided once and reused for every exclusion and the un-rotation
  let R=rotPoly(buildable,-ang); const fm=rot(frontEdge.mid[0],frontEdge.mid[1],-ang); const flip=fm[1]>R.extent.center.y? -ang+Math.PI:-ang; if(flip!==-ang) R=rotPoly(buildable,flip);
  const RP=rotPoly(pm,flip); const ext=R.extent; const pext=RP.extent; const front=Math.max(ext.ymin,pext.ymin+ftToM(sb.front)), rear=Math.min(ext.ymax,pext.ymax-ftToM(sb.rear));
  let excludedSf=0; const exclusions=[]; if(G){ for(const c of [...G.flood.query(E,0),...G.wet.query(E,0)]){ if(intersectsOperator.execute(m.geometry,c.g.geometry)) exclusions.push(rotPoly(GEO.toMerc(c.g.geometry),flip)); } }
  let env=new Polygon({rings:[[[ext.xmin,front],[ext.xmax,front],[ext.xmax,rear],[ext.xmin,rear],[ext.xmin,front]]],spatialReference:pm.spatialReference}); env=intersectionOperator.execute(env,R)||env;
  for(const ex of exclusions){ const d=differenceOperator.execute(env,ex); if(d&&d.type==="polygon"){ excludedSf+=Math.max(0,(areaOperator.execute(env)-areaOperator.execute(d)))*COS_LAT*COS_LAT*10.7639; env=d; } }
  const bb=env.extent; const wFt=(bb.xmax-bb.xmin)*COS_LAT*3.28084, dFt=(bb.ymax-bb.ymin)*COS_LAT*3.28084; const usableSf=areaOperator.execute(env)*COS_LAT*COS_LAT*10.7639;
  // prototype depth is capped to the envelope depth less one double-loaded parking bay in front (70 ft) and the dock behind
  const bayFt=2*18+24+10; const dCap=Math.max(20, dFt-bayFt-(proto.dock? 60:0));
  const nums=testFitNumbers(m,use,{w:wFt,d:dCap,usableSf,excludedSf}); if(dCap<dFt&&(nums.bd>dCap||nums.report.some(t=>/scaled|rotated/i.test(t)))) nums.report.push(`Envelope depth ${Math.round(dFt)} ft less a ${bayFt} ft front parking bay${proto.dock? " and a 60 ft dock":""} caps the building depth at ${Math.round(dCap)} ft.`);
  // building at the rear of the envelope, centred; stepped toward the front until it sits inside the envelope (flood/wetland cut-outs move it)
  const bw=ftToM(nums.bw), bd=ftToM(nums.bd); const bx0=(bb.xmin+bb.xmax)/2-bw/2; let by1=bb.ymax-(proto.dock? ftToM(60):0); let by0=Math.max(bb.ymin, by1-bd);
  const unrot=(poly)=>new Polygon({rings:poly.rings.map(r=>r.map(([x,y])=>rot(x,y,-flip))),spatialReference:pm.spatialReference});
  const rect=(x0,y0,x1,y1)=>new Polygon({rings:[[[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]]],spatialReference:pm.spatialReference});
  const fits=g=>{ try{ return containsOperator.execute(env,g); }catch(e){ return false; } };
  let bldg=rect(bx0,by0,bx0+bw,by1); const step=ftToM(5), minY0=bb.ymin+ftToM(bayFt); let steps=0; while(!fits(bldg)&&by0-step>=minY0&&steps<200){ by1-=step; by0-=step; bldg=rect(bx0,by0,bx0+bw,by1); steps++; }
  if(steps) nums.report.push(`Building moved ${steps*5} ft toward the frontage to clear the envelope cut-outs.`);
  if(!fits(bldg)){ const clipped=intersectionOperator.execute(env,bldg); nums.report.push("Building footprint does not sit fully inside the buildable envelope; drawn clipped to it."); if(clipped&&clipped.type==="polygon") bldg=clipped; }
  const graphics=[]; graphics.push(new Graphic({geometry:GEO.to4326(unrot(env)),symbol:GEO.sym.buildable}));
  graphics.push(new Graphic({geometry:GEO.to4326(unrot(bldg)),symbol:GEO.sym.bldg,attributes:{kind:"building"}}));
  const place=(g,symbol,what)=>{ if(!fits(g)){ const c=intersectionOperator.execute(env,g); if(!c||c.type!=="polygon"){ nums.report.push(`${what} falls outside the buildable envelope; not drawn.`); return; } nums.report.push(`${what} clipped to the buildable envelope.`); g=c; } graphics.push(new Graphic({geometry:GEO.to4326(unrot(g)),symbol})); };
  if(proto.dock) place(rect(bx0,by1,bx0+bw*0.4,Math.min(bb.ymax,by1+ftToM(60))),GEO.sym.dock,"Loading dock");
  if(proto.stacking) place(rect(bx0+bw+ftToM(4),by0-ftToM(20),bx0+bw+ftToM(16),by1+ftToM(10)),GEO.sym.stack,"Drive-through stacking lane");
  let drawn=0; const sw=ftToM(9), sd=ftToM(18), aisle=ftToM(24); for(let y=bb.ymin+ftToM(10); y+sd<=by0-ftToM(26)&&drawn<nums.stalls; y+=sd*2+aisle){ for(let x=bb.xmin+ftToM(5); x+sw<=bb.xmax-ftToM(5)&&drawn<nums.stalls; x+=sw){ const s1=rect(x,y,x+sw-ftToM(1),y+sd); if(fits(s1)){ graphics.push(new Graphic({geometry:GEO.to4326(unrot(s1)),symbol:GEO.sym.park})); drawn++; } if(drawn<nums.stalls&&y+sd*2<=by0-ftToM(26)){ const s2=rect(x,y+sd,x+sw-ftToM(1),y+sd*2); if(fits(s2)){ graphics.push(new Graphic({geometry:GEO.to4326(unrot(s2)),symbol:GEO.sym.park})); drawn++; } } } }
  nums.stallsDrawn=drawn; if(drawn<nums.stalls) nums.report.push(`Only ${drawn} stalls fit the buildable shape in a simple double-loaded layout.`);
  GEO.layers.fit.removeAll(); GEO.layers.fit.addMany(graphics); GEO.view.goTo({target:m.geometry.extent.clone().expand(1.6)},{duration:500}).catch(()=>{});
  return {graphics, nums, buildable:{wFt,dFt,usableSf,excludedSf}};
};
GEO.clearFit=function(){ GEO.layers.fit.removeAll(); };
/* ---------- place search (Photon first, Nominatim fallback; both OSM-derived) ---------- */
GEO.geocode=async function(text){ const {Point}=GEO.mods; let hit=null;
  try{ const P=CFG.sources.photon; const [w,s,e,n]=CFG.home.viewbox.split(",").map(Number); const r=await fetchT(`${P.url}?q=${encodeURIComponent(text)}&lat=${CFG.home.center[1]}&lon=${CFG.home.center[0]}&bbox=${w},${s},${e},${n}&limit=1&lang=en`,{},8000); if(!r.ok) throw new Error("Photon "+r.status); const j=await r.json(); const f=j.features&&j.features[0]; if(!f) throw new Error("no match"); const pr=f.properties; hit={lon:f.geometry.coordinates[0],lat:f.geometry.coordinates[1],name:[pr.name,pr.street,pr.city||pr.county,pr.state].filter(Boolean).join(", ")}; }
  catch(e){ const S=CFG.sources.nominatim; const r=await fetchT(`${S.url}?format=jsonv2&limit=1&countrycodes=us&viewbox=${CFG.home.viewbox}&bounded=0&q=${encodeURIComponent(text)}`,{headers:{"Accept":"application/json"}},9000); if(!r.ok) throw new Error("search "+r.status); const j=await r.json(); if(!j.length) throw new Error("no match"); hit={lon:+j[0].lon,lat:+j[0].lat,name:j[0].display_name}; }
  GEO.osmDataUsed=true; const p=new Point({longitude:hit.lon,latitude:hit.lat}); await GEO.view.goTo({target:p,zoom:15},{duration:700}).catch(()=>{}); return {name:hit.name,point:p}; };
GEO.screenshot=async function(){ try{ const s=await GEO.view.takeScreenshot({width:1000,height:600,format:"jpg",quality:80}); return s.dataUrl; }catch(e){ return null; } };
GEO.zoomTo=function(geom,expand=2){ GEO.view.goTo({target:geom.extent? geom.extent.clone().expand(expand):geom},{duration:600}).catch(()=>{}); };
/* ---------- find parcels by PIN (import / portfolio restore). Returns a Map with a .mode property: "live" | "demo" | "none".
   Live only mode never falls back to demo parcels; auto mode does when no live source matched. ---------- */
GEO.findByPins=async function(pins){ const out=new Map(); const S=CFG.sources.parcels; const mode=GEO.mode(); const errs=[]; let liveHit=false;
  if(mode!=="demo"){ for(const s of S){ let F; try{ F=await resolveFields(s); }catch(e){ errs.push(s.label); continue; } if(!F.pin){ errs.push(s.label+" (no PIN field)"); continue; } try{ const chunks=[]; for(let i=0;i<pins.length;i+=50) chunks.push(pins.slice(i,i+50)); for(const ch of chunks){ const where=`${F.pin} IN (${ch.map(p=>`'${String(p).replace(/'/g,"''")}'`).join(",")})`; const j=await arcgisQuery(s.url,{where},12000); featuresToGraphics(j,true).forEach(g=>{ const a=g.attributes; const pin=String(a[F.pin]); liveHit=true; out.set(pin,{pid:pin,name:(F.address&&a[F.address])||("Parcel "+pin),address:(F.address&&a[F.address])||"",owner:[F.owner&&a[F.owner],F.owner2&&a[F.owner2]].filter(Boolean).join(" "),jurisdiction:GEO.jurisdictionFor(F.jurisdiction? a[F.jurisdiction]:null,g.geometry,s.defaultJurisdiction),county:s.county,zoningAttr:F.zoning? a[F.zoning]:null,acresAttr:F.acres? +a[F.acres]:null,geometry:g.geometry,source:s.label,sourceInfo:{label:s.label,vintage:s.vintage,licence:s.licence}}); }); } }catch(e){ console.warn("pin lookup failed",s.label,e); errs.push(s.label); } } }
  let m=liveHit&&out.size? "live":"none";
  if(mode==="demo"||(mode==="auto"&&!out.size)){ for(const g of demoGraphics("parcels")){ if(pins.includes(g.attributes.pin)) out.set(g.attributes.pin,{pid:g.attributes.pin,name:g.attributes.name,address:g.attributes.address,owner:g.attributes.owner,jurisdiction:g.attributes.jurisdiction,county:g.attributes.county,zoningAttr:g.attributes.zoning,acresAttr:g.attributes.acres,slopeAttr:g.attributes.slopePct,deedRef:g.attributes.deedRef,geometry:g.geometry,source:"Demo parcels (synthetic)",sourceInfo:CFG.demoSources.parcels}); } if(out.size) m="demo"; }
  out.mode=m; const allDown=mode!=="demo"&&errs.length>=S.length; setStatus("parcels",{mode: m==="none"? (((GEO.status.parcels||{}).mode&&!/^(busy|err)$/.test(GEO.status.parcels.mode))? GEO.status.parcels.mode : (allDown? "err":"demo")):m, note: m==="live"? "PIN lookup: live county parcels"+(errs.length? " ("+errs.join(", ")+" unavailable)":""): m==="demo"? "PIN lookup: demo parcels"+(mode==="auto"&&errs.length? " (live: "+errs.join(", ")+")":""): "PIN lookup: no matches"+(errs.length? " ("+errs.join(", ")+")":"")});
  return out; };
