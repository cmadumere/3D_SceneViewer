/* ===== Land Logic domain rules: buyer profiles, jurisdictions, compiler, scoring, permit path, test-fit ===== */
const JURIS = {
  "Charlotte": {code:"Charlotte Unified Development Ordinance (UDO)", byRight:{grocer:["CG","CAC-1","CAC-2","CR","NC"], bank:["CG","CAC-1","CAC-2","CR","NC"], storage:["CG","ML-1","ML-2"], qsr:["CG","CAC-1","CAC-2","CR"], multifamily:["N2-A","N2-B","N2-C","CAC-1","CAC-2","CR"], lots:["N1-A","N1-B","N1-C","N1-D","N1-E","N1-F"], industrial:["ML-1","ML-2"]}, conditional:{grocer:["N2-B","ML-1"], bank:["N2-B"], storage:["CAC-2","CR"], qsr:["NC","N2-B"], multifamily:["N1-F","NC"], lots:["N2-A"], industrial:["CG","IC-1"]},
    cite:{grocer:"UDO Art. 15, Table 15-1 (retail sales, principal use)", bank:"UDO Art. 15, Table 15-1 (financial institution); Art. 15 drive-through standards", storage:"UDO Art. 15, Table 15-1 (self-storage; prescribed conditions)", qsr:"UDO Art. 15 (eating and drinking establishment with drive-through)", multifamily:"UDO Art. 15, Table 15-1 (multi-family dwelling; N2 and CAC districts)", lots:"UDO Art. 15 (single-family detached; N1 districts); Art. 8 subdivision standards", industrial:"UDO Art. 15, Table 15-1 (warehousing, light manufacturing; ML districts)", landowner:"n/a (sell-side profile reports the use table for each buyer type)"},
    setbacks:{front:20, side:10, rear:20}, parking:{grocer:4.0, bank:3.5, storage:0.2, qsr:10, multifamily:1.5, lots:2.0, industrial:1.0, landowner:3.0}, stacking:{bank:4, qsr:8},
    steps:[
      {key:"rezoning", name:"Rezoning (conditional)", lowWk:17, highWk:26, src:"City rezoning packet: four to six months at a minimum, four meetings; intake capped at 16 a month (stated, not measured)", onlyIf:"rezoning"},
      {key:"siteplan", name:"Detailed site plan review", lowWk:14, highWk:22, src:"City commercial plan review: 2.5 review cycles on average (duration is a demo estimate from stated cycles)"},
      {key:"driveway", name:"NCDOT driveway permit", lowWk:6, highWk:10, src:"City driveway permit page: 6 to 8 weeks or longer after city review (state roads only)", onlyIf:"stateRoad", parallel:true},
      {key:"esc", name:"Erosion and sediment control plan", lowWk:4, highWk:6, src:"NC DEQ: required at 1 acre of disturbance; submit 30 days before land-disturbing activity", onlyIf:"acre", parallel:true},
      {key:"building", name:"Building permit (Mecklenburg LUESA)", lowWk:4, highWk:8, src:"Mecklenburg LUESA: small commercial reviewed within 5 days of acceptance; larger projects longer (demo estimate)"},
    ]},
  "Huntersville": {code:"Huntersville Zoning Ordinance", byRight:{grocer:["HC","NC","CB"], bank:["HC","NC","CB"], storage:["HC","CB"], qsr:["HC","NC"], multifamily:["GR","TC"], lots:["R","TR","NR","GR"], industrial:["CI","SP"]}, conditional:{grocer:["TR","GR"], bank:["TR"], storage:["NC"], qsr:["CB","TR"], multifamily:["NR","TR","CB"], lots:[], industrial:["HC"]},
    cite:{grocer:"Zoning Ord. Art. 9 permitted use table (retail)", bank:"Art. 9 (financial institution); Art. 9.x drive-through", storage:"Art. 9 (self-storage, conditional in NC)", qsr:"Art. 9 (restaurant with drive-through)", multifamily:"Zoning Ord. Art. 9 permitted use table (multi-family)", lots:"Zoning Ord. Art. 9 (single-family); Art. 6 subdivision", industrial:"Zoning Ord. Art. 9 (industrial, Corporate Industrial and Special Purpose)", landowner:"n/a (sell-side)"},
    setbacks:{front:25, side:10, rear:20}, parking:{grocer:4.5, bank:4.0, storage:0.25, qsr:10, multifamily:1.5, lots:2.0, industrial:1.0, landowner:3.0}, stacking:{bank:4, qsr:8},
    steps:[
      {key:"rezoning", name:"Conditional rezoning (Town Board)", lowWk:17, highWk:30, src:"Demo estimate; verify with Huntersville Planning staff", onlyIf:"rezoning"},
      {key:"siteplan", name:"Site plan and construction drawings", lowWk:10, highWk:18, src:"Demo estimate: two review cycles typical; verify with staff"},
      {key:"driveway", name:"NCDOT driveway permit", lowWk:6, highWk:10, src:"NCDOT Division 10 (state roads only); city page cites 6 to 8 weeks or longer", onlyIf:"stateRoad", parallel:true},
      {key:"esc", name:"Erosion and sediment control plan (Mecklenburg)", lowWk:4, highWk:6, src:"NC DEQ: required at 1 acre; 30 days before disturbance", onlyIf:"acre", parallel:true},
      {key:"building", name:"Building permit (Mecklenburg LUESA)", lowWk:4, highWk:8, src:"Mecklenburg LUESA (demo estimate)"},
    ]},
  "Cornelius": {code:"Cornelius Land Development Code", byRight:{grocer:["HC","NMX"], bank:["HC","NMX"], storage:["HC"], qsr:["HC"], multifamily:["NMX","TC"], lots:["RP","NR","GR"], industrial:["IC"]}, conditional:{grocer:["GR"], bank:["GR"], storage:["NMX"], qsr:["NMX","GR"], multifamily:["GR","HC"], lots:[], industrial:["HC"]},
    cite:{grocer:"LDC permitted use table (retail)", bank:"LDC (financial institution; drive-through standards)", storage:"LDC (self-storage)", qsr:"LDC (restaurant, drive-through)", multifamily:"LDC permitted use table (multi-family)", lots:"LDC (single-family); subdivision standards", industrial:"LDC (industrial campus)", landowner:"n/a (sell-side)"},
    setbacks:{front:20, side:10, rear:20}, parking:{grocer:4.5, bank:4.0, storage:0.25, qsr:10, multifamily:1.5, lots:2.0, industrial:1.0, landowner:3.0}, stacking:{bank:4, qsr:8},
    steps:[
      {key:"rezoning", name:"Conditional rezoning", lowWk:17, highWk:30, src:"Demo estimate; verify with town staff", onlyIf:"rezoning"},
      {key:"siteplan", name:"Site plan review", lowWk:10, highWk:18, src:"Demo estimate; verify with town staff"},
      {key:"driveway", name:"NCDOT driveway permit", lowWk:6, highWk:10, src:"NCDOT (state roads only)", onlyIf:"stateRoad", parallel:true},
      {key:"esc", name:"Erosion and sediment control plan", lowWk:4, highWk:6, src:"NC DEQ: 1 acre; 30 days", onlyIf:"acre", parallel:true},
      {key:"building", name:"Building permit (Mecklenburg LUESA)", lowWk:4, highWk:8, src:"Demo estimate"},
    ]},
  "Davidson": {code:"Davidson Planning Ordinance", byRight:{grocer:["VC"], bank:["VC","NGC"], storage:[], qsr:[], multifamily:["VC"], lots:["NGC","VC"], industrial:[]}, conditional:{grocer:["NGC"], bank:[], storage:["NGC"], qsr:["VC","NGC"], multifamily:["NGC"], lots:["RP"], industrial:["NGC"]},
    cite:{grocer:"Planning Ord. use table", bank:"Planning Ord. use table", storage:"Planning Ord. (self-storage, conditional)", qsr:"Planning Ord. (drive-through limited)", multifamily:"Planning Ord. use table (multi-family)", lots:"Planning Ord. (single-family; neighbourhood general)", industrial:"Planning Ord. (industrial, limited)", landowner:"n/a (sell-side)"},
    setbacks:{front:15, side:10, rear:20}, parking:{grocer:3.5, bank:3.0, storage:0.2, qsr:8, multifamily:1.25, lots:2.0, industrial:1.0, landowner:3.0}, stacking:{bank:3, qsr:6},
    steps:[
      {key:"rezoning", name:"Conditional planning area change", lowWk:20, highWk:34, src:"Demo estimate; verify with town staff", onlyIf:"rezoning"},
      {key:"siteplan", name:"Site plan and design review", lowWk:12, highWk:20, src:"Demo estimate; design review board adds a cycle"},
      {key:"driveway", name:"NCDOT driveway permit", lowWk:6, highWk:10, src:"NCDOT (state roads only)", onlyIf:"stateRoad", parallel:true},
      {key:"esc", name:"Erosion and sediment control plan", lowWk:4, highWk:6, src:"NC DEQ: 1 acre; 30 days", onlyIf:"acre", parallel:true},
      {key:"building", name:"Building permit (Mecklenburg LUESA)", lowWk:4, highWk:8, src:"Demo estimate"},
    ]},
  "Mooresville": {code:"Mooresville Unified Development Ordinance", byRight:{grocer:["GB","HB","CMX","TC"], bank:["GB","HB","NB","CMX","TC"], storage:["GB","HB"], qsr:["GB","HB","CMX"], multifamily:["RMX","TC","CMX"], lots:["R-1","R-2","R-3","RMX"], industrial:["LI","HI"]}, conditional:{grocer:["NB"], bank:[], storage:["CMX"], qsr:["NB","TC"], multifamily:["HB","GB"], lots:["R-A"], industrial:["GB"]},
    cite:{grocer:"Mooresville UDO permitted use table (retail sales)", bank:"UDO (financial services; drive-through standards)", storage:"UDO (self-storage; design standards)", qsr:"UDO (restaurant with drive-through)", multifamily:"Mooresville UDO permitted use table (multi-family)", lots:"UDO (single-family); subdivision standards", industrial:"UDO (warehousing, manufacturing; LI and HI)", landowner:"n/a (sell-side)"},
    setbacks:{front:30, side:10, rear:25}, parking:{grocer:4.0, bank:4.0, storage:0.25, qsr:10, multifamily:1.5, lots:2.0, industrial:1.0, landowner:3.0}, stacking:{bank:4, qsr:8},
    steps:[
      {key:"rezoning", name:"Conditional rezoning (Town Board)", lowWk:16, highWk:28, src:"Demo estimate; verify with Mooresville Planning staff", onlyIf:"rezoning"},
      {key:"siteplan", name:"Site plan review (TRC)", lowWk:8, highWk:16, src:"Demo estimate: technical review committee, two cycles typical"},
      {key:"driveway", name:"NCDOT driveway permit", lowWk:6, highWk:10, src:"NCDOT Division 12 (state roads only)", onlyIf:"stateRoad", parallel:true},
      {key:"esc", name:"Erosion and sediment control plan (Iredell)", lowWk:4, highWk:6, src:"NC DEQ: 1 acre; 30 days", onlyIf:"acre", parallel:true},
      {key:"building", name:"Building permit (Town)", lowWk:3, highWk:8, src:"Demo estimate"},
    ]},
  "Iredell County": {code:"Iredell County Land Development Code", byRight:{grocer:["GB","HB"], bank:["GB","HB","NB"], storage:["GB","HB","M-1"], qsr:["GB","HB"], multifamily:["RMF"], lots:["RA","R-20","R-8"], industrial:["M-1","M-2"]}, conditional:{grocer:["NB"], bank:[], storage:["NB"], qsr:["NB"], multifamily:["R-8","GB"], lots:["RU-R"], industrial:["HB"]},
    cite:{grocer:"LDC permitted use table", bank:"LDC permitted use table", storage:"LDC (self-storage)", qsr:"LDC (restaurant)", multifamily:"LDC permitted use table (multi-family)", lots:"LDC (single-family); subdivision standards", industrial:"LDC (manufacturing, warehousing)", landowner:"n/a (sell-side)"},
    setbacks:{front:30, side:10, rear:25}, parking:{grocer:4.0, bank:4.0, storage:0.25, qsr:10, multifamily:1.5, lots:2.0, industrial:1.0, landowner:3.0}, stacking:{bank:4, qsr:8},
    steps:[
      {key:"rezoning", name:"Rezoning (Board of Commissioners)", lowWk:14, highWk:24, src:"Demo estimate; verify with county staff", onlyIf:"rezoning"},
      {key:"siteplan", name:"Site plan review", lowWk:6, highWk:12, src:"Demo estimate"},
      {key:"driveway", name:"NCDOT driveway permit", lowWk:6, highWk:10, src:"NCDOT (state roads only)", onlyIf:"stateRoad", parallel:true},
      {key:"esc", name:"Erosion and sediment control plan", lowWk:4, highWk:6, src:"NC DEQ: 1 acre; 30 days", onlyIf:"acre", parallel:true},
      {key:"building", name:"Building permit (County)", lowWk:3, highWk:6, src:"Demo estimate"},
    ]},
  "Mecklenburg County": {code:"Mecklenburg County Zoning Ordinance (ETJ)", byRight:{grocer:["B-1","B-2","BD"], bank:["B-1","B-2","BD"], storage:["B-2","I-1"], qsr:["B-1","B-2"], multifamily:["R-8MF","R-12MF"], lots:["R-3","R-4","R-5"], industrial:["I-1","I-2"]}, conditional:{grocer:["R-3"], bank:["R-3"], storage:["B-1"], qsr:["BD"], multifamily:["R-3","B-1"], lots:[], industrial:["B-2","BD"]},
    cite:{grocer:"County zoning use table", bank:"County zoning use table", storage:"County zoning (self-storage)", qsr:"County zoning (restaurant)", multifamily:"County zoning use table (multi-family)", lots:"County zoning (single-family); subdivision ordinance", industrial:"County zoning (industrial)", landowner:"n/a (sell-side)"},
    setbacks:{front:30, side:10, rear:25}, parking:{grocer:4.0, bank:4.0, storage:0.25, qsr:10, multifamily:1.5, lots:2.0, industrial:1.0, landowner:3.0}, stacking:{bank:4, qsr:8},
    steps:[
      {key:"rezoning", name:"Rezoning (Board of County Commissioners)", lowWk:16, highWk:26, src:"Demo estimate; verify with county staff", onlyIf:"rezoning"},
      {key:"siteplan", name:"Site plan review", lowWk:8, highWk:14, src:"Demo estimate"},
      {key:"driveway", name:"NCDOT driveway permit", lowWk:6, highWk:10, src:"NCDOT (state roads only)", onlyIf:"stateRoad", parallel:true},
      {key:"esc", name:"Erosion and sediment control plan", lowWk:4, highWk:6, src:"NC DEQ: 1 acre; 30 days", onlyIf:"acre", parallel:true},
      {key:"building", name:"Building permit (Mecklenburg LUESA)", lowWk:4, highWk:8, src:"Mecklenburg LUESA: small commercial within 5 days; express permits in 2 business days (demo estimate for larger work)"},
    ]},
};
const PROFILES = {
  grocer: {name:"Grocery anchor", use:"grocer", desc:"Modelled on published Aldi, Lidl and Publix criteria and a recent 42,000 sf Food Lion. Edit thresholds per client.",
    criteria:{acresMin:2.5, acresMax:4.5, aadtMin:20000, pop2Min:15000, corner:true, floodExclude:true, wetlandMax:5, slopeMax:8, needsZoning:true},
    weights:{traffic:30, trade:25, size:15, zoning:20, constraints:10},
    proto:{name:"Grocery store", sf:42000, w:200, d:210, dock:true, stacking:0, note:"Single box with rear dock; WB-67 truck route."}},
  bank: {name:"Bank branch", use:"bank", desc:"Pad of 0.3 to 1.3 acres on a hard corner with 36,000+ vehicles a day; drive-through stacking per code.",
    criteria:{acresMin:0.3, acresMax:1.5, aadtMin:30000, pop2Min:12000, corner:true, floodExclude:true, wetlandMax:3, slopeMax:8, needsZoning:true},
    weights:{traffic:35, trade:20, size:15, zoning:20, constraints:10},
    proto:{name:"Branch with drive-through", sf:4000, w:80, d:50, dock:false, stacking:3, note:"Three lanes with bypass; stacking per code."}},
  storage: {name:"Self-storage", use:"storage", desc:"2 to 6 acres, 15,000+ vehicles a day, 20,000 to 30,000+ people within 3 miles, supply under about 9 sf per capita.",
    criteria:{acresMin:2.0, acresMax:7.0, aadtMin:15000, pop3Min:20000, corner:false, floodExclude:true, wetlandMax:8, slopeMax:10, needsZoning:true, storagePerCapMax:9.0},
    weights:{traffic:20, trade:30, size:15, zoning:20, constraints:15},
    proto:{name:"Single-storey drive-up storage", sfPerAcre:13500, w:40, d:150, dock:false, stacking:0, note:"Drive-up buildings on a grid; 13,000 to 15,000 sf per acre."}},
  qsr: {name:"Quick-service pad", use:"qsr", desc:"0.7 to 1.5 acre pad, 25,000+ vehicles a day, double drive-through.",
    criteria:{acresMin:0.7, acresMax:1.6, aadtMin:25000, pop2Min:10000, corner:false, floodExclude:true, wetlandMax:3, slopeMax:8, needsZoning:true},
    weights:{traffic:35, trade:20, size:15, zoning:20, constraints:10},
    proto:{name:"QSR with double drive-through", sf:2800, w:70, d:40, dock:false, stacking:8, note:"Two lanes merging to one window."}},
  multifamily: {name:"Multifamily", use:"multifamily", desc:"5 to 30 acres for garden or wrap apartments; by-right or conditional residential districts; units per net acre after flood, wetland and slope take-outs. No traffic threshold.",
    criteria:{acresMin:5, acresMax:30, pop3Min:15000, corner:false, floodExclude:true, wetlandMax:10, slopeMax:12, needsZoning:true},
    weights:{trade:25, size:25, zoning:30, constraints:20},
    proto:{name:"Garden apartments (first building)", sf:36000, w:60, d:200, dock:false, stacking:0, unitsPerAcre:18, note:"Three-storey walk-up; yield is a planning estimate at 18 units per net acre."}},
  lots: {name:"Lot subdivision", use:"lots", desc:"10 to 300 acres for a 50 or 60 foot lot subdivision; residential districts; lot yield by product after take-outs. Sewer proximity and school zone are not checked in the POC.",
    criteria:{acresMin:10, acresMax:300, corner:false, floodExclude:false, wetlandMax:15, slopeMax:15, needsZoning:true},
    weights:{size:30, zoning:35, constraints:35},
    proto:{name:"Entry and amenity pad (50' lot product)", sf:4000, w:50, d:80, dock:false, stacking:0, lotsPerAcre:3.0, note:"Lot yield is a planning estimate at 3.0 lots per net acre for 50' lots (2.5 for 60')."}},
  industrial: {name:"Industrial", use:"industrial", desc:"20 to 100 acres for distribution or light manufacturing; industrial districts by right; net acres after flood, wetland and slope take-outs. Interchange distance is not checked in the POC.",
    criteria:{acresMin:20, acresMax:100, corner:false, floodExclude:true, wetlandMax:10, slopeMax:5, needsZoning:true},
    weights:{size:30, zoning:35, constraints:35},
    proto:{name:"Rear-load distribution building", sfPerAcre:10000, w:200, d:400, dock:true, stacking:0, note:"Cross-dock capable at 32 ft clear; 10,000 sf per acre at 23% coverage."}},
  landowner: {name:"Landowner (sell-side)", use:"landowner", desc:"No thresholds. Reports the parcel's facts and scores it against every buyer type so the owner can see who the land fits and why.",
    criteria:{}, sellSide:true,
    weights:{match:100},
    proto:{name:"Best-match prototype", sfPerAcre:8000, w:60, d:150, dock:false, stacking:0, note:"Sell-side: the envelope is drawn; the buyer-type match says which prototype applies."}},
};
const PLACES = {
  "huntersville":["Huntersville"],"mooresville":["Mooresville"],"cornelius":["Cornelius"],"davidson":["Davidson"],"charlotte":["Charlotte"],"iredell":["Iredell County","Mooresville"],"mecklenburg":["Mecklenburg County","Charlotte","Huntersville","Cornelius","Davidson"],
  "lake norman":["Huntersville","Cornelius","Davidson","Mooresville"],"i-77":["Huntersville","Cornelius","Davidson","Mooresville"],"i77":["Huntersville","Cornelius","Davidson","Mooresville"],"university":["Charlotte"],"north charlotte":["Charlotte","Mecklenburg County"],
};
const PROFILE_WORDS = [[/grocer|grocery|food lion|aldi|lidl|publix|harris teeter|supermarket/i,"grocer"],[/self[- ]?storage|storage/i,"storage"],[/\bbank|branch|credit union|chase|truist|wells/i,"bank"],[/qsr|quick[- ]service|drive[- ]?thr|restaurant|coffee|chick|starbucks/i,"qsr"],[/apartment|multi[- ]?family|\bunits\b|build[- ]to[- ]rent|\bbtr\b|garden[- ]style/i,"multifamily"],[/subdivision|\blots?\b|lot yield|home ?builder|single[- ]family|townhome/i,"lots"],[/industrial|warehouse|distribution|manufactur|\bflex\b|logistics/i,"industrial"],[/landowner|my land|our land|my property|my parcel|what is (?:this|it|my land) worth|who would buy|sell(?:ing)? (?:my|our|this) (?:land|parcel|property)/i,"landowner"]];

