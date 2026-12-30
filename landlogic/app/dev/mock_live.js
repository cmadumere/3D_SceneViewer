// Mock "live" public services for the offline harness: answers ArcGIS REST /query and ?f=json probes, Census Reporter, 3DEP getSamples,
// Valhalla isochrones and Photon with synthetic responses derived from the demo layers, so the live adapter code paths get exercised.
// Layer schemas follow integration_plan.json; a where clause or outFields naming an undeclared field gets the ArcGIS 400 "Invalid field" error, like production.
const fs=require('fs'); const path=require('path');
const DEMO=JSON.parse(fs.readFileSync(path.join(__dirname,'demo_layers.json'),'utf8'));
const bbox=(coords)=>{ let b=[Infinity,Infinity,-Infinity,-Infinity]; const walk=c=>{ if(typeof c[0]==='number'){ b[0]=Math.min(b[0],c[0]); b[1]=Math.min(b[1],c[1]); b[2]=Math.max(b[2],c[0]); b[3]=Math.max(b[3],c[1]); } else c.forEach(walk); }; walk(coords); return b; };
const inter=(a,b)=>!(a[2]<b[0]||a[0]>b[2]||a[3]<b[1]||a[1]>b[3]);
const toEsriGeom=g=>{ if(g.type==='Polygon') return {rings:g.coordinates}; if(g.type==='Point') return {x:g.coordinates[0],y:g.coordinates[1]}; if(g.type==='LineString') return {paths:[g.coordinates]}; return null; };
let oid=1;
// dataset per URL fragment: feature source, attribute mapper, declared fields (for ?f=json and field validation)
const DATASETS=[
  { match:/ParcelsLandUse\/MapServer\/0/, src:'parcels', fields:['objectid','pid','parcelid','ownrlstnme','ownrfrstnme','address','gisacres','lusecode','landuse_description','taxmundist'],
    map:p=>({pid:p.pin, parcelid:p.pin.replace(/-/g,''), ownrlstnme:p.owner, ownrfrstnme:'', address:p.address, gisacres:p.acres, lusecode:'C', landuse_description:p.landuse, taxmundist:p.jurisdiction}), filter:p=>p.county==='Mecklenburg' },
  { match:/TaxSQL_Parcels\/MapServer\/0/, src:'parcels', fields:['OBJECTID','PIN','OWNER1','SITE_ADDRESS','CALC_ACRES','ZONING','LAND_USE','TOWNSHIP'],
    map:p=>({PIN:p.pin, OWNER1:p.owner, SITE_ADDRESS:p.address, CALC_ACRES:p.acres, ZONING:p.zoning, LAND_USE:p.landuse, TOWNSHIP:p.jurisdiction}), filter:p=>p.county==='Iredell' },
  { match:/NC1Map_Parcels\/FeatureServer\/1/, src:'parcels', fields:['OBJECTID','parno','altparno','ownname','siteadd','gisacres','parusedesc','parusecode','cntyname','municipality'],
    map:p=>({parno:p.pin, altparno:'', ownname:p.owner, siteadd:p.address, gisacres:p.acres, parusedesc:p.landuse, parusecode:'', cntyname:p.county, municipality:p.jurisdiction}) },
  { match:/NFHL\/MapServer\/28/, src:'flood', fields:['OBJECTID','FLD_ZONE','ZONE_SUBTY','SFHA_TF','STATIC_BFE','DFIRM_ID'], map:p=>({FLD_ZONE:p.zone, ZONE_SUBTY:'', SFHA_TF:p.sfha, STATIC_BFE:-9999, DFIRM_ID:'37119C'}) },
  // every seventh NWI polygon is open water ('Lake'), which the engine must drop
  { match:/Wetlands\/MapServer\/0/, src:'wetlands', fields:['OBJECTID','Wetlands.ATTRIBUTE','Wetlands.WETLAND_TYPE','Wetlands.ACRES'], map:(p,i)=>(i%7===6? {'Wetlands.ATTRIBUTE':'L1UBHh','Wetlands.WETLAND_TYPE':'Lake','Wetlands.ACRES':40}:{'Wetlands.ATTRIBUTE':'PFO1A','Wetlands.WETLAND_TYPE':'Freshwater Forested/Shrub Wetland','Wetlands.ACRES':1.2}) },
  // NCDOT 2025 stations (layer 1): integer AADT_yyyy with nulls
  { match:/AADTandTrafficSegments_gdb\/FeatureServer\/1/, src:'aadt', fields:['OBJECTID','LocationID','Located_On','Approach','Crossroad','County','Category','Direction','RouteID','FUNC_CLS','FNC_CLS_TX','RTE_CLS_TX','Latitude','Longitude','AADT_2022','AADT_2023','AADT_2024','AADT_2025'],
    map:(p,i)=>({LocationID:'0600000'+String(i).padStart(3,'0'), Located_On:p.route, Approach:'EAST OF', Crossroad:'', County:'Mecklenburg', Category:'VOLUME', Direction:'', RouteID:'10000'+String(i).padStart(6,'0'), FUNC_CLS:'4', FNC_CLS_TX:'Minor Arterial', RTE_CLS_TX:'', Latitude:0, Longitude:0, AADT_2025: i%3===0? null : p.aadt, AADT_2024:p.aadt-500, AADT_2023:p.aadt-900, AADT_2022:null}) },
  // NCDOT 2025 segments (layer 0): the real schema has no County or Located_On field; AADT is a double, AADT_Year the count year; RouteID is stable per road name (an LRS route id in production)
  { match:/AADTandTrafficSegments_gdb\/FeatureServer\/0/, src:'roads', fields:['OBJECTID','TSegID2025','RouteID','BeginMP','EndMP','AADT','AADTT','SU_PCT','MU_PCT','K_FACTOR','D_FACTOR','AADT_Year','ClassStaID'],
    map:(p,i)=>({TSegID2025:'S'+String(i).padStart(6,'0'), RouteID:'1000'+String([...String(p.name||'')].reduce((h,c)=>(h*31+c.charCodeAt(0))%9999991,7)).padStart(7,'0'), BeginMP:0, EndMP:1.2, AADT:p.aadt||null, AADTT:p.aadt? Math.round(p.aadt*0.06):null, SU_PCT:4, MU_PCT:2, K_FACTOR:0.09, D_FACTOR:0.55, AADT_Year:p.aadt? 2025:null, ClassStaID:''}) },
  // NCDOT 2024 stations fallback layer: AADT_yyyy are strings with blanks
  { match:/NCDOT__2024_AADT_Stations_published_September_2025\/FeatureServer\/0/, src:'aadt', fields:['OBJECTID','LocationID','County','Route','Location','RTE_CLS_TX','FNC_CLS_TX','AADT_2024','AADT_2022'],
    map:(p,i)=>({LocationID:'0600000'+String(i).padStart(3,'0'), County:'Mecklenburg', Route:p.route, Location:p.route, RTE_CLS_TX:'', FNC_CLS_TX:'Minor Arterial', AADT_2024:String(p.aadt-500), AADT_2022:' '}) },
  { match:/PLN\/Zoning\/MapServer\/0/, src:'zoning', fields:['OBJECTID','ZoneDes','ZoneClass','ZonePetition','RezoneDate'], map:p=>({ZoneDes:p.code, ZoneClass:'BUSINESS', ZonePetition:'', RezoneDate:null}), filter:p=>p.jurisdiction==='Charlotte' },
  { match:/Data\/Zoning\/MapServer\/0/, src:'zoning', fields:['OBJECTID','ZONING','CASE_','CUD','ZDISPLAY','JURISDIC'], map:p=>({ZONING:p.code, CASE_:'', CUD:'', ZDISPLAY:p.code, JURISDIC:'IREDELL'}), filter:p=>p.jurisdiction==='Iredell County' },
  // Mooresville: the ?f=json schema probe fails (connection dropped) while /query works, so the engine must apply the configured fallback field name (ZONING) rather than lose every code
  { match:/Data\/Zoning\/MapServer\/3/, src:'zoning', probeFails:true, fields:['OBJECTID','ZONING','ZDISPLAY','JURISDIC'], map:p=>({ZONING:p.code, ZDISPLAY:p.code, JURISDIC:'MOORESVILLE'}), filter:p=>p.jurisdiction==='Mooresville' },
  { match:/Tracts_Blocks\/MapServer\/10/, src:'tracts', fields:['OBJECTID','GEOID','NAME','STATE','COUNTY','AREALAND','AREAWATER'], map:(p,i)=>({GEOID:p.geoid, NAME:'Census Tract', STATE:'37', COUNTY:'119', AREALAND:9000000, AREAWATER: i%5===0? 1000000:0}) },
];
const tractsByGeoid=Object.fromEntries(DEMO.tracts.features.map(f=>[f.properties.geoid,f.properties]));
const parseBody=(req)=>{ const p=new URLSearchParams(req.postData()||''); const u=new URL(req.url()); u.searchParams.forEach((v,k)=>{ if(!p.has(k)) p.set(k,v); }); return p; };
const SQL_WORDS=new Set(['in','and','or','not','like','null','is','between']);
const fieldRefs=(where)=>(where.replace(/'[^']*'/g,"''").match(/[A-Za-z_][\w.]*/g)||[]).filter(t=>!SQL_WORDS.has(t.toLowerCase()));
const OPS={'=':(a,b)=>String(a)==String(b),'<>':(a,b)=>String(a)!=String(b),'>':(a,b)=>+a>+b,'<':(a,b)=>+a<+b,'>=':(a,b)=>+a>=+b,'<=':(a,b)=>+a<=+b};
// supports conjunctions of: FIELD IN (...), FIELD <op> 'text' | number; anything else is ignored (treated as true)
function compileWhere(where){ const conds=[]; let rest=where.replace(/(\w[\w.]*)\s+IN\s*\(([^)]*)\)/gi,(m,k,v)=>{ const vals=v.split(',').map(s=>s.trim().replace(/^'|'$/g,'')); conds.push(a=>vals.includes(String(a[k]))); return ' '; });
  rest.replace(/([A-Za-z_][\w.]*)\s*(>=|<=|<>|=|>|<)\s*(?:'([^']*)'|(-?[\d.]+))/g,(m,k,op,s,n)=>{ const rhs=s!=null? s:n; conds.push(a=>a[k]!=null&&OPS[op](a[k],rhs)); return ' '; }); return a=>conds.every(c=>c(a)); }
function handleArcgis(route, log){ const req=route.request(); const url=req.url(); const ds=DATASETS.find(d=>d.match.test(url)); if(!ds){ log('MOCK 404 '+url.slice(0,100)); return route.fulfill({status:404,body:'{}'}); }
  const u=new URL(url); const json=(o)=>route.fulfill({status:200,headers:{'content-type':'application/json','access-control-allow-origin':'*'},body:JSON.stringify(o)});
  const isPoly=/parcels|flood|wetlands|zoning|tracts/.test(ds.src); const gtype=isPoly? 'esriGeometryPolygon': ds.src==='roads'? 'esriGeometryPolyline':'esriGeometryPoint';
  if(!/\/query$/.test(u.pathname)){ if(ds.probeFails){ log('MOCK '+ds.src+' probe failed (simulated)'); return route.abort('connectionreset'); } return json({id:0,name:ds.src,type:'Feature Layer',geometryType:gtype,objectIdField:ds.fields.find(f=>/^objectid$/i.test(f))||'OBJECTID',maxRecordCount:2000,supportsPagination:true,advancedQueryCapabilities:{supportsPagination:true,supportsOrderBy:true},fields:ds.fields.map(n=>({name:n,type:(/acre|AADT|AREALAND|AREAWATER|ACRES|BFE|MP$|PCT|FACTOR|Latitude|Longitude/.test(n)&&!/Year/.test(n)&&!/2024_AADT_Stations/.test(url))?'esriFieldTypeDouble':'esriFieldTypeString',alias:n}))}); }
  const p=parseBody(req); const where=p.get('where')||'1=1'; const declared=new Set(ds.fields.map(f=>f.toLowerCase()));
  const bad=fieldRefs(where).find(f=>!declared.has(f.toLowerCase())); const outF=(p.get('outFields')||'*').split(',').map(s=>s.trim()).filter(s=>s&&s!=='*'); const badOut=outF.find(f=>!declared.has(f.toLowerCase()));
  if(bad||badOut){ log(`MOCK ${ds.src} 400 invalid field ${bad||badOut}`); return json({error:{code:400,message:'Unable to complete operation.',details:[`'Invalid field: ${bad||badOut}' parameter is invalid`]}}); }
  let feats=DEMO[ds.src].features.filter(f=>!ds.filter||ds.filter(f.properties));
  if(p.get('geometry')){ let g; try{ g=JSON.parse(p.get('geometry')); }catch(e){ g=null; } if(g&&g.rings){ const qb=bbox(g.rings); feats=feats.filter(f=>inter(bbox(f.geometry.coordinates),qb)); } }
  const test=compileWhere(where); feats=feats.filter((f,i)=>test(ds.map(f.properties,i)));
  const off=+(p.get('resultOffset')||0), cnt=+(p.get('resultRecordCount')||2000); const page=feats.slice(off,off+cnt);
  log(`MOCK ${ds.src} where="${where.slice(0,40)}" -> ${page.length}/${feats.length}`);
  return json({objectIdFieldName:'OBJECTID', fields:ds.fields.map(n=>({name:n})), exceededTransferLimit: off+cnt<feats.length, features:page.map((f,i)=>({attributes:{OBJECTID:oid++,...ds.map(f.properties,off+i)}, geometry:toEsriGeom(f.geometry)}))}); }
function handleOther(route, log){ const u=new URL(route.request().url()); const json=(o)=>route.fulfill({status:200,headers:{'content-type':'application/json','access-control-allow-origin':'*'},body:JSON.stringify(o)});
  if(u.hostname==='api.censusreporter.org'){ const ids=(u.searchParams.get('geo_ids')||'').split(','); const data={}; for(const id of ids){ const t=tractsByGeoid[id.replace(/^14000US/,'')]; if(t) data[id]={B01003:{estimate:{B01003001:t.pop}},B19013:{estimate:{B19013001:t.medianIncome}},B23025:{estimate:{B23025004:t.workers}}}; } log('MOCK censusreporter '+ids.length+' ids'); return json({release:{id:'acs2024_5yr',years:'2020-2024'},data}); }
  if(u.hostname==='elevation.nationalmap.gov'){ const p=parseBody(route.request()); const g=JSON.parse(p.get('geometry')); log('MOCK 3DEP '+g.points.length+' pts'); return json({samples:g.points.map((pt,i)=>({location:{x:pt[0],y:pt[1]},locationId:i,value:String(240+(pt[0]+80.9)*600+(pt[1]-35.4)*300),rasterId:1,resolution:1}))}); }
  if(u.hostname==='epqs.nationalmap.gov'){ return json({value:'241.5',location:{x:0,y:0}}); }
  if(u.hostname==='valhalla1.openstreetmap.de'){ const j=JSON.parse(u.searchParams.get('json')); const {lat,lon}=j.locations[0]; const ring=(r)=>{ const c=[]; for(let a=0;a<=360;a+=15){ const t=a*Math.PI/180; c.push([lon+r*Math.cos(t)*1.2,lat+r*Math.sin(t)]); } return c; }; log('MOCK valhalla'); return json({type:'FeatureCollection',features:j.contours.map(c=>({type:'Feature',properties:{contour:c.time,metric:'time'},geometry:{type:'Polygon',coordinates:[ring(c.time*0.004)]}}))}); }
  if(u.hostname==='photon.komoot.io'){ log('MOCK photon'); return json({type:'FeatureCollection',features:[{type:'Feature',geometry:{type:'Point',coordinates:[-80.8101,35.5849]},properties:{name:'Mooresville',city:'Mooresville',state:'North Carolina',type:'city'}}]}); }
  if(u.hostname==='nominatim.openstreetmap.org'){ return json([{lat:'35.5849',lon:'-80.8101',display_name:'Mooresville, Iredell County, North Carolina'}]); }
  return null; }
module.exports={ install(page, log){ page.route(/^https?:\/\/(?!localhost|js\.arcgis\.com)/, route=>{ const u=new URL(route.request().url()); const r=handleOther(route,log); if(r!==null) return; if(/\/rest\/services\//.test(u.pathname)) return handleArcgis(route,log); route.abort(); }); }, DATASETS, compileWhere, fieldRefs };
