/* ===== Land Logic configuration: SDK, basemaps, home, place presets, data sources (live + demo) ===== */
const CFG = {
  sdkVersion: "__SDK_VER__",
  home: { center:[-80.86,35.43], zoom:11, viewbox:"-81.1,35.1,-80.5,35.75" },
  basemaps: [
    { id:"gray-vector", title:"Light gray canvas (Esri)", kind:"esri" },
    { id:"topo-vector", title:"Topographic (Esri)", kind:"esri" },
    { id:"hybrid", title:"Imagery with labels (Esri)", kind:"esri" },
    { id:"satellite", title:"Imagery (Esri)", kind:"esri" },
    { id:"streets-vector", title:"Streets (Esri)", kind:"esri" },
    { id:"dark-gray-vector", title:"Dark gray (Esri)", kind:"esri" },
    { id:"osm-raster", title:"OpenStreetMap (raster)", kind:"osm", url:"https://tile.openstreetmap.org/{level}/{col}/{row}.png", copyright:"© OpenStreetMap contributors", fallback:true },
  ],
  // rough jurisdiction outlines (lon, lat) used for named-area searches and jurisdiction inference; replace with authoritative boundaries in production
  places: {
    "Huntersville":[[-80.93,35.36],[-80.78,35.36],[-80.78,35.47],[-80.93,35.47],[-80.93,35.36]],
    "Cornelius":[[-80.94,35.455],[-80.83,35.455],[-80.83,35.51],[-80.94,35.51],[-80.94,35.455]],
    "Davidson":[[-80.88,35.47],[-80.78,35.47],[-80.78,35.54],[-80.88,35.54],[-80.88,35.47]],
    "Mooresville":[[-80.93,35.52],[-80.76,35.52],[-80.76,35.64],[-80.93,35.64],[-80.93,35.52]],
    "Charlotte":[[-80.98,35.17],[-80.70,35.17],[-80.70,35.38],[-80.98,35.38],[-80.98,35.17]],
    "Iredell County":[[-81.02,35.52],[-80.65,35.52],[-80.65,35.98],[-81.02,35.98],[-81.02,35.52]],
    "Mecklenburg County":[[-81.06,35.0],[-80.55,35.0],[-80.55,35.52],[-81.06,35.52],[-81.06,35.0]],
  },
  jurisdictionCounty: {"Charlotte":"Mecklenburg","Huntersville":"Mecklenburg","Cornelius":"Mecklenburg","Davidson":"Mecklenburg","Mecklenburg County":"Mecklenburg","Mooresville":"Iredell","Iredell County":"Iredell"},
  limits: { parcels:1500, context:2000, tracts:1500 },
  sources: {
    // Parcels: county services first (schema read at runtime), NC OneMap statewide parcels as fallback (uniform GICC schema)
    parcels: [
      { label:"Mecklenburg County GIS parcels (ParcelsLandUse)", county:"Mecklenburg", counties:["Mecklenburg"], defaultJurisdiction:"Mecklenburg County", vintage:"as served today", licence:"county open data",
        url:"https://meckags.mecklenburgcountync.gov/server/rest/services/Parcels/ParcelsLandUse/MapServer/0",
        fields:{ pin:["pid","PID","parcelid"], owner:["ownrlstnme","ownerlastname","ownname"], owner2:["ownrfrstnme","ownerfirstname"], address:["address","siteadd","situs"], acres:["gisacres","totalac","acres"], landuse:["landuse_description","landuse","lusecode"], jurisdiction:["taxmundist","municipality","jurisdiction"], zoning:null },
        fallback:{ label:"NC OneMap statewide parcels (Mecklenburg)", url:"https://services.nconemap.gov/secure/rest/services/NC1Map_Parcels/FeatureServer/1", where:"cntyname = 'Mecklenburg'", vintage:"as served today", licence:"NC OneMap open data",
          fields:{ pin:["parno","altparno"], owner:["ownname"], address:["siteadd"], acres:["gisacres"], landuse:["parusedesc","parusecode"], jurisdiction:["municipality"], zoning:null } } },
      { label:"Iredell County GIS parcels (TaxSQL_Parcels)", county:"Iredell", counties:["Iredell"], defaultJurisdiction:"Iredell County", vintage:"as served today", licence:"county data; live query only, not redistributed",
        url:"https://maps.iredellcountync.gov/server/rest/services/Data/TaxSQL_Parcels/MapServer/0",
        fields:{ pin:{re:"^(pin|parcel_?id|parno|gpin)$"}, owner:{re:"^(owner|own_?name|ownname|owner1|ownrlstnme)$"}, address:{re:"(site_?add|situs|phys_?add|address|loc_?add)"}, acres:{re:"acre"}, landuse:{re:"(land_?use|parusedesc|use_?desc)"}, jurisdiction:{re:"(juris|municipal|city|town)"}, zoning:{re:"^zon"} },
        fallback:{ label:"NC OneMap statewide parcels (Iredell)", url:"https://services.nconemap.gov/secure/rest/services/NC1Map_Parcels/FeatureServer/1", where:"cntyname = 'Iredell'", vintage:"as served today", licence:"NC OneMap open data",
          fields:{ pin:["parno","altparno"], owner:["ownname"], address:["siteadd"], acres:["gisacres"], landuse:["parusedesc","parusecode"], jurisdiction:["municipality"], zoning:null } } },
    ],
    // NCDOT AADT count stations (2025 publication; AADT_yyyy are integers with nulls). Fallback: the 2024 stations layer (AADT_yyyy are strings with blanks), tried before demo counts.
    aadt: { label:"NCDOT 2025 AADT stations", url:"https://services.arcgis.com/NuWFvHYDMVmmxMeM/arcgis/rest/services/NCDOT_2025_AADTandTrafficSegments_gdb/FeatureServer/1", where:"County IN ('Mecklenburg','Iredell')",
      outFields:"LocationID,Located_On,Approach,Crossroad,County,FNC_CLS_TX,AADT_2025,AADT_2024,AADT_2023,AADT_2022", fields:{ aadt:["AADT_2025","AADT_2024","AADT_2023","AADT_2022"], route:"Located_On", cross:"Crossroad", year:null },
      fallback:{ label:"NCDOT 2024 AADT stations (published September 2025)", url:"https://services.arcgis.com/NuWFvHYDMVmmxMeM/arcgis/rest/services/NCDOT__2024_AADT_Stations_published_September_2025/FeatureServer/0", where:"County IN ('Mecklenburg','Iredell')",
        outFields:"LocationID,County,Route,Location,FNC_CLS_TX,AADT_2024,AADT_2022", fields:{ aadt:["AADT_2024","AADT_2022"], route:"Location", cross:null, year:null } } },
    // NCDOT AADT segments (polylines with the count): frontage and corner detection; demo roads offline. Real layer 0 schema: RouteID, BeginMP, EndMP, AADT, AADTT, SU_PCT, MU_PCT, K_FACTOR, D_FACTOR, AADT_Year, ClassStaID (no County field)
    roads: { label:"NCDOT 2025 AADT segments", url:"https://services.arcgis.com/NuWFvHYDMVmmxMeM/arcgis/rest/services/NCDOT_2025_AADTandTrafficSegments_gdb/FeatureServer/0", where:"AADT > 0", outFields:"RouteID,BeginMP,EndMP,AADT,AADTT,AADT_Year",
      fields:{ route:["RouteID"], aadt:["AADT"], year:["AADT_Year"] } },
    // Flood: server-side SFHA filter (plan definition); Zone X and open water never leave the server. Polygon layers get the long timeout and generalised geometry in fetchContext.
    flood: { label:"FEMA NFHL flood hazard areas", url:"https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/28", where:"SFHA_TF = 'T'", outFields:"FLD_ZONE,ZONE_SUBTY,SFHA_TF,STATIC_BFE,DFIRM_ID", fields:{ zone:"FLD_ZONE", sfha:"SFHA_TF", subtype:"ZONE_SUBTY" } },
    // NWI: polygons whose resolved type field equals excludeType (open water 'Lake') are dropped client-side after the query
    nwi: { label:"USFWS National Wetlands Inventory", url:"https://fwspublicservices.wim.usgs.gov/wetlandsmapservice/rest/services/Wetlands/MapServer/0", outFields:"*", fields:{ type:["Wetlands.WETLAND_TYPE","WETLAND_TYPE"], code:["Wetlands.ATTRIBUTE","ATTRIBUTE"] }, excludeType:"Lake" },
    // Zoning: Charlotte UDO (city + ETJ); Iredell County and Mooresville. Huntersville, Cornelius and Davidson publish no discoverable REST service: those parcels show "no district found" in live mode.
    zoning: [
      { label:"Charlotte UDO zoning (PLN/Zoning)", jurisdiction:"Charlotte", url:"https://gis.charlottenc.gov/arcgis/rest/services/PLN/Zoning/MapServer/0", outFields:"ZoneDes,ZoneClass,ZonePetition", fields:{ code:["ZoneDes","ZONEDES","Zoning"] } },
      { label:"Iredell County zoning (unincorporated)", jurisdiction:"Iredell County", url:"https://maps.iredellcountync.gov/server/rest/services/Data/Zoning/MapServer/0", fields:{ code:{re:"^(zoning|zone|zdisplay|zon_?code)$", fallback:"ZONING"} } },
      { label:"Mooresville zoning", jurisdiction:"Mooresville", url:"https://maps.iredellcountync.gov/server/rest/services/Data/Zoning/MapServer/3", fields:{ code:{re:"^(zoning|zone|zdisplay|zon_?code)$", fallback:"ZONING"} } },
    ],
    // Census geography: TIGERweb 2020-vintage tracts (layer 10) so GEOIDs join the ACS 2020-2024 tabulation geography
    tracts: { label:"Census TIGERweb tracts (2020 vintage)", url:"https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Tracts_Blocks/MapServer/10", outFields:"GEOID,NAME,STATE,COUNTY,AREALAND,AREAWATER", fields:{ geoid:"GEOID", areaLand:"AREALAND", areaWater:"AREAWATER" } },
    acs: { label:"Census Data API ACS 5-year (keyed)", base:"https://api.census.gov/data/2024/acs/acs5", vars:["B01003_001E","B19013_001E","B23025_004E"], popVar:"B01003_001E", incomeVar:"B19013_001E", workersVar:"B23025_004E",
      reporter:{ label:"Census Reporter ACS 2020-2024 5-year", url:"https://api.censusreporter.org/1.0/data/show/acs2024_5yr", tables:["B01003","B19013","B23025"], popTable:"B01003", popCol:"B01003001", incomeTable:"B19013", incomeCol:"B19013001", workersTable:"B23025", workersCol:"B23025004", chunk:80 } },
    dem3dep: { label:"USGS 3DEP elevation (getSamples)", url:"https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer" },
    epqs: { label:"USGS EPQS point query", url:"https://epqs.nationalmap.gov/v1/json" },
    valhalla: { label:"FOSSGIS Valhalla isochrones (fair use)", url:"https://valhalla1.openstreetmap.de/isochrone" },
    photon: { label:"Photon (komoot) place search", url:"https://photon.komoot.io/api/" },
    nominatim: { label:"Nominatim one-shot search", url:"https://nominatim.openstreetmap.org/search" },
  },
  liveSources: {
    parcels:{label:"County GIS parcels (live service)", vintage:"as served today", licence:"county open data; attribute"},
    aadt:{label:"NCDOT AADT count stations (live service)", vintage:"latest published counts", licence:"open data"},
    roads:{label:"NCDOT AADT segments (live service)", vintage:"latest published counts", licence:"open data"},
    flood:{label:"FEMA National Flood Hazard Layer (live service)", vintage:"effective NFHL", licence:"public domain"},
    nwi:{label:"USFWS National Wetlands Inventory (live service)", vintage:"current NWI", licence:"public domain"},
    zoning:{label:"Jurisdiction zoning districts (live service)", vintage:"as served today", licence:"public record"},
    acs:{label:"Census TIGERweb tracts + ACS 5-year (Census Reporter or Census API; the one that answered is named at run time)", vintage:"ACS 2020-2024", licence:"public domain"},
    dem:{label:"USGS 3DEP elevation point query (live)", vintage:"3DEP", licence:"public domain"},
  },
  demoSources: {
    parcels:{label:"Demo parcels (synthetic, modelled on county GIS)", vintage:"2026-12", licence:"demo"},
    aadt:{label:"Demo traffic counts (synthetic, modelled on NCDOT AADT)", vintage:"2024 pattern", licence:"demo"},
    roads:{label:"Demo road centrelines (synthetic)", vintage:"2024 pattern", licence:"demo"},
    flood:{label:"Demo flood zones (synthetic, modelled on FEMA NFHL)", vintage:"2026-12", licence:"demo"},
    nwi:{label:"Demo wetlands (synthetic, modelled on NWI)", vintage:"2026-12", licence:"demo"},
    zoning:{label:"Demo zoning districts (synthetic)", vintage:"2026-12", licence:"demo"},
    acs:{label:"Demo tracts and population (synthetic, modelled on ACS)", vintage:"2026-12", licence:"demo"},
    dem:{label:"Demo slope attribute (synthetic)", vintage:"2026-12", licence:"demo"},
    storage:{label:"Self-storage supply model (demo estimate)", vintage:"2026", licence:"demo"},
  },
};
const DEMO = __DEMO__;