function fmt(n){return n==null?"":Number(n).toLocaleString("en-US")}
function zoningStatus(p, use){ const j=JURIS[p.jurisdiction]; if(!j||!j.byRight[use]) return "unknown"; if(j.byRight[use].includes(p.zoning)) return "by right"; if(j.conditional[use].includes(p.zoning)) return "conditional"; return "rezoning"; }

/* ---- compile a request into a spec (rules engine) ---- */
function compileRules(text, ctx){
  const t=text.toLowerCase(); const spec={fields:{}, profile:null, scope:"all", notes:[]};
  let prof=null; for(const [re,k] of PROFILE_WORDS){ if(re.test(t)){prof=k;break;} }
  if(!prof && ctx.lastProfile) { prof=ctx.lastProfile; spec.notes.push("No buyer named; kept the last profile."); }
  if(!prof) prof="grocer";
  spec.profile=prof; const P=PROFILES[prof]; const c=P.criteria;
  const set=(k,v,src)=>{spec.fields[k]={value:v, src}};
  // acreage
  let m=t.match(/(\d+(?:\.\d+)?)\s*(?:to|-|–|and)\s*(\d+(?:\.\d+)?)\s*acre/); 
  if(m){set("acresMin",+m[1],"your request");set("acresMax",+m[2],"your request");}
  else if((m=t.match(/(?:about|around|roughly|~)\s*(\d+(?:\.\d+)?)\s*acre/))){set("acresMin",Math.max(0.2,+m[1]*0.7),"your request (about)");set("acresMax",+m[1]*1.4,"your request (about)");}
  else if((m=t.match(/(?:under|less than|below|up to|max(?:imum)?)\s*(\d+(?:\.\d+)?)\s*acre/))){set("acresMin",0.2,"your request");set("acresMax",+m[1],"your request");}
  else if((m=t.match(/(?:over|more than|at least|min(?:imum)?|\+)\s*(\d+(?:\.\d+)?)\s*acre/))){set("acresMin",+m[1],"your request");set("acresMax",c.acresMax*2,"profile default (upper bound)");}
  else if(c.acresMin!=null) {set("acresMin",c.acresMin,`${P.name} profile`);set("acresMax",c.acresMax,`${P.name} profile`);}
  // square feet hint for grocer
  m=t.match(/(\d{2,3}),?(\d{3})\s*(?:sq(?:uare)?\s*(?:ft|feet)|sf|feet)/); if(m){spec.fields.buildingSf={value:+(m[1]+m[2]),src:"your request"};}
  // traffic
  m=t.match(/(?:over|more than|above|at least|>)\s*(\d{1,3})[,.]?(\d{3})?\s*(?:k\b)?\s*(?:cars|vehicles|vpd|aadt|trips|a day|per day|daily)?/);
  let aadt=null; if(m){ aadt = m[2]? +(m[1]+m[2]) : (+m[1]<1000? +m[1]*1000 : +m[1]); if(/\d{1,3}\s*k\b/.test(m[0])) aadt=+m[1]*1000; }
  if(!m){ m=t.match(/(\d{2,3}),(\d{3})\s*(?:cars|vehicles|vpd|aadt)/); if(m) aadt=+(m[1]+m[2]); }
  if(aadt && aadt>=5000) set("aadtMin",aadt,"your request"); else if(c.aadtMin==null){ /* no traffic threshold for this profile (traffic is still reported) */ } else if(/busy|high[- ]traffic|major road|arterial/.test(t)) set("aadtMin",c.aadtMin,`"busy road" read as the ${P.name} profile threshold`); else set("aadtMin",c.aadtMin,`${P.name} profile`);
  // corner
  if(/corner|intersection|signali[sz]ed/.test(t)) set("corner",true,"your request"); else if(/not? (?:a )?corner|any location|mid-?block ok/.test(t)) set("corner",false,"your request"); else set("corner",c.corner,`${P.name} profile`);
  // geography
  let jur=new Set(); for(const [k,v] of Object.entries(PLACES)){ if(t.includes(k)) v.forEach(x=>jur.add(x)); }
  if(/between\s+([a-z ]+)\s+and\s+([a-z ]+)/.test(t) && jur.size>=2){ ["Huntersville","Cornelius","Davidson","Mooresville"].forEach(x=>{ if(["huntersville","mooresville"].every(k=>t.includes(k))) jur.add(x); }); }
  spec.placesNamed=jur.size>0; if(jur.size) set("jurisdictions",[...jur],"your request"); else set("jurisdictions",Object.keys(JURIS),"no area named: whole demo region");
  // exclusions
  set("floodExclude", !/flood(?:plain)? (?:ok|fine|allowed)/.test(t), /flood/.test(t)? "your request": `${P.name} profile`);
  set("wetlandMax", /wetland/.test(t)? (/(?:some|small) wetland/.test(t)? 15 : c.wetlandMax) : c.wetlandMax, /wetland/.test(t)? "your request": `${P.name} profile`);
  if(c.slopeMax!=null) set("slopeMax", c.slopeMax, `${P.name} profile`);
  if(c.pop2Min) set("pop2Min", c.pop2Min, `${P.name} profile`); if(c.pop3Min) set("pop3Min", c.pop3Min, `${P.name} profile`);
  if(c.storagePerCapMax) set("storagePerCapMax", c.storagePerCapMax, `${P.name} profile`);
  if(!P.sellSide) set("zoning", /any zoning|ignore zoning|rezon/.test(t)? "any" : "by right or conditional", /zon/.test(t)? "your request" : `${P.name} profile`);
  // scope
  if(/\b(my|our|we have|what we have|tracked|the list|our list|my parcels)\b/.test(t)) spec.scope = /anything else|also|others|worth looking|plus/.test(t)? "tracked-first" : "tracked";
  if(/keep|close ones|near miss|loosen/.test(t)) spec.tolerance=true;
  spec.unverified=["Water and sewer capacity (will-serve letters are not public)","Owner intent to sell","Deed restrictions and easements","Current listing status"];
  return spec;
}
/* ---- optional: compile with the configured model API (browser-direct; the model id comes from Settings and is never hardcoded) ---- */
async function compileWithModel(text, ctx, apiKey, model){
  const schema = `Return ONLY a JSON object with keys: profile (one of ${Object.keys(PROFILES).join("|")}), acresMin, acresMax (numbers), aadtMin (number), corner (boolean), jurisdictions (array from: ${Object.keys(JURIS).join(", ")}; use all if none named), floodExclude (boolean), wetlandMax (number, percent), scope ("all"|"tracked"|"tracked-first"), tolerance (boolean), reasons (object mapping each key to a short phrase saying whether it came from the request or a profile default). Profile defaults: ${JSON.stringify(Object.fromEntries(Object.entries(PROFILES).map(([k,v])=>[k,v.criteria])))}. Place aliases: ${JSON.stringify(PLACES)}.`;
  const res = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":apiKey,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},
    body:JSON.stringify({model:model,max_tokens:1024,system:"You compile a real estate site-search request into a strict JSON specification. Never invent facts; only map the request to the schema. "+schema,messages:[{role:"user",content:text}]})});
  if(!res.ok) throw new Error("API "+res.status);
  const base=compileRules(text, ctx); // start from rules for completeness, override with validated model values
  try{
    const j=await res.json(); const txt=(j.content||[]).filter(b=>b.type==="text").map(b=>b.text).join(""); const m=txt.match(/\{[\s\S]*\}/); if(!m) throw new Error("no JSON");
    const o=JSON.parse(m[0]); if(!o||typeof o!=="object") throw new Error("not an object"); const r=(o.reasons&&typeof o.reasons==="object")? o.reasons:{}; const why=k=>typeof r[k]==="string"? r[k].slice(0,80):"model";
    const profile=PROFILES[o.profile]? o.profile:base.profile; const scopes=["all","tracked","tracked-first"];
    const spec={fields:{...base.fields}, profile, scope:scopes.includes(o.scope)? o.scope:base.scope, tolerance:!!o.tolerance, notes:["Compiled by model; every value shown is editable."], unverified:base.unverified, placesNamed:base.placesNamed};
    if(o.profile&&!PROFILES[o.profile]) spec.notes.push(`Model named an unknown profile "${String(o.profile).slice(0,30)}"; kept ${PROFILES[profile].name}.`);
    const num=(k,lo,hi)=>{ if(o[k]==null) return; const n=Number(o[k]); if(!Number.isFinite(n)||n<lo||n>hi){ spec.notes.push(`Model value for ${k} was not usable; kept the rules value.`); return; } spec.fields[k]={value:n, src:why(k)}; };
    num("acresMin",0,10000); num("acresMax",0,10000); num("aadtMin",0,1e6); num("wetlandMax",0,100);
    if(spec.fields.acresMin.value>spec.fields.acresMax.value) spec.fields.acresMax={value:spec.fields.acresMin.value*1.5, src:"adjusted: model gave min above max"};
    for(const k of ["corner","floodExclude"]) if(typeof o[k]==="boolean") spec.fields[k]={value:o[k], src:why(k)};
    if(Array.isArray(o.jurisdictions)){ const js=[...new Set(o.jurisdictions.map(x=>String(x)).filter(x=>JURIS[x]))]; if(js.length){ spec.fields.jurisdictions={value:js, src:why("jurisdictions")}; spec.placesNamed=base.placesNamed||js.length<Object.keys(JURIS).length; } }
    return spec;
  }catch(e){ base.notes.push("Model output could not be validated ("+String(e.message||e).slice(0,60)+"); compiled by rules instead."); return base; }
}

/* ---- evaluation on computed metrics ----
   m = { acres, aadtMax, aadtRoad, aadtYear, routesNear, corner, pop2, pop3, income, workers3, storagePerCap, zoning, jurisdiction,
         floodShare, floodZone, wetlandShare, slopePct, owner, deedRef, sources:{key:{label,vintage,licence,mode}} } */
function starterSpec(use){ const P=PROFILES[use]; return {profile:use, fields:Object.fromEntries(Object.entries(P.criteria).map(([k,v])=>[k,{value:v,src:P.name+" profile"}])), notes:[], scope:"all", unverified:[]}; }
/* sell-side (landowner): no thresholds; the parcel is scored against every buyer type that has thresholds and reported as a match list */
function evaluateSellSide(m, spec){
  const facts=[]; const src=k=>m.sources[k]||{label:k,vintage:"",licence:""}; const info=(k,label,value,srcKey,unit)=>facts.push({k,label,value,ok:true,src:(srcKey&&typeof srcKey==="object")? srcKey:src(srcKey),unit:unit||""});
  info("size","Acreage (measured from parcel geometry)",m.acres.toFixed(2)+" ac","parcels");
  info("traffic", m.aadtMax!=null? `Traffic on ${m.aadtRoad||"nearest counted road"}` : "Traffic count within 1,000 ft", m.aadtMax!=null? fmt(m.aadtMax)+" vehicles/day"+(m.aadtYear?" ("+m.aadtYear+")":"") : "none found","aadt", m.routesNear&&m.routesNear.length? "frontage: "+m.routesNear.join(" / "):"");
  if(m.pop2!=null) info("trade","Population within 2 miles (area-apportioned)",fmt(Math.round(m.pop2)),"acs"); if(m.pop3!=null) info("trade","Population within 3 miles (area-apportioned)",fmt(Math.round(m.pop3)),"acs");
  if(m.income!=null) info("income","Median household income (3 mi, pop-weighted)","$"+fmt(Math.round(m.income)),"acs");
  const zsrc=m.sources.zoning||{label:"zoning",vintage:"",licence:""}; facts.push({k:"district",label:"Zoning district (mapped at the parcel centroid)",value: zsrc.mode==="err"? "not checked":(m.zoning||"no district found"),ok:true,src:zsrc,unit:""});
  info("flood","Special flood hazard area share of parcel",Math.round((m.floodShare||0)*100)+"%"+(m.floodZone?" ("+m.floodZone+")":""),"fema"); info("wetland","Mapped wetland share of parcel",(Math.round((m.wetlandShare||0)*1000)/10)+"%","nwi"); if(m.slopePct!=null) info("slope","Average slope (elevation samples)",m.slopePct.toFixed(1)+"%","dem");
  if(m.owner) facts.push({k:"owner",label:"Owner of record",value:m.owner,ok:true,src:m.sources.parcels,unit:m.deedRef||""});
  const matches=[]; for(const use of Object.keys(PROFILES)){ const P=PROFILES[use]; if(P.sellSide) continue; const ev=evaluateMetrics(m, starterSpec(use)); matches.push({use, name:P.name, status:ev.status, score:ev.score, zoningStatus:ev.zoningStatus, misses:ev.facts.filter(x=>x.ok===false).map(x=>x.label.replace(/\s*\(.*\)/,""))}); }
  const ORD={pass:0,close:1,fail:2}; matches.sort((a,b)=>(ORD[a.status]-ORD[b.status])||(b.score-a.score)); const best=matches[0];
  for(const x of matches) facts.push({k:"match",label:`Buyer-type match: ${x.name}`,value:`${x.status} · score ${x.score}`,ok:x.status!=="fail",close:x.status==="close",src:USE_TABLE_SRC,unit:x.misses.length? (x.status==="close"?"close on ":"fails ")+x.misses.join(", ").toLowerCase():"meets every starter threshold"});
  const comp={}; for(const x of matches) comp[x.use]=x.score/100;
  return {status:best? best.status:"fail", score:best? best.score:0, comp, facts, fails:matches.filter(x=>x.status==="fail").length, closes:matches.filter(x=>x.status==="close").length, zoningStatus:best? best.zoningStatus:"unknown", matches, bestUse:best? best.use:null};
}
function evaluateMetrics(m, spec){
  const prof=PROFILES[spec.profile]; if(prof.sellSide) return evaluateSellSide(m, spec); const f=k=>spec.fields[k]?.value; const W=prof.weights;
  const facts=[]; const checks=[]; let fails=0, closes=0;
  // srcKey may be a key into m.sources or a source object; a source in "err" mode (live-only run, service down) makes the fact unknown: it reads "not checked", counts as close, never as a fail
  const push=(k,label,value,ok,close,srcKey,unit)=>{ const src=(srcKey&&typeof srcKey==="object")? srcKey:(m.sources[srcKey]||{label:srcKey,vintage:"",licence:""}); if(src.mode==="err"){ value="not checked"; ok=false; close=true; unit=[unit,"service unavailable"].filter(Boolean).join("; "); } facts.push({k,label,value,ok,close,src,unit}); checks.push({k,ok,close}); if(!ok) (close?closes++:fails++);};
  // thresholds are optional per profile: a missing threshold reports the fact without checking it
  if(f("acresMin")!=null||f("acresMax")!=null){ const lo=f("acresMin")??0, hi=f("acresMax")??Infinity; const okSize=m.acres>=lo&&m.acres<=hi; const closeSize=!okSize&&m.acres>=lo*0.85&&m.acres<=hi*1.15; push("size","Acreage (measured from parcel geometry)",m.acres.toFixed(2)+" ac",okSize,closeSize,"parcels"); }
  else facts.push({k:"size",label:"Acreage (measured from parcel geometry)",value:m.acres.toFixed(2)+" ac",ok:true,src:m.sources.parcels});
  if(f("aadtMin")!=null){ if(m.aadtMax!=null){ const okT=m.aadtMax>=f("aadtMin"); push("traffic",`Traffic on ${m.aadtRoad||"nearest counted road"}`,fmt(m.aadtMax)+" vehicles/day"+(m.aadtYear?" ("+m.aadtYear+")":""),okT,!okT&&m.aadtMax>=f("aadtMin")*0.8,"aadt",m.aadtDistFt!=null? Math.round(m.aadtDistFt)+" ft from parcel":""); }
    else push("traffic","Traffic count within 1,000 ft","none found",false,true,"aadt"); }
  else facts.push({k:"traffic",label: m.aadtMax!=null? `Traffic on ${m.aadtRoad||"nearest counted road"}`:"Traffic count within 1,000 ft",value: m.aadtMax!=null? fmt(m.aadtMax)+" vehicles/day"+(m.aadtYear?" ("+m.aadtYear+")":""):"none found",ok:true,src:m.sources.aadt||{label:"aadt",vintage:"",licence:""},unit:"not a criterion for this profile"});
  if(f("corner")) push("corner","Corner (two counted routes within 300 ft)",m.corner?"yes":"no",!!m.corner,false,"aadt",m.routesNear? m.routesNear.join(" / "):"");
  if(f("pop2Min")){const ok=m.pop2>=f("pop2Min"); push("trade","Population within 2 miles (area-apportioned)",fmt(Math.round(m.pop2)),ok,!ok&&m.pop2>=f("pop2Min")*0.85,"acs");}
  if(f("pop3Min")){const ok=m.pop3>=f("pop3Min"); push("trade","Population within 3 miles (area-apportioned)",fmt(Math.round(m.pop3)),ok,!ok&&m.pop3>=f("pop3Min")*0.85,"acs");}
  if(m.income!=null) facts.push({k:"income",label:"Median household income (3 mi, pop-weighted)",value:"$"+fmt(Math.round(m.income)),ok:true,src:m.sources.acs});
  if(m.workers3!=null) facts.push({k:"workers",label:"Employed residents within 3 miles (ACS)",value:fmt(Math.round(m.workers3)),ok:true,src:m.sources.acs});
  if(f("storagePerCapMax")!=null && m.storagePerCap!=null){const ok=m.storagePerCap<=f("storagePerCapMax"); push("supply","Existing storage per capita (3 mi)",m.storagePerCap+" sf",ok,!ok&&m.storagePerCap<=f("storagePerCapMax")*1.15,"storage");}
  // zoning is two facts: the mapped district code (live zoning source) and the use status from the placeholder jurisdiction use table (demo source)
  const zsrc=m.sources.zoning||{label:"zoning",vintage:"",licence:""}; const zErr=zsrc.mode==="err";
  facts.push({k:"district",label:"Zoning district (mapped at the parcel centroid)",value: zErr? "not checked":(m.zoning||"no district found"),ok: zErr? false:!!m.zoning,close:true,src:zsrc,unit: zErr? "service unavailable":""});
  const zs=(m.zoning&&!zErr)? zoningStatusFor(m.jurisdiction,m.zoning,prof.use):"unknown"; const zOk = (f("zoning")==="any"||f("needsZoning")===false) ? true : (zs==="by right"||zs==="conditional");
  push("zoning",`Use status for ${prof.name.toLowerCase()} (jurisdiction use table, demo placeholder)`,zs,zOk,zs==="unknown",USE_TABLE_SRC);
  if(f("floodExclude")){const ok=(m.floodShare||0)<0.02; push("flood","Special flood hazard area share of parcel",Math.round((m.floodShare||0)*100)+"%"+(m.floodZone?" ("+m.floodZone+")":""),ok,!ok&&m.floodShare<0.15,"fema");}
  if(f("wetlandMax")!=null){const ok=(m.wetlandShare||0)*100<=f("wetlandMax"); push("wetland","Mapped wetland share of parcel",(Math.round((m.wetlandShare||0)*1000)/10)+"%",ok,!ok&&(m.wetlandShare*100)<=f("wetlandMax")*3,"nwi");}
  if(m.slopePct!=null){ if(f("slopeMax")!=null){const ok=m.slopePct<=f("slopeMax"); push("slope","Average slope (elevation samples)",m.slopePct.toFixed(1)+"%",ok,!ok&&m.slopePct<=f("slopeMax")*1.5,"dem");} else facts.push({k:"slope",label:"Average slope (elevation samples)",value:m.slopePct.toFixed(1)+"%",ok:true,src:m.sources.dem||{label:"dem",vintage:"",licence:""}}); }
  if(m.owner) facts.push({k:"owner",label:"Owner of record",value:m.owner,ok:true,src:m.sources.parcels,unit:m.deedRef||""});
  const comp={}; const part=(keys)=>{const cs=checks.filter(c=>keys.includes(c.k)); if(!cs.length) return 1; return cs.reduce((s,c)=>s+(c.ok?1:c.close?0.5:0),0)/cs.length;};
  comp.traffic=part(["traffic","corner"]); comp.trade=part(["trade","supply"]); comp.size=part(["size"]); comp.zoning=part(["zoning"]); comp.constraints=part(["flood","wetland","slope"]);
  let score=0, wsum=0; for(const k in W){ score+=W[k]*(comp[k]??1); wsum+=W[k]; } score=Math.round(wsum? score*100/wsum : 0);
  const status = fails===0 ? (closes===0?"pass":"close") : "fail";
  return {status, score, comp, facts, fails, closes, zoningStatus:zs};
}
const USE_TABLE_SRC={label:"Jurisdiction use table (demo placeholder)",vintage:"",licence:"",mode:"demo"};
function zoningStatusFor(jur, code, use){ const j=JURIS[jur]; if(!j||!code||!j.byRight[use]) return "unknown"; const c=String(code).toUpperCase().trim(); if(j.byRight[use].includes(c)) return "by right"; if(j.conditional[use].includes(c)) return "conditional"; return "rezoning"; }
/* ---- permit path ---- */
function permitPath(m, use){
  const j=JURIS[m.jurisdiction]||JURIS["Mecklenburg County"]; const zs=zoningStatusFor(m.jurisdiction,m.zoning,use); const steps=[]; let lo=0, hi=0;
  for(const s of j.steps){
    if(s.onlyIf==="rezoning"&&zs!=="rezoning") continue; if(s.onlyIf==="stateRoad"&&!m.stateRoad) continue; if(s.onlyIf==="acre"&&m.acres<1) continue;
    const st={...s}; if(s.parallel){ st.startLo=Math.max(0,lo-s.lowWk); st.startHi=Math.max(0,hi-s.highWk); st.endLo=Math.max(lo,st.startLo+s.lowWk); st.endHi=Math.max(hi,st.startHi+s.highWk); }
    else { st.startLo=lo; st.startHi=hi; lo+=s.lowWk; hi+=s.highWk; st.endLo=lo; st.endHi=hi; }
    steps.push(st);
  }
  const totalLo=Math.max(...steps.map(s=>s.endLo)), totalHi=Math.max(...steps.map(s=>s.endHi));
  const conditions=[]; if(zs==="conditional") conditions.push("Use is conditional in this district: expect use-specific standards and a public process.");
  if(zs==="unknown") conditions.push("No zoning district was found for this parcel in the loaded zoning layers; confirm with the jurisdiction.");
  if(use==="bank"||use==="qsr") conditions.push(`Drive-through stacking: ${j.stacking[use]} vehicles per lane (demo value from the ${j.code}).`);
  if((m.wetlandShare||0)>0) conditions.push(`Mapped wetlands on ${Math.round(m.wetlandShare*100)}% of the parcel: delineation and possibly a Section 404 permit; not in this timeline.`);
  if((m.aadtMax||0)>=30000) conditions.push("A traffic impact analysis is likely if the project generates 3,000+ daily trips (NCDOT threshold).");
  return {jurisdiction:m.jurisdiction, code:j.code, zoningStatus:zs, cite:j.cite[use], steps, totalLo, totalHi, conditions};
}
/* ---- test-fit numbers (geometry placement is done by the geo engine) ---- */
function testFitNumbers(m, use, buildable){
  const j=JURIS[m.jurisdiction]||JURIS["Mecklenburg County"]; const prof=PROFILES[use]; const proto=prof.proto;
  const areaSf=m.acres*43560; const usable=buildable.usableSf; const report=[];
  let bldgSf = proto.sf || Math.round(proto.sfPerAcre*m.acres); let bw=proto.w, bd=proto.d; if(proto.sfPerAcre){ bw=Math.min(buildable.w*0.9,300); bd=Math.round(bldgSf/bw); }
  if(bw>buildable.w&&bd<=buildable.w&&bw<=buildable.d){ [bw,bd]=[bd,bw]; report.push("Prototype rotated to fit the buildable width."); }
  if(bw>buildable.w||bd>buildable.d){ const sc=Math.min(buildable.w/bw,buildable.d/bd,1); bw=Math.floor(bw*sc); bd=Math.floor(bd*sc); bldgSf=bw*bd; report.push(`Prototype did not fit the buildable envelope; scaled to ${fmt(bldgSf)} sf.`); }
  const ratio=j.parking[use]??3.0; const requiredStalls= use==="storage"? Math.ceil(bldgSf/10000)+5 : Math.ceil(bldgSf/1000*ratio);
  const stallSf=350; const stormwater=areaSf*0.08; const parkingAvail=Math.max(0, usable-bw*bd-stormwater-(proto.dock? bw*60:0)-(proto.stacking? proto.stacking*20*12*3:0));
  const stallsFit=Math.floor(parkingAvail/stallSf); const stalls=Math.min(stallsFit, Math.round(requiredStalls*1.1));
  if(stallsFit<requiredStalls) report.push(`Parking short: ${stallsFit} stalls fit, ${requiredStalls} required at ${ratio} per 1,000 sf.`);
  report.push(`${fmt(Math.round(stormwater))} sf reserved for stormwater (8% rule of thumb, not sized).`);
  report.push(`Setbacks applied: front ${j.setbacks.front} ft, side ${j.setbacks.side} ft, rear ${j.setbacks.rear} ft (${j.code}, demo values, unreviewed).`);
  if(buildable.excludedSf>0) report.push(`${fmt(Math.round(buildable.excludedSf))} sf of flood zone or wetland excluded from the buildable area.`);
  const netAc=Math.max(0,(usable-stormwater))/43560; let units=null, lots=null; // planning yields for the residential profiles (estimates, not layouts)
  if(proto.unitsPerAcre){ units=Math.floor(netAc*proto.unitsPerAcre); report.push(`Yield estimate: about ${fmt(units)} units at ${proto.unitsPerAcre} per net acre (${netAc.toFixed(1)} net ac); a planning figure, not a layout.`); }
  if(proto.lotsPerAcre){ lots=Math.floor(netAc*0.75*proto.lotsPerAcre); report.push(`Yield estimate: about ${fmt(lots)} lots at ${proto.lotsPerAcre} per net acre after 25% for streets and open space; a planning figure, not a layout.`); }
  const perSf={storage:95, grocer:185, industrial:110, multifamily:220, lots:60, landowner:0}; const costLo = bldgSf*(perSf[use]??420) + areaSf*4; const costHi=costLo*1.35;
  return {proto, bw, bd, bldgSf, requiredStalls, stalls, stallsFit, ratio, coverage:bldgSf/areaSf, impervious:(bldgSf+stalls*stallSf)/areaSf, report, costLo, costHi, setbacks:j.setbacks, units, lots, netAc};
}
