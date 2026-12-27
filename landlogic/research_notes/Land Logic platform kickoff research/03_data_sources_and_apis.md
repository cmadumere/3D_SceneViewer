# 03 — US data sources and APIs for site search and evaluation

Research date: 2026-12-27. Scope: United States, with North Carolina / Charlotte examples. Method: WebSearch only (WebFetch unavailable for most hosts), so quoted figures come from search-returned page content and are flagged where the source is secondary or the page could not be fully read. Anything marked **unverified** was not confirmed against a primary source and must not be treated as fact.

## Summary

A site-search and evaluation engine for Land Logic needs roughly eight data families: parcels and ownership, zoning and land use, demographics and market, mobility and traffic, environmental and physical constraints, imagery and basemaps, utilities, and market comps/listings/permits. The federal layers (Census ACS and LODES, FEMA NFHL, USFWS wetlands, EPA Envirofacts/ECHO, USDA SSURGO, USGS 3DEP and 3DHP, NAIP, HIFLD) are free, served as ArcGIS REST or simple REST/SQL endpoints, and carry no use restrictions — they should be ingested and hosted by Land Logic itself rather than proxied live. The commercial layers split into two groups: vendors with published self-serve pricing that a startup can budget today (Regrid parcels at $0.10–$0.15 per record over a 2,000-record monthly base; Zoneomics zoning from $134–$284/month; Shovels permits at $599–$999/month; Esri Location Platform geocoding/basemaps/GeoEnrichment with explicit per-1,000 rates; Google and Mapbox map tiles; Planet SkySat at $6–$40/km²), and sales-led vendors whose prices are never published (ATTOM, LightBox, Cotality, Placer.ai, Advan/Unacast/StreetLight, Nearmap, Vexcel, EagleView, First Street, Dodge, ConstructConnect, UrbanFootprint). The licensing pattern that matters most for a multi-tenant SaaS is consistent across vendors: display inside your web app with attribution is normally fine; bulk export, offline caching, resale, "competing product" use, and (increasingly) AI-model training are prohibited or require written approval and extra fees. Listings and comps are the hardest category — CoStar/LoopNet, Crexi and Land.com offer no sanctioned read API, and CoStar's terms explicitly bar exposing its data to AI tools — so Land Logic should plan for client-supplied comps, MLS/RESO feeds via aggregators, and permit data (Shovels) rather than listing-portal data. North Carolina is an unusually good launch geography: NC OneMap publishes free statewide parcels refreshed weekly, Mecklenburg County publishes daily-updated CAMA parcels under an MIT licence, and NCDOT publishes AADT as an ArcGIS feature service.

## Findings

### 1. Parcels and ownership

**Takeaway.** Four national parcel vendors (Regrid, ATTOM, LightBox, Cotality) all claim ~155–160M parcels and 3,000+ counties; only Regrid and ReportAll publish prices. All forbid resale/bulk redistribution; Regrid's API terms also restrict geometry extraction into derivative products and offline caching without written approval. In North Carolina, free county and state parcel data is good enough to prototype on.

**Regrid (Loveland Technologies)**
- Self-serve API plans: "Each monthly plan includes 2,000 parcel records and 200,000 tiles"; overage "$0.10 per additional parcel record on Standard and $0.15 on Premium, with $0.001 per additional tile on both"; billing is by records returned, not calls; a monthly spend cap can be set — https://support.regrid.com/reference/plan-options (plan changelog v2025.9.23: https://support.regrid.com/changelog/self-serve-api-plans)
- Enterprise API "for more than 10,000 records per month", "customizable high-volume based annual licenses" — https://regrid.com/api
- Coverage: "all 50 states + DC, 160M+ parcel records, with Canada available under an enterprise contract"; free trial tokens limited to 7 counties — https://support.regrid.com/docs/mcp-server ; https://support.regrid.com/docs/general-faqs
- Regrid also ships an MCP server for LLM agents (relevant to an AI-centric product) — https://support.regrid.com/docs/mcp-server
- Building footprints: April 2025 update reported "197.3 million building footprints" and "33,554,559 parcels refreshed across 488 counties" in that month; a monthly Google Sheets coverage report exists — https://regrid.com/blog/april-2025-parcel-data-update
- County-level freshness and fill rates are published per county (e.g., Coffee County, AL last refresh 2025-12-09; building-footprint sqft coverage 56–87% across sampled counties) — https://app.regrid.com/store/us/al/coffee
- Licence terms (Data EULA): end user "will NOT resell or provide bulk downloads of the parcel data and associated assessment information to third parties"; may not build "a website, product, or service that competes with LOVELAND's product"; attribution with a link to regrid.com required on each page — https://regrid.com/terms/data-eula
- Data Store licence: prohibits "(a) creating, offering, or selling a website, product, or service that may compete with any of Loveland's products or services; (b) reselling the Data to third parties; (c) sublicensing ... (d) otherwise making the Data available to third parties"; bars feeding the data into AI models for training/fine-tuning except internal use whose outputs don't reproduce a substantial portion — https://app.regrid.com/store/license
- API/Tileserver terms: bar extracting or processing parcel geometries into derivative works outside web and mobile applications without written approval ("additional fees may be applicable"); prohibit caching data offline without written approval — https://regrid.com/terms/api
- Older pricing ($500–$2,000/month; a 2021 $12K/yr promo with 120,000 records) is superseded — https://regrid.com/blog/apipackages ; https://regrid.com/blog/2023-parcel-data-price-change

**ATTOM**
- Coverage: "more than 160 million U.S. properties and 99% of the U.S. population"; parcel boundaries "more than 155 million properties and over 3,000 counties" (ATTOM's pages are internally inconsistent between 155M and 160M) — https://www.attomdata.com/about-us/attom-difference/ ; https://www.attomdata.com/data/boundaries-data/
- Delivery: "APIs, bulk files, match & append"; boundary datasets "can be purchased individually for any combination of geographies such as state or county" — https://cloud-help.attomdata.com/article/478-boundary
- Pricing is not published; third-party figures ($95/month entry, $1,000+/month production, 200 calls/min) are **unverified** — https://apis.io/plans/attomdata/attomdata-plans-pricing/
- Developer legal page (2018 site terms) grants only a "non-exclusive, limited term, revocable, nontransferable, non-sublicensable" licence for internal evaluation; production redistribution rights come from the signed contract — https://api.developer.attomdata.com/legal
- ATTOM acquired Estated (its former lower-cost API competitor) — https://estated.com/

**LightBox (SmartParcels / SmartFabric)**
- "over 97% of US counties" (valuation FAQ, April 2023) and "3,000+ counties"; "300+ property and tax attributes"; delivery via "bulk data, real-time API, or LightBox Vision" — https://lightbox.document360.io/valuation/docs/faq-parcel-data-coverage-and-nuances ; https://www.lightboxre.com/product/smartparcels/
- Parcels API returns boundary, centroid, situs address, tax attributes, owner, sales history, land use and zoning — https://developer.lightboxre.com/apis/parcels
- Pricing "from pay-as-you-go to high-volume enterprise packages"; production requires a company account and sales conversation; free sandbox/trial — https://developer.lightboxre.com/production-access ; https://developer.lightboxre.com/
- LightBox also resells a FEMA NFHL API with address/parcel lookups and a zoning dataset "sourced from municipalities" — https://developer.lightboxre.com/apis/fema-national-flood-hazard-layer ; https://lightboxre.com/zoning-data/

**Cotality (formerly CoreLogic)**
- ParcelPoint now marketed as "Parcel Essentials": "more than 157 million parcel boundaries and 150+ standardized property attributes"; "pricing varies based on volume, geography, and delivery" — https://www.cotality.com/products/parcelpoint
- Developer platform exposes a "Spatial API — Geographic and boundary data for parcels, neighborhoods, and counties" — https://develop.cotality.com/getting-started/overview
- AWS Marketplace sample listing describes quarterly update frequency, GeoJSON output — https://aws.amazon.com/marketplace/pp/prodview-a63n6j67p5c54
- Third-party claim that live data needs an MLS-issued client credential or an enterprise data-share contract is **unverified** — https://apis.io/plans/corelogic/corelogic-plans-pricing/

**ReportAll USA**
- "packages start as low as $1,875"; Feature Service sold as "unlimited or metered"; metered allowances expire one year after most recent purchase; subject to a Production API Agreement — https://reportallusa.com/parcel-data-api ; https://reportallusa.com/products/feature-service
- Coverage claims vary across its own pages: "over 154M parcels in 3,100+ counties", "158.4 million parcels in over 3214 U.S. counties", "160.6 million parcels" — https://reportallusa.com/products/api ; https://reportallusa.com/industries/technology
- Also sold through the ArcGIS Marketplace — https://www.esri.com/en-us/arcgis-marketplace/listing/products/b6ca2845ea3a487c87916d5694ce670b

**County and state GIS (North Carolina example)**
- NC OneMap statewide parcels are an aggregate of county data, downloadable by county or all counties, "refreshed weekly", free — https://it.nc.gov/documents/files/nc-parcels-brief/open ; service: https://services.nconemap.gov/secure/rest/services/NC1Map_Parcels/MapServer/0/iteminfo?f=pjson
- Mecklenburg County "Tax Parcels with CAMA Data" is "updated daily"; the county's open data repository is on GitHub and "all of our data is licensed under the MIT open source license"; imagery and lidar are not available for download without a data request form — https://maps.mecknc.gov/opendata/metadata/Tax_Parcels_with_CAMA_Data.html ; https://github.com/mecklenburg-gis/mecklenburg-gis-opendata
- Charlotte also hosts a county parcel MapServer — https://gis.charlottenc.gov/arcgis/rest/services/CountyData/Parcels/MapServer/info/iteminfo

**Gaps.** No vendor publishes a county-by-county freshness table that could be read in this environment (Regrid's exists as a Google Sheet). No ATTOM, LightBox or Cotality production price was obtainable. Whether owner names can be displayed to end users in a multi-tenant SaaS is governed by each vendor's contract plus state privacy rules (e.g., some NC counties restrict owner-name display) — not resolved here.

### 2. Zoning and land use

**Takeaway.** No vendor has true national parcel-level zoning. Zoneomics publishes API pricing and is the engine behind Regrid's standardized `zoning_type`/`zoning_subtype` fields (Premium schema only, coverage varies 33–99% by county). Gridics is city-adoption-driven (mostly Florida and a handful of large metros). UrbanFootprint is sales-led. For small NC jurisdictions, municipal GIS portals remain the fallback, and normalising codes is a product feature Land Logic must build or buy.

- Zoneomics published tiers: a plan starting at $134/month (10,000 tiling calls, 100 point-based calls) and a "Builder" plan at $284/month (25,000 tiling calls, 250 point-based calls); overage "$1.00 per 1,000 tiles, $1.50 per point-based call, $0.40 per Zone Permits credit, and $0.12 per unlocked property"; a Premium schema adds "conditional controls, parking requirements, and short-term rental data"; a custom plan example lists "20 million zone map tiles, 10,000 point-based calls, and 2,000 hectares for area-based calls" — https://www.zoneomics.com/pricing/zoning-data-apis ; https://www.zoneomics.com/pricing/api
- Zoneomics API lets users "submit requests for zoning data coverage where information is not yet available" (i.e., coverage is not complete) — https://www.zoneomics.com/api-documentation/request
- Regrid standardized zoning: `zoning_type` values "Residential, Commercial, Industrial, Agriculture, Mixed, Special, Planned, and Overlay", subtypes such as Single Family / Multi Family / Light Industrial, "produced by Zoneomics", Premium schema only; raw local `zoning` field "shouldn't be used for comparing zoning across jurisdictions" — https://support.regrid.com/parcel-data/zoning-schema ; https://support.regrid.com/docs/land-use-zoning
- Regrid county fill rates for zoning vary widely: Henry County VA 99% vs Teton County WY 33% — https://app.regrid.com/store/us/va/henry ; https://app.regrid.com/store/us/wy/teton
- Gridics: enterprise API returns "applicable zones and overlays, maximum buildable area, maximum footprint, allowable addition, height, density" at "a low, predictable rate per API call"; named adopters are Florida cities (Miami, Fort Lauderdale, Miami Beach), Albuquerque, Cupertino, Orange County FL, Yuba County CA; no published jurisdiction count — https://developer.gridics.com/plans ; https://gocodebook.com/compare/gridics (competitor page) ; https://prnewswire.com/news-releases/florida-cities-turn-to-gridics-to-digitize-parcel-level-zoning--housing-data-301245209.html
- UrbanFootprint: AWS Marketplace private offers only ("pricing is based on the duration and terms of your contract"); describes "Base Canvas" and "Parcel Reference Data" with "current zoning, property values, property taxes" as attributes; no documented standalone zoning API found — https://aws.amazon.com/marketplace/pp/prodview-nkk4f3esq5f26 ; https://urbanfootprint.com/blog/urban-planning/unlock-the-powers-of-unified-parcel-data/
- Cotality zoning dataset lists "setbacks, floor area ratio (FAR), lot coverage, maximum height, density" — https://www.cotality.com/products/zoning-data
- A new entrant, Land Use Labs, launched a subscription zoning platform in November 2026 where "each subscription includes API keys to access the Zoning API" (RISMedia, 2026-11-16) — https://www.rismedia.com/2026/11/16/land-use-labs-launches-interactive-platform-on-demand-zoning-lookups/

**Gaps.** No source gives the number of US jurisdictions with vendor-normalised zoning. UrbanFootprint API/pricing unknown. For Charlotte/Mecklenburg, the city's UDO zoning layer is published by the city's GIS, but I did not retrieve the specific service URL.

### 3. Demographics, market, mobility, traffic, POI

**Takeaway.** Census ACS and LODES are free and sufficient for baseline demographics and workforce; Esri's Updated Demographics (2026/2031 vintage, 2,000+ variables) are the practitioner standard in retail site selection and are available pay-as-you-go via GeoEnrichment at $1 per 1,000 attributes. Foot traffic (Placer.ai, Advan, Unacast) and mobility (StreetLight) are all sales-led, expensive and generally licensed per location or seat; traffic counts from state DOTs (NCDOT) are free. For POIs, Overture Places (CDLA-Permissive, ~99M places as of Dec 2026) and Foursquare OS Places (Apache 2.0) remove the need to pay Google per lookup.

**Census Bureau**
- Data API: "up to 50 variables in a single API query and can make up to 500 queries per IP address per day" without a key; key is free; public apps' calls count cumulatively across all end users — https://www.census.gov/data/developers/guidance/api-user-guide.Query_Limits.html ; https://www.census.gov/data/developers/guidance/api-user-guide.API_Key.html
- LEHD LODES: no API; bulk download tree at lehd.ces.census.gov/data/lodes/LODES8/, Version 8 "enumerated with 2020 census blocks"; 2024 LODES released and OnTheMap updated 2026-11-05, covering 2002–2024 for most states — https://lehd.ces.census.gov/data/lodes/LODES8/LODESTechDoc8.4.pdf ; https://www.census.gov/programs-surveys/ces/news-and-updates/updates/11052026.html

**Esri demographics and GeoEnrichment**
- 2026 Updated Demographics released June 2026, "2026/2031 vintage"; ArcGIS Tapestry 2026 with "12 LifeMode groups and 60 segments"; old Tapestry Segmentation retired; Market Potential grew to 3,660 variables — https://doc.esri.com/en/arcgis-data/latest/esri-demographics/united-states.html ; https://www.esri.com/arcgis-blog/products/bus-analyst/announcements/whats-new-in-arcgis-business-analyst-web-app-june-2026
- Location Platform pricing: GeoEnrichment "$1 per 1,000 attributes (data variables)" with 0 free; basemap tiles first 2M/month free then $0.15 per 1,000; basemap sessions 1,000 free then $4 per 1,000; non-stored geocodes 20,000 free then $0.50 per 1,000; stored geocodes $4 per 1,000; technical support $2,500/year — https://location.arcgis.com/pricing/ ; https://developers.arcgis.com/rest/geoenrichment/
- Without pay-as-you-go enabled, a service that exceeds its free tier is disabled until the next cycle — https://location.arcgis.com/help/deployment-considerations/
- ArcGIS Online credit model differs (e.g., "10 credits per 1,000 attributes" in Insights docs) — relevant only if Land Logic uses an ArcGIS Online org rather than Location Platform — https://doc.arcgis.com/en/insights/latest/administer/credits.htm

**Other demographic vendors**
- Claritas: offers "demographics, consumer segmentation and financial data for any location you select or trade area you create"; public Information Services Agreement and licensor-specific terms exist (2021, 2024 PDFs); API ("Claritas 360 Web Services") described only in a secondary source — **unverified** — https://claritas.com/data/ ; https://claritas.com/wp-content/uploads/2024/07/Information-Services-Agreement-Licensor-Data-Specific-Terms-7.23.24.pdf
- Synergos Technologies (PopStats, LandScape) licenses to site-selection SaaS (SiteSeer partnership, 2019); no public API or price — https://www.prweb.com/releases/siteseer_technologies_partner_of_synergos_technologies_to_provide_mri_data_insights/prweb16194325.htm ; https://cherre.com/vendors/synergos-technologies/
- PolicyMap offers API and flat-file licensing with "no per-call pricing" — https://policymap.com/features/integrations/data-licensing

**Foot traffic and mobility**
- Placer.ai: "customized subscription packages"; access via "platform, API or data feeds"; no public API docs; third-party estimate "$5,000–$30,000/year" is **unverified**; one public-sector contract listed the API as an extra fee — https://www.placer.ai/lp/pricing ; https://softwarefinder.com/analytics-software/placer-ai ; https://www.growthfactor.ai/resources/blog/placer-ai-pricing
- Unacast: sales-led; Datarade listing "starts at $1 / API call" (**unverified** as Unacast's own rate) — https://www.unacast.com/pricing ; https://datarade.ai/data-providers/unacast/profile
- StreetLight: data "via the web platform, via API, or delivered as a bulk file"; plans by use case, no prices; also sold through HERE Marketplace and ArcGIS Marketplace — https://info.streetlightdata.com/streetlight-data-plans-and-pricing ; https://www.here.com/company/press-releases/en/mobility-analytics-streetlight-data-available-here-marketplace
- Advan: no public pricing or API documentation surfaced — gap.

**Traffic counts (NCDOT)**
- For 2025 "this is the first time the AADT and Traffic Segment products are provided as a downloadable ESRI ArcGIS Geodatabase"; station layer has "over 44,000 AADT stations that provide traffic data history from 2002 to the current year"; hosted ArcGIS feature services exist — https://connect.ncdot.gov/resources/State-Mapping/pages/traffic-volume-maps.aspx ; https://services.arcgis.com/NuWFvHYDMVmmxMeM/ArcGIS/rest/services/NCDOT_AADT_Traffic_Segmentation/FeatureServer/0

**Points of interest**
- Overture Places: "CDLA Permissive 2.0 and Apache 2.0", "contains no OpenStreetMap data", monthly cadence; 2026-12-16 release has 99,022,406 places (+9.66%, driven by Foursquare after a quality-scorecard change) and 2,545,042,161 buildings — https://docs.overturemaps.org/guides/places/ ; https://docs.overturemaps.org/blog/2026/12/16/release-notes/
- Overture Buildings, Base, Admins/Divisions are ODbL (share-alike) because they conflate OSM — https://overturemaps.org/about/faq/ ; https://overturemaps.org/overture-january-2024-release-notes/
- Foursquare OS Places: free under Apache 2.0, "100M+ points of interest across 200+ countries", distributed via S3, Snowflake, Hugging Face — https://docs.foursquare.com/data-products/docs/fsq-places-open-source ; https://foursquare.com/resources/blog/products/foursquare-open-source-places-a-new-foundational-dataset-for-the-geospatial-community/
- Foursquare paid Places API: pay-as-you-go, "test select Pro API endpoints at no charge for up to 10,000 calls"; a competitor blog cites $15 per 1,000 Pro calls after June 2026 — **unverified** — https://foursquare.com/products/places-api/ ; https://openplacesapi.com/blog/fsq-os-places-free-place-search
- Google Places: Place Details Essentials $5.00 per 1,000 after 10,000 free; Pro Place Details $17.00, Nearby Search $32.00 per 1,000; Text Search Pro appears as $10.00 on one page and $32.00 on another (conflict) — https://developers.google.com/maps/billing-and-pricing/pricing
- SafeGraph: not researched directly in this pass (its Places product was sold to a partner ecosystem; confirm current status) — gap.

### 4. Environmental and physical constraints

**Takeaway.** Every layer in this family is free, public-domain, and served through ArcGIS REST or simple HTTP services; the engineering cost is normalisation and hosting, not licensing. First Street is the only paid source (climate-adjusted risk) and is sales-led.

- FEMA NFHL: public MapServer at hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer (layers: NFHL Availability, FIRM Panels, LOMRs, LOMAs, Flood Hazard Zones); separate Preliminary/Pending/Draft services and a WMS; detailed layers only draw past ~1:50,000; preliminary data "should not be used to rate flood insurance policies" — https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/legend ; https://hazards.fema.gov/femaportal/resources/flood_map_svc.htm
- USFWS National Wetlands Inventory: REST at fwspublicservices.wim.usgs.gov/wetlandsmapservice/rest, WMS alongside; "refreshed twice a year"; state/HUC8 downloads as FGDB or shapefile; larger-than-state downloads require emailing the Wetlands Team; latest release DOI 10.7944/usfws.nwi.202605 — https://www.fws.gov/wetlands/data/web-map-services.html ; https://www.fws.gov/program/national-wetlands-inventory/data-download
- EPA Envirofacts: REST at .../enviro/efservice/{table}; REST API viewer; ECHO facility search REST services by program (CAA, RCRA, NPDES) plus Detailed Facility Report services; FRS REST API — https://epa.gov/enviro/web-services ; https://echo.epa.gov/tools/web-services ; https://www.epa.gov/frs/how-search-frs-data (note: detailed ECHO service PDF is 2015-era; verify base URL)
- USDA SSURGO via Soil Data Access: SQL over HTTP POST at sdmdataaccess.sc.egov.usda.gov/tabular/post.rest; covers SSURGO and STATSGO2; R `soilDB` and Python `soildb` clients — https://sdmdataaccess.nrcs.usda.gov/WebServiceHelp.aspx ; https://pypi.org/project/soildb
- USGS 3DEP: "All 3DEP products are available, free of charge and without use restrictions"; TNMAccess API for all National Map products; 3DEP index MapServer refreshed weekly; lidar point clouds on AWS requester-pays — https://www.usgs.gov/3d-elevation-program/about-3dep-products-services ; https://usgs.gov/faqs/there-api-accessing-national-map-data ; https://index.nationalmap.gov/arcgis/rest/services/3DEPElevationIndex/MapServer
- Hydrography: NHD "was retired on October 1, 2023"; 3DHP feature service at 3dhp.nationalmap.gov/arcgis/rest/services/usgs_3dhp_all/FeatureServer, returns legacy NHD where 3DHP is not yet available; annual GeoPackage downloads with DOIs — https://www.usgs.gov/3d-hydrography-program/access-3dhp-data-products
- First Street: sold through "Enterprise Suite" with a data-licensing help page; no public price; parcel-level scores with 30-year outlooks; a third-party profile claims MSCI acquired First Street on 2026-08-03 — **unverified** — https://help.firststreet.org/hc/en-us/articles/9785701225623-Licensing-First-Street-Data ; https://github.com/FirstStreet/api ; https://providers.apievangelist.com/providers/first-street/

### 5. Imagery and basemaps

**Takeaway.** Basemap tiles are cheap and well priced (Esri, Google, Mapbox, or self-hosted Protomaps/OpenFreeMap on MapLibre). Every commercial basemap licence prohibits systematic tile harvesting and offline redistribution. High-resolution aerials (Nearmap, Vexcel, EagleView) are the expensive layer and their licences restrict caching and derived products; NAIP is public domain at ~1 m / 60 cm and good enough for most site screening.

- Esri basemaps: summary of terms prohibits "Systematically harvest basemap tiles through any method other than using Esri Content Packages" and "Redistribute basemap tiles"; vector basemaps "cannot be transferred to or used with non-Esri technology"; World Imagery "(for Export)" layer exists for offline use — https://www.esri.com/content/dam/arcgisonline/docs/tou_summary.pdf ; https://doc.arcgis.com/en/data-appliance/2025/vector-basemaps/terms-use.htm ; https://community.esri.com/t5/arcgis-image-server-questions/arcgis-online-basemap-imagery-licensing/m-p/257788
- Esri pricing: see §3 (tiles 2M free then $0.15/1,000) — https://location.arcgis.com/pricing/
- Google Maps Platform: Dynamic Maps 10,000 free then $7.00 per 1,000 falling to $0.53 at 5M+; fixed plans $100/month (50,000 calls), $275/month (100,000), $1,200/month (250,000); caching rules: place_id may be cached; lat/lng from some APIs "up to 30 consecutive calendar days"; Address Validation content 30 days — https://developers.google.com/maps/billing-and-pricing/pricing ; https://cloud.google.com/maps-platform/terms/maps-service-terms
- Mapbox: 50,000 web map loads/month free then $5.00 per 1,000, stepping to $2.50 per 1,000 at 1M–5M; a load is a GL JS Map initialisation with a 12-hour session cap; terms: "proxying and/or intermediate caching of MapBox Maps is prohibited", offline maps may not be "preloaded, bundled or otherwise redistributed"; CDN TTL 5 min, device TTL 12 h — https://www.mapbox.com/pricing/ ; https://docs.mapbox.com/mapbox-gl-js/guides/pricing/ ; https://docs.mapbox.com/help/dive-deeper/api-caching/ ; https://docs.mapbox.com/ios/legacy/maps/guides/offline/
- MapLibre + open tiles: Protomaps "All code is BSD-3, map design is CC0, and tilesets are ODbL, attribute OSM"; OpenFreeMap adds attribution automatically in MapLibre; OpenFreeMap does not promise automatic updates for self-hosters — https://protomaps.com/about ; https://openfreemap.org ; https://github.com/hyperknot/openfreemap
- OSM ODbL: single geocoding results are treated as Produced Works (attribution only), but a publicly used enriched/derivative database triggers share-alike (ODbL §4.2); OSMF-endorsed geocoding guideline 2017-08-24 — https://osmfoundation.org/wiki/Licence/Community_Guidelines/Geocoding_-_Guideline ; https://osmfoundation.org/wiki/Licence_and_Legal_FAQ
- NAIP: "Public Domain with Attribution" on AWS Registry (requester-pays bucket, free within us-east-1); USDA calls it public domain; ~1 m, some 60 cm — https://registry.opendata.aws/naip/ ; https://docs.opendata.aws/naip/readme.html
- Nearmap: Products Agreement restricts "pre-fetching, caching, indexing, or storing any Content"; downloads/API exports count against a "Periodic Allowance"; AI Parcel API data may be cached only "for Permitted Purposes during the Term"; Feb 2026 MSA puts pricing in order forms; no public prices — https://www.nearmap.com/us/en/legal/licenses ; https://nearmap.com/us/en/legal/product-specific-terms ; https://a-us.storyblok.com/f/1018982/x/232ed0fe76/nearmap-msa-feb-2026.pdf
- EagleView: Imagery API over "more than 3.5 billion oblique and orthogonal aerial images"; Nov 2025 free 30-day trial for a 2 sq mi area; Sept 2026 self-serve trials for property data; "96% of the US" coverage claim — https://www.eagleview.com/eagleview/eagleview-launches-an-early-access-free-imagery-api-trial-to-power-the-next-generation-of-geospatial-applications/ ; https://www.eagleview.com/news-announcements/eagleview-expands-its-geospatial-intelligence-platform-to-more-developers-with-free-self-serve-trials-starting-with-property-data/
- Vexcel: APIs and SDK (MapControl) for embedding in web/mobile/GIS/CAMA/CAD; 15 cm to 7.5 cm orthos in 40+ countries; no public pricing — https://vexceldata.com/au/platform/ ; https://www.prnewswire.com/news-releases/vexcel-introduces-mapcontrol-sdk-to-help-developers-integrate-the-worlds-largest-aerial-imagery-program-into-applications-301476103.html
- Planet (satellite): SkySat Archive $6/km² (older than 30 days), Flexible Tasking $12/km², Assured Tasking $40/km²; PlanetScope plan "$9,650" annual with Insights Platform Basic; PlanetScope pricing "in flux"; egress 200 PUs/GB — https://support.planet.com/hc/en-us/articles/38144064507293-Overview-of-Pricing-and-Packaging-in-Planet-Insights-Platform ; https://planet.com/pricing ; https://docs.planet.com/platform/processing-units/
- Maxar (now Vantor): no pricing surfaced — gap.

### 6. Utilities and infrastructure availability

**Takeaway.** There is no national dataset of water/sewer/power capacity. HIFLD gives transmission lines and substations (open); water/sewer service areas are utility-by-utility; 811 is a locate service, not a capacity or GIS source. Practitioners establish capacity by requesting a will-serve / service availability letter from the utility, which is conditional and not a reservation. Land Logic should model this as a workflow (request, track, store letters) rather than a data layer.

- HIFLD electric: ~57,000 substations and 573,000 transmission miles; "the most downloaded dataset on HIFLD Open data platform amongst more than 400 datasets" (DOE/ORNL poster, Jan 2023); transmission layer covers 69 kV–765 kV; some HIFLD layers are split into Open and Secure — https://www.energy.gov/sites/default/files/2023-01/poster-%20Creating%20Foundation%20Electric%20Energy%20Infrastructure%20Data%20from%20Open-Sources.pdf ; https://catalog.data.gov/dataset/electric-substations-c633a ; https://catalog.data.gov/dataset/electric-power-transmission-lines
- EIA FAQ states EIA and HIFLD "do not publish the location of electric substations" (conflicts with the open catalog entries; possibly refers to the Secure tier) — https://www.eia.gov/Tools/FAQs/faq.php?id=567&t=1
- 811 one-call: mapping quality is a recognised problem ("inaccurate or missing maps used by locators"); some cities publish 811 ticket layers (Memphis, Carmel IN) but underlying data is generally not downloadable — https://democrats-transportation.house.gov/download/emanuel-paris-testimony-attachment&download=1 ; https://www.4manalytics.com/blog/why-doesnt-811-locate-all-utilities
- Will-serve practice: Austin Water's Service Availability Letter "determines the water and/or wastewater service provider for a specified tract of land" with capacity handled under a separate Service Extension Request; Mesa AZ: "a Will Serve letter does not serve as a reservation of capacity", 3–4 week turnaround; Western Municipal Water District requires fire-flow modelling and may require developer-funded off-site upgrades; capacity charges due by certificate of occupancy — https://austintexas.gov/ser ; https://mesaaz.gov/business/commercial-utility-service/utility-will-serve-requests ; https://santaclarita.gov/planning/wp-content/uploads/sites/10/2025/04/Appendix-I_Utility-Will-Service-Letters.pdf

**Gaps.** No source found for HIFLD water/wastewater service areas or for fibre availability (FCC National Broadband Map was not researched in this pass). Charlotte Water's specific capacity-letter process not retrieved.

### 7. Market comps, listings and permits

**Takeaway.** Listing portals are closed: LoopNet's only first-party product is the LoopLink widget; Crexi's API is inbound-only; Land.com/LandWatch have no sanctioned feed. CoStar's licence terms forbid exposing its data to third-party environments "including ... open artificial intelligence tools", a direct conflict with an AI-centric SaaS. Permits are the open door: Shovels publishes prices and an enterprise data licence with warehouse shares.

- CoStar Terms of Use bar scraping/robots/data-mining; licence terms require information not be exposed "to any environment a third party can reach, including without limitation open artificial intelligence tools"; CoStar litigation history against automated access (CREXi, Xceligent) — https://www.costar.com/about/termsofuse ; https://www.costar.com/sites/costar.com.na/files/2026-07/CoStar%20-%20License%20Agreement%20Terms%20and%20Conditions%20%282-6-2025%29.pdf ; https://supergood.ai/api-report-card/costar (vendor report)
- LoopNet: "no public API, developer portal, or webhooks"; LoopLink is "a paid embeddable widget that displays a broker's own listings" — https://supergood.ai/api-report-card/loopnet (vendor report; **treat as secondary**)
- Crexi: Listing API is "a 1-way data sync" to push listings onto Crexi after legal review and a Listing API agreement; Intelligence tiers list "153m+ property records and 46m+ sales comps"; "Crexi Fuse" site integration at top tier; partner "Exchange API" docs are password-protected — https://learn.crexi.com/listing-api-overview-crexi-help-center ; https://www.crexi.com/intelligence/product-overview ; https://lessie.ai/data-api/crexi-api
- Land.com / LandWatch: only unofficial scrapers found; LandWatch described as part of the Land.com network owned by CoStar Group (third-party pages) — https://apify.com/solidcode/landwatch-com-scraper.md ; https://brightdata.com/products/datasets/land-com
- MLS: RESO "does not provide MLS real estate data"; credentials come from each MLS after accepting its licence; Cotality Trestle aggregates "nearly 100 multiple listing organizations" behind one RESO API; SimplyRETS charges "$99 connection fee per RETS or RESO Web API connection" — https://www.reso.org/reso-web-api/ ; https://www.cotality.com/products/real-estate-data-marketplace ; https://simplyrets.com/
- Shovels: Free $0 (500 credits/mo, 1 seat, 1 year history), Basic $599/mo (25,000 credits), Pro $999/mo (50,000 credits, 2 seats), Enterprise custom with "Enterprise Data License (EDL)" as parquet or Snowflake/Databricks/BigQuery shares; 1 credit = 1 record; "130M+ permits, 2.3M+ contractor profiles"; Decisions API 1 credit/query in beta — https://www.shovels.ai/pricing ; https://docs.shovels.ai/docs/knowledge-base/getting-started/pricing-structure ; https://aws.amazon.com/marketplace/pp/prodview-acu5gjcotmk4c
- Dodge Construction Network: custom pricing by "scope of data access, geographic coverage, number of users"; Construction Data API under an "API License Addendum" (Aug 2025); AWS Marketplace contract priced by "Product Access (Units)" — https://www.construction.com/what-is-dodge-construction-network-the-dodge-report-explained/ ; https://aws.amazon.com/marketplace/pp/prodview-w56hohlt4f46a ; https://www.zabalist.com/compare/dodge-construction-network (competitor page)
- ConstructConnect: Project Intelligence API (XML/JSON/CSV, key auth, developer portal); pricing "fixed and includes access to the full project and contact data in your selected market(s)"; no API price published — https://www.constructconnect.com/products/project-intelligence/construction-data-api ; https://constructconnect.com/pricing
- BuildZoom: no data/API/pricing information surfaced — gap.

### 8. Partner / OEM licences for embedding in a SaaS

**Takeaway.** Esri distinguishes "co-sell (extend)" from "sublicense (embed)"; embedding ArcGIS Online/Enterprise requires a fee-based sublicensing agreement, but using Location Platform services via API key is plain pay-as-you-go with no OEM contract. Parcel vendors handle redistribution by contract (Regrid requires written approval and may charge extra for derivative geometry). No vendor publishes OEM price lists.

- Esri Startup Program: no cost; Member tier US$2,000/year; higher tiers not priced publicly — https://esri.com/partners/join-partner-network
- Esri technical alignment: "Support both Co-sell (Extend) or Sublicense (Embed) Esri ArcGIS technology and deploy using ArcGIS Online or ArcGIS Enterprise" with a user type per person; alternatively use "ArcGIS location services via ArcGIS Location Platform (PaaS) pay-as-you-go via API Key or User Authentication (OAuth2.0)" — https://community.esri.com/t5/esri-startup-program-blog/esri-startup-program-orientation-technical/ba-p/883033
- Startup graduation guide (March 2026): sublicensing is needed when a partner embeds or OEMs ArcGIS Online or Enterprise and is authorised "through a fee-based sales agreement"; partners should "understand OEM/sublicensing requirements and negotiated fees" — https://www.esri.com/content/dam/esrisites/en-us/media/misc/private/startup-graduation-epn-program-requirement-guide.pdf
- EPN benefits matrix: approved partners get "the exclusive ability to OEM ArcGIS capabilities for their products" (no price) — https://www.esri.com/content/dam/esrisites/en-us/media/misc/private/esri-partner-network-benefits-matrix.pdf
- Regrid: derivative geometry outside web/mobile apps and offline caching need written approval, "additional fees may be applicable" — https://regrid.com/terms/api
- LightBox: "flexible licensing and pricing options ... from start-up to enterprise"; nationwide SmartParcels "licensed by many federal and state agencies" — https://www.lightboxre.com/product/smartparcels/
- Shovels EDL (warehouse shares) is the clearest example of a redistribution-friendly data licence in this set — https://www.shovels.ai/pricing
- Mapbox/Google/Esri all forbid tile redistribution; embedding via their SDKs with their billing is the sanctioned path (see §5).

## Numbers and prices

| Item | Value | As-of date | URL |
|---|---|---|---|
| Regrid self-serve API base allowance | 2,000 parcel records + 200,000 tiles per month | plan changelog v2025.9.23 | https://support.regrid.com/reference/plan-options |
| Regrid overage | $0.10/record Standard, $0.15/record Premium, $0.001/tile | v2025.9.23 | https://support.regrid.com/reference/plan-options |
| Regrid coverage | 50 states + DC, 160M+ parcel records | page undated (2025–26) | https://support.regrid.com/docs/mcp-server |
| Regrid building footprints | 197.3 million | April 2025 | https://regrid.com/blog/april-2025-parcel-data-update |
| ATTOM coverage | 160M+ properties, 99% of population; parcel boundaries 155M+ / 3,000+ counties | undated | https://www.attomdata.com/data/boundaries-data/ |
| LightBox parcel coverage | >97% of US counties; 3,000+ counties | FAQ April 2023 | https://lightbox.document360.io/valuation/docs/faq-parcel-data-coverage-and-nuances |
| Cotality Parcel Essentials | 157M+ parcel boundaries, 150+ attributes | undated | https://www.cotality.com/products/parcelpoint |
| ReportAll packages | "start as low as $1,875" | undated | https://reportallusa.com/parcel-data-api |
| NC OneMap parcels refresh | weekly, free | undated | https://it.nc.gov/documents/files/nc-parcels-brief/open |
| Mecklenburg CAMA parcels | updated daily; MIT licence | undated | https://maps.mecknc.gov/opendata/metadata/Tax_Parcels_with_CAMA_Data.html |
| Zoneomics entry plan | $134/month (10,000 tiling, 100 point calls) | undated | https://www.zoneomics.com/pricing/zoning-data-apis |
| Zoneomics Builder plan | $284/month (25,000 tiling, 250 point calls) | undated | https://www.zoneomics.com/pricing/zoning-data-apis |
| Zoneomics overage | $1.00/1,000 tiles; $1.50/point call; $0.40/Zone Permits credit; $0.12/unlocked property | undated | https://www.zoneomics.com/pricing/zoning-data-apis |
| Census Data API limit | 50 variables/query; 500 queries/IP/day without key | undated | https://www.census.gov/data/developers/guidance/api-user-guide.Query_Limits.html |
| LODES latest | 2024 data released; 2002–2024 coverage | 2026-11-05 | https://www.census.gov/programs-surveys/ces/news-and-updates/updates/11052026.html |
| Esri Updated Demographics | June 2026 release, 2026/2031 vintage, 2,000+ variables; Tapestry 60 segments | June 2026 | https://doc.esri.com/en/arcgis-data/latest/esri-demographics/united-states.html |
| Esri GeoEnrichment | $1 per 1,000 attributes; 0 free | undated (current page) | https://developers.arcgis.com/rest/geoenrichment/ |
| Esri basemap tiles | 2M free/month then $0.15 per 1,000 | current page | https://location.arcgis.com/pricing/ |
| Esri geocoding | 20,000 non-stored free then $0.50/1,000; stored $4/1,000 | current page | https://location.arcgis.com/pricing/ |
| Esri technical support | $2,500/year | current page | https://location.arcgis.com/pricing/ |
| Esri Partner Network fees | Startup no cost; Member US$2,000/yr | undated | https://esri.com/partners/join-partner-network |
| Google Dynamic Maps | 10,000 free; $7.00/1,000 then down to $0.53/1,000 at 5M+ | undated (current page) | https://developers.google.com/maps/billing-and-pricing/pricing |
| Google Place Details Essentials | $5.00/1,000 after 10,000 free; Pro $17.00; Nearby Search Pro $32.00 | undated | https://developers.google.com/maps/billing-and-pricing/pricing |
| Google fixed plans | $100/mo (50k), $275/mo (100k), $1,200/mo (250k) | undated | https://developers.google.com/maps/billing-and-pricing/pricing |
| Mapbox web map loads | 50,000 free/month; $5.00/1,000; $2.50/1,000 at 1M–5M | 2026 pages | https://www.mapbox.com/pricing/ |
| Overture Places | 99,022,406 places; monthly cadence; CDLA-Permissive 2.0 | 2026-12-16 | https://docs.overturemaps.org/blog/2026/12/16/release-notes/ |
| Overture Buildings | 2,545,042,161 buildings; ODbL | 2026-12-16 | https://docs.overturemaps.org/blog/2026/12/16/release-notes/ |
| Foursquare OS Places | 100M+ POIs, 200+ countries, Apache 2.0 | undated | https://docs.foursquare.com/data-products/docs/fsq-places-open-source |
| Foursquare Pro API trial | up to 10,000 calls free | undated | https://foursquare.com/products/places-api/ |
| NCDOT AADT stations | 44,000+ stations, history 2002–present; 2025 release as geodatabase | 2025 publication | https://services.arcgis.com/NuWFvHYDMVmmxMeM/ArcGIS/rest/services/NCDOT_AADT_Traffic_Segmentation/FeatureServer/0 |
| NWI refresh | twice a year; latest DOI 10.7944/usfws.nwi.202605 | May 2026 | https://www.fws.gov/wetlands/data/web-map-services.html |
| USGS 3DEP | free, no use restrictions; index refreshed weekly | undated | https://www.usgs.gov/3d-elevation-program/about-3dep-products-services |
| NHD retirement | 2023-10-01; replaced by 3DHP | 2023 | https://www.usgs.gov/3d-hydrography-program/access-3dhp-data-products |
| HIFLD electric | ~57,000 substations; 573,000 transmission miles | Jan 2023 poster | https://www.energy.gov/sites/default/files/2023-01/poster-%20Creating%20Foundation%20Electric%20Energy%20Infrastructure%20Data%20from%20Open-Sources.pdf |
| Planet SkySat | $6/km² archive; $12/km² flexible tasking; $40/km² assured tasking | 2026 support article | https://support.planet.com/hc/en-us/articles/38144064507293-Overview-of-Pricing-and-Packaging-in-Planet-Insights-Platform |
| Planet PlanetScope plan | $9,650 annual (Insights Platform Basic included) | current pricing page | https://planet.com/pricing |
| EagleView catalog | 3.5 billion+ images; trial 2 sq mi / 30 days | 2025-11-19 | https://www.eagleview.com/eagleview/eagleview-launches-an-early-access-free-imagery-api-trial-to-power-the-next-generation-of-geospatial-applications/ |
| Shovels plans | Free $0 (500 credits); Basic $599/mo (25,000); Pro $999/mo (50,000, 2 seats) | current pricing page | https://www.shovels.ai/pricing |
| Shovels dataset | 130M+ permits; 2.3M+ contractor profiles | AWS listing | https://aws.amazon.com/marketplace/pp/prodview-acu5gjcotmk4c |
| Crexi Intelligence | 153M+ property records; 46M+ sales comps | undated | https://www.crexi.com/intelligence/product-overview |
| SimplyRETS MLS connection | $99 one-time per RETS/RESO connection | undated | https://simplyrets.com/ |
| Google caching | place_id cacheable; some lat/lng and Address Validation content 30 consecutive days | 2026 terms | https://cloud.google.com/maps-platform/terms/maps-service-terms |
| Placer.ai (third-party estimate, unverified) | $5,000–$30,000/year | 2026 listing | https://softwarefinder.com/analytics-software/placer-ai |

## Implications for Land Logic

1. **Build a two-tier data architecture from day one.** Tier A: free federal/state layers (FEMA NFHL, NWI, SSURGO, 3DEP, 3DHP, EPA, Census/LODES, HIFLD, NAIP, NC OneMap/Mecklenburg parcels, NCDOT AADT) — ingest on a schedule, host in Land Logic's own PostGIS/tile stack, no per-tenant licence accounting. Tier B: commercial layers (Regrid/ATTOM/LightBox parcels, Zoneomics zoning, Esri demographics, Shovels permits, imagery) — call through a metering proxy that records per-tenant consumption so the "tiered functionality" pricing (permit intelligence, test-fit) can be backed by actual COGS.
2. **Start parcels with Regrid self-serve, keep ReportAll/ATTOM/LightBox as upgrade paths.** Regrid is the only national vendor with public prices ($0.10–$0.15/record) and an MCP server, which matches the AI-centric requirement. But its API terms forbid offline caching and derivative geometry outside web/mobile apps without written approval — so Land Logic must negotiate a written redistribution/caching addendum before storing parcel geometries in tenant projects or exporting them to client systems (the segment-2 "export to existing infrastructure" promise depends on this). Budget for an enterprise annual licence once volume passes ~10,000 records/month.
3. **Prototype in North Carolina on free parcels.** NC OneMap (weekly) and Mecklenburg (daily, MIT licence) let the team build and demo the whole pipeline — including owner lookups and portfolio packaging for the Food Lion/bank/storage prospect — without a vendor contract. Vendor parcels become necessary only when expanding beyond states with open cadastral data.
4. **Treat zoning normalisation as a product capability, not a purchase.** Zoneomics (direct or via Regrid Premium) gives a normalised type/subtype but coverage varies 33–99% by county and Premium adds setbacks/parking/FAR only where digitised. Plan an LLM-assisted "ordinance reader" that fills gaps from municipal code text, and expose confidence per parcel. This is also a defensible tiered feature.
5. **Use Esri Location Platform pay-as-you-go, not an ArcGIS Online OEM, for the first version.** The team's Esri background is an asset, but embedding ArcGIS Online/Enterprise triggers a fee-based sublicensing agreement with per-user user types that conflicts with selling seats on Land Logic's own terms. Location Platform (API key, $1/1,000 GeoEnrichment attributes, 2M free tiles) avoids that. Join the Esri Startup Program (no cost) to keep the OEM door open for segment-3 PaaS deployments.
6. **Render maps with MapLibre and swap tile providers per tenant/tier.** Esri, Google and Mapbox tiles all forbid harvesting/redistribution; MapLibre lets Land Logic default to self-hosted Protomaps/Overture/OSM tiles (ODbL attribution) for cost control and use Esri/Google imagery or Nearmap only where a tier pays for it. Keep any OSM-derived enrichment internal so share-alike is not triggered.
7. **POIs: default to Overture Places + Foursquare OS Places (both permissive), reserve Google Places for live verification.** This avoids Google's per-1,000 charges and caching limits for the bulk competitor/anchor-tenant analysis that grocery, bank and storage clients want.
8. **Do not build on listing-portal data.** CoStar/LoopNet/Crexi/Land.com offer no read API, and CoStar's licence forbids exposure to AI tools. Design the comps module around (a) client-uploaded comps and CoStar exports the client is licensed for (kept out of model training), (b) MLS/RESO via Trestle or SimplyRETS for the brokerage segment, (c) Shovels permits as the activity signal. Make the data-provenance of every comp visible in the UI.
9. **Permit intelligence tier: Shovels Basic/Pro covers an MVP; EDL for scale.** At $599–$999/month with 25,000–50,000 records, a per-seat permit-intelligence add-on can be priced with known COGS; the Enterprise Data License (warehouse shares) is the path for segment-3 dedicated deployments.
10. **Utilities capacity is a workflow, not a layer.** Model "service availability / will-serve letter" as a tracked task in the project-management system (request date, utility, scope, conditions, expiry), overlay HIFLD transmission/substations for power proximity, and ingest municipal water/sewer service-area layers where they exist. Pitch this explicitly to engineers as structured-document capture plus LLM extraction of letter conditions.
11. **Imagery: NAIP + county orthos by default; Nearmap/EagleView/Vexcel as a paid tier; Planet only for monitoring.** Nearmap's no-caching clause means imagery-derived outputs (e.g., AI building/parking detection) must be produced through its own APIs or re-requested; write the test-fit automation to use parcel geometry + 3DEP + NAIP first.
12. **Contract hygiene for the security-review segment.** Keep a licence register per layer (attribution text, caching allowed, derivative allowed, AI-training allowed, export allowed). Regrid and CoStar already restrict AI use; expect Esri and imagery vendors to follow. This register becomes an input to the SOC 2 / app-security questionnaire that segment 3 will demand.

## Open questions

- What exactly does Regrid charge for a written derivative-geometry / offline-caching / export addendum, and does its "competing product" clause apply to a land-development platform?
- ATTOM, LightBox and Cotality production pricing and their per-county freshness tables — all sales-led; need quotes with a multi-tenant SaaS use case stated.
- Does any zoning vendor cover the Charlotte region's smaller municipalities (Union, Cabarrus, Gaston, Iredell counties) at the setback/FAR level, and at what fill rate?
- Esri OEM/sublicensing fee structure for a segment-3 dedicated deployment (behind partner login).
- Placer.ai / Advan / Unacast / StreetLight actual pricing for an embedded, multi-tenant use; whether location-level licences can be pooled across tenants.
- Current SafeGraph status and licensing (not researched).
- First Street ownership (MSCI acquisition claim is unverified) and API pricing.
- Water/sewer service-area GIS availability in NC (Charlotte Water, county utilities) and whether any statewide layer exists; FCC National Broadband Map API for fibre.
- Whether Land.com/LandWatch listings appear in any MLS RESO feed, and whether CoStar offers a data licence for land listings.
- BuildZoom and Maxar/Vantor access models (no information surfaced).
- Google Text Search Pro price conflict ($10 vs $32 per 1,000) and the current Places caching policy text.

## Sources

1. https://support.regrid.com/reference/plan-options
2. https://support.regrid.com/changelog/self-serve-api-plans
3. https://regrid.com/api
4. https://support.regrid.com/docs/mcp-server
5. https://support.regrid.com/docs/general-faqs
6. https://regrid.com/blog/april-2025-parcel-data-update
7. https://app.regrid.com/store/us/al/coffee
8. https://regrid.com/terms/data-eula
9. https://app.regrid.com/store/license
10. https://regrid.com/terms/api
11. https://regrid.com/blog/apipackages
12. https://regrid.com/blog/2023-parcel-data-price-change
13. https://support.regrid.com/parcel-data/zoning-schema
14. https://support.regrid.com/docs/land-use-zoning
15. https://app.regrid.com/store/us/va/henry
16. https://app.regrid.com/store/us/wy/teton
17. https://www.attomdata.com/about-us/attom-difference/
18. https://www.attomdata.com/data/boundaries-data/
19. https://cloud-help.attomdata.com/article/478-boundary
20. https://api.developer.attomdata.com/legal
21. https://apis.io/plans/attomdata/attomdata-plans-pricing/
22. https://estated.com/
23. https://lightbox.document360.io/valuation/docs/faq-parcel-data-coverage-and-nuances
24. https://www.lightboxre.com/product/smartparcels/
25. https://developer.lightboxre.com/apis/parcels
26. https://developer.lightboxre.com/production-access
27. https://developer.lightboxre.com/
28. https://developer.lightboxre.com/apis/fema-national-flood-hazard-layer
29. https://lightboxre.com/zoning-data/
30. https://www.cotality.com/products/parcelpoint
31. https://develop.cotality.com/getting-started/overview
32. https://aws.amazon.com/marketplace/pp/prodview-a63n6j67p5c54
33. https://apis.io/plans/corelogic/corelogic-plans-pricing/
34. https://www.cotality.com/products/zoning-data
35. https://www.cotality.com/products/real-estate-data-marketplace
36. https://reportallusa.com/parcel-data-api
37. https://reportallusa.com/products/feature-service
38. https://reportallusa.com/products/api
39. https://reportallusa.com/industries/technology
40. https://www.esri.com/en-us/arcgis-marketplace/listing/products/b6ca2845ea3a487c87916d5694ce670b
41. https://it.nc.gov/documents/files/nc-parcels-brief/open
42. https://services.nconemap.gov/secure/rest/services/NC1Map_Parcels/MapServer/0/iteminfo?f=pjson
43. https://maps.mecknc.gov/opendata/metadata/Tax_Parcels_with_CAMA_Data.html
44. https://github.com/mecklenburg-gis/mecklenburg-gis-opendata
45. https://gis.charlottenc.gov/arcgis/rest/services/CountyData/Parcels/MapServer/info/iteminfo
46. https://www.zoneomics.com/pricing/zoning-data-apis
47. https://www.zoneomics.com/pricing/api
48. https://www.zoneomics.com/api-documentation/request
49. https://developer.gridics.com/plans
50. https://gocodebook.com/compare/gridics
51. https://prnewswire.com/news-releases/florida-cities-turn-to-gridics-to-digitize-parcel-level-zoning--housing-data-301245209.html
52. https://aws.amazon.com/marketplace/pp/prodview-nkk4f3esq5f26
53. https://urbanfootprint.com/blog/urban-planning/unlock-the-powers-of-unified-parcel-data/
54. https://www.rismedia.com/2026/11/16/land-use-labs-launches-interactive-platform-on-demand-zoning-lookups/
55. https://www.census.gov/data/developers/guidance/api-user-guide.Query_Limits.html
56. https://www.census.gov/data/developers/guidance/api-user-guide.API_Key.html
57. https://lehd.ces.census.gov/data/lodes/LODES8/LODESTechDoc8.4.pdf
58. https://www.census.gov/programs-surveys/ces/news-and-updates/updates/11052026.html
59. https://doc.esri.com/en/arcgis-data/latest/esri-demographics/united-states.html
60. https://www.esri.com/arcgis-blog/products/bus-analyst/announcements/whats-new-in-arcgis-business-analyst-web-app-june-2026
61. https://location.arcgis.com/pricing/
62. https://developers.arcgis.com/rest/geoenrichment/
63. https://location.arcgis.com/help/deployment-considerations/
64. https://doc.arcgis.com/en/insights/latest/administer/credits.htm
65. https://claritas.com/data/
66. https://claritas.com/wp-content/uploads/2024/07/Information-Services-Agreement-Licensor-Data-Specific-Terms-7.23.24.pdf
67. https://www.prweb.com/releases/siteseer_technologies_partner_of_synergos_technologies_to_provide_mri_data_insights/prweb16194325.htm
68. https://cherre.com/vendors/synergos-technologies/
69. https://policymap.com/features/integrations/data-licensing
70. https://www.placer.ai/lp/pricing
71. https://softwarefinder.com/analytics-software/placer-ai
72. https://www.growthfactor.ai/resources/blog/placer-ai-pricing
73. https://www.unacast.com/pricing
74. https://datarade.ai/data-providers/unacast/profile
75. https://info.streetlightdata.com/streetlight-data-plans-and-pricing
76. https://www.here.com/company/press-releases/en/mobility-analytics-streetlight-data-available-here-marketplace
77. https://connect.ncdot.gov/resources/State-Mapping/pages/traffic-volume-maps.aspx
78. https://services.arcgis.com/NuWFvHYDMVmmxMeM/ArcGIS/rest/services/NCDOT_AADT_Traffic_Segmentation/FeatureServer/0
79. https://docs.overturemaps.org/guides/places/
80. https://docs.overturemaps.org/blog/2026/12/16/release-notes/
81. https://overturemaps.org/about/faq/
82. https://overturemaps.org/overture-january-2024-release-notes/
83. https://docs.foursquare.com/data-products/docs/fsq-places-open-source
84. https://foursquare.com/resources/blog/products/foursquare-open-source-places-a-new-foundational-dataset-for-the-geospatial-community/
85. https://foursquare.com/products/places-api/
86. https://openplacesapi.com/blog/fsq-os-places-free-place-search
87. https://developers.google.com/maps/billing-and-pricing/pricing
88. https://cloud.google.com/maps-platform/terms/maps-service-terms
89. https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/legend
90. https://hazards.fema.gov/femaportal/resources/flood_map_svc.htm
91. https://www.fws.gov/wetlands/data/web-map-services.html
92. https://www.fws.gov/program/national-wetlands-inventory/data-download
93. https://epa.gov/enviro/web-services
94. https://echo.epa.gov/tools/web-services
95. https://www.epa.gov/frs/how-search-frs-data
96. https://sdmdataaccess.nrcs.usda.gov/WebServiceHelp.aspx
97. https://pypi.org/project/soildb
98. https://www.usgs.gov/3d-elevation-program/about-3dep-products-services
99. https://usgs.gov/faqs/there-api-accessing-national-map-data
100. https://index.nationalmap.gov/arcgis/rest/services/3DEPElevationIndex/MapServer
101. https://www.usgs.gov/3d-hydrography-program/access-3dhp-data-products
102. https://help.firststreet.org/hc/en-us/articles/9785701225623-Licensing-First-Street-Data
103. https://github.com/FirstStreet/api
104. https://providers.apievangelist.com/providers/first-street/
105. https://www.esri.com/content/dam/arcgisonline/docs/tou_summary.pdf
106. https://doc.arcgis.com/en/data-appliance/2025/vector-basemaps/terms-use.htm
107. https://community.esri.com/t5/arcgis-image-server-questions/arcgis-online-basemap-imagery-licensing/m-p/257788
108. https://www.mapbox.com/pricing/
109. https://docs.mapbox.com/mapbox-gl-js/guides/pricing/
110. https://docs.mapbox.com/help/dive-deeper/api-caching/
111. https://docs.mapbox.com/ios/legacy/maps/guides/offline/
112. https://protomaps.com/about
113. https://openfreemap.org
114. https://github.com/hyperknot/openfreemap
115. https://osmfoundation.org/wiki/Licence/Community_Guidelines/Geocoding_-_Guideline
116. https://osmfoundation.org/wiki/Licence_and_Legal_FAQ
117. https://registry.opendata.aws/naip/
118. https://docs.opendata.aws/naip/readme.html
119. https://www.nearmap.com/us/en/legal/licenses
120. https://nearmap.com/us/en/legal/product-specific-terms
121. https://a-us.storyblok.com/f/1018982/x/232ed0fe76/nearmap-msa-feb-2026.pdf
122. https://www.eagleview.com/eagleview/eagleview-launches-an-early-access-free-imagery-api-trial-to-power-the-next-generation-of-geospatial-applications/
123. https://www.eagleview.com/news-announcements/eagleview-expands-its-geospatial-intelligence-platform-to-more-developers-with-free-self-serve-trials-starting-with-property-data/
124. https://vexceldata.com/au/platform/
125. https://www.prnewswire.com/news-releases/vexcel-introduces-mapcontrol-sdk-to-help-developers-integrate-the-worlds-largest-aerial-imagery-program-into-applications-301476103.html
126. https://support.planet.com/hc/en-us/articles/38144064507293-Overview-of-Pricing-and-Packaging-in-Planet-Insights-Platform
127. https://planet.com/pricing
128. https://docs.planet.com/platform/processing-units/
129. https://www.energy.gov/sites/default/files/2023-01/poster-%20Creating%20Foundation%20Electric%20Energy%20Infrastructure%20Data%20from%20Open-Sources.pdf
130. https://catalog.data.gov/dataset/electric-substations-c633a
131. https://catalog.data.gov/dataset/electric-power-transmission-lines
132. https://www.eia.gov/Tools/FAQs/faq.php?id=567&t=1
133. https://democrats-transportation.house.gov/download/emanuel-paris-testimony-attachment&download=1
134. https://www.4manalytics.com/blog/why-doesnt-811-locate-all-utilities
135. https://austintexas.gov/ser
136. https://mesaaz.gov/business/commercial-utility-service/utility-will-serve-requests
137. https://santaclarita.gov/planning/wp-content/uploads/sites/10/2025/04/Appendix-I_Utility-Will-Service-Letters.pdf
138. https://www.costar.com/about/termsofuse
139. https://www.costar.com/sites/costar.com.na/files/2026-07/CoStar%20-%20License%20Agreement%20Terms%20and%20Conditions%20%282-6-2025%29.pdf
140. https://supergood.ai/api-report-card/costar
141. https://supergood.ai/api-report-card/loopnet
142. https://learn.crexi.com/listing-api-overview-crexi-help-center
143. https://www.crexi.com/intelligence/product-overview
144. https://lessie.ai/data-api/crexi-api
145. https://apify.com/solidcode/landwatch-com-scraper.md
146. https://brightdata.com/products/datasets/land-com
147. https://www.reso.org/reso-web-api/
148. https://simplyrets.com/
149. https://www.shovels.ai/pricing
150. https://docs.shovels.ai/docs/knowledge-base/getting-started/pricing-structure
151. https://aws.amazon.com/marketplace/pp/prodview-acu5gjcotmk4c
152. https://www.construction.com/what-is-dodge-construction-network-the-dodge-report-explained/
153. https://aws.amazon.com/marketplace/pp/prodview-w56hohlt4f46a
154. https://www.zabalist.com/compare/dodge-construction-network
155. https://www.constructconnect.com/products/project-intelligence/construction-data-api
156. https://constructconnect.com/pricing
157. https://esri.com/partners/join-partner-network
158. https://community.esri.com/t5/esri-startup-program-blog/esri-startup-program-orientation-technical/ba-p/883033
159. https://www.esri.com/content/dam/esrisites/en-us/media/misc/private/startup-graduation-epn-program-requirement-guide.pdf
160. https://www.esri.com/content/dam/esrisites/en-us/media/misc/private/esri-partner-network-benefits-matrix.pdf

## Verification (adversarial pass)

Pass date: 2026-12-27. Method: independent WebSearch (standard, then extended where thin), restricted to vendor/agency domains where possible. Each verdict below was reached by trying to refute the claim; "confirmed" means a primary source was found that states the figure, not that the figure is stable. Prices are as read on the date above and should be re-checked before contracting.

### Primary verdicts (14 decision-critical claims)

1. **Regrid self-serve API: 2,000 records + 200,000 tiles/month; $0.10 (Standard) / $0.15 (Premium) per extra record; $0.001 per extra tile; billed on records returned; spend cap available.** — **CONFIRMED.** Nuance: the `plan-options` page cited in the notes only says "starting at 2,000 records per month plus per-record pricing"; the specific overage rates live in the v2025.9.23 changelog and the "Getting Started with API" doc, and Regrid points to regrid.com/api/plans as the authoritative price page. Source: https://support.regrid.com/changelog/self-serve-api-plans ; https://support.regrid.com/docs/getting-started-api

2. **Zoneomics: $134/month (10,000 tiling, 100 point calls) and $284/month Builder (25,000 tiling, 250 point calls); overage "$1.00 per 1,000 tiles, $1.50 per point-based call, $0.40 per Zone Permits credit, $0.12 per unlocked property".** — **NEEDS NUANCE.** Tier prices and allowances are confirmed, but the overage figures in the notes are the *Builder* rates; the Starter plan's overage is $1.50 per 1,000 tiles and $1.75 per point call. The notes also omit a third tier, Growth at $549/month (75,000 tiling, 600 point calls, $0.75/1,000 tiles, $1.20/point), and it is the Growth tier — not Starter/Builder — that includes the Premium schema (conditional controls, parking, STR) the notes describe. Zoneomics' own pages conflict (product page advertises "100,000 free API calls"; FAQ says most packages have no usage limits). Source: https://www.zoneomics.com/pricing/zoning-data-apis

3. **Shovels: Free $0 (500 credits), Basic $599/mo (25,000 credits), Pro $999/mo (50,000 credits, 2 seats); dataset "130M+ permits, 2.3M+ contractor profiles".** — **NEEDS NUANCE.** The plan prices and credit allowances are confirmed on shovels.ai/pricing. The dataset size is stale: Shovels' current site states 217M+ permits, 4.40M+ contractors and 4,150+ jurisdictions (older pages say 185M+/3.3M+; the AWS listing's 130M+/2.3M+ is the oldest figure). Shovels' blog also says it plans to move to usage-based pricing in 2027, so the $599/$999 tiers may not persist. Source: https://www.shovels.ai/pricing ; https://www.shovels.ai/ ; https://www.shovels.ai/blog/the-scoop-shovels-past-present-future/

4. **Esri Location Platform: GeoEnrichment $1 per 1,000 attributes with 0 free; basemap tiles 2M free then $0.15/1,000; basemap sessions 1,000 free then $4/1,000; non-stored geocodes 20,000 free then $0.50/1,000; stored geocodes $4/1,000; technical support $2,500/year.** — **CONFIRMED.** All figures appear on location.arcgis.com/pricing. Nuance: GeoEnrichment and spatial analysis are only reachable with pay-as-you-go enabled (no free tier at all), and "attributes" = variables × study areas, so a 50-variable enrichment of 1,000 trade areas is 50,000 attributes ($50). Source: https://location.arcgis.com/pricing/ ; https://location.arcgis.com/help/billing/

5. **Google Maps Platform: Dynamic Maps 10,000 free then $7.00/1,000 falling to $0.53 at 5M+; Place Details Essentials $5.00/1,000 after 10,000 free; Pro Place Details $17.00; Nearby Search Pro $32.00; fixed plans $100/$275/$1,200 per month for 50k/100k/250k calls.** — **NEEDS NUANCE.** All listed prices are confirmed on Google's price list and subscriptions page. Two corrections: (a) the 10,000 free cap applies to Essentials SKUs; Pro SKUs (Place Details Pro, Nearby Search Pro) carry a 5,000/month free cap; (b) the $100 Starter plan's 50,000 calls are a *combined* allowance across Dynamic Maps and Geocoding (2 SKUs), Essentials covers 20 SKUs, Pro 37 SKUs; overage is billed at pay-as-you-go rates and cancelling requires an explicit subscription cancel. Also: requesting any Pro field bills the whole call at the Pro SKU. The notes' $10 vs $32 Text Search Pro conflict was not resolved. Source: https://developers.google.com/maps/billing-and-pricing/pricing ; https://developers.google.com/maps/billing-and-pricing/subscriptions

6. **Mapbox: 50,000 web map loads/month free, then $5.00/1,000, stepping to $2.50/1,000 at 1M–5M.** — **CONFIRMED.** Intermediate tiers omitted in the notes: $4.00/1,000 (100,001–200,000) and $3.00/1,000 (200,001–1,000,000). One Mapbox signup doc still shows a 5,000 figure, which appears to be outdated. Source: https://www.mapbox.com/pricing

7. **Planet SkySat: Archive $6/km² (30+ days old), Flexible Tasking $12/km², Assured Tasking $40/km².** — **CONFIRMED.** Nuance: Planet states a 25 km² minimum tasking area, so the realistic floor for a single new-capture order is ~$300 (flexible) to ~$1,000 (assured). Source: https://www.planet.com/pricing/satellite-tasking/ ; https://support.planet.com/hc/en-us/articles/38625565163037-Choosing-what-to-buy

8. **Planet PlanetScope plan "$9,650 annual with Insights Platform Basic".** — **UNVERIFIED.** No Planet page found listing $9,650. Planet's pricing page shows Insights Flex plans at $1,100 (Starter), $5,500 (Professional) and $12,000 (Scale) per year, with Enterprise quoted; Planet also says PlanetScope pricing for small self-service customers is changing. Treat $9,650 as a possible quote-specific or transitional figure. Source checked: https://www.planet.com/pricing/ ; https://support.planet.com/hc/en-us/articles/38645670928541-Upcoming-PlanetScope-pricing-changes-and-Monitoring-Credits-updates

9. **Overture Maps 2026-12-16 release: 99,022,406 places (+9.66%, Foursquare-driven after a quality-scorecard change) and 2,545,042,161 buildings; Places under CDLA-Permissive 2.0 / Apache 2.0, Buildings under ODbL.** — **CONFIRMED.** Release 2026-12-16.0 (schema v2.1.0) states those exact counts and attributes Places growth to replacing the Foursquare ingest filter with a quality scorecard. Licence split confirmed in the Places guide and release notes. Nuance: Places licensing is per source (most CDLA-Permissive-2.0; AllThePlaces CC0), and Overture warns that joining Places to OSM may make the result ODbL. Note the bbox field-order breaking change in this release. Source: https://docs.overturemaps.org/blog/2026/12/16/release-notes/ ; https://docs.overturemaps.org/guides/places/

10. **First Street was acquired by MSCI on 2026-08-03 (flagged unverified in the notes).** — **CONFIRMED.** MSCI announced the deal on 2026-06-24 ($120M cash at closing plus revenue-contingent earn-outs over two years) and announced completion on 2026-08-03; MSCI's Q3 2026 10-Q reports a $122.6M purchase price net of cash. First Street now reports within MSCI's Sustainability and Climate segment — expect licensing to move to MSCI paper. Source: https://www.msci.com/discover-msci/media-room/msci-completes-acquisition-of-first-street ; https://ir.msci.com/news-releases/news-release-details/msci-acquires-first-street-enhance-physical-climate-risk

11. **CoStar licence terms require information not be exposed "to any environment a third party can reach, including without limitation open artificial intelligence tools".** — **NEEDS NUANCE.** The quoted wording is from the 2025-02-06 version. CoStar's newer License Agreement T&C (dated 07/06/2026, posted Oct 2026) restates the restriction as a separate prohibition — "(viii) expose the Licensed Product to artificial intelligence tools outside of the CoStar Product" — and adds an explicit ban on using the product or its data to train or improve AI/ML systems, including as input to generative AI or retrieval-augmented generation. The Terms of Use also bar sharing passcodes with third-party AI services or agents. The implication for Land Logic (no CoStar data in an AI pipeline without CoStar's written consent) is therefore stronger, not weaker, than the notes state. Source: https://www.costar.com/sites/costar.com.na/files/2026-10/CoStar%20T&C%2007062026.pdf ; https://www.costar.com/about/termsofuse

12. **NC OneMap statewide parcels are "refreshed weekly".** — **NEEDS NUANCE.** The weekly statement comes from a single NC DIT brief. NC OneMap's own Parcels page says update frequency depends on each county, with a *quarterly minimum* for county uploads, and the layer metadata lists update frequency "asNeeded". The statewide file may be rebuilt weekly, but any given county's parcels can be up to a quarter (or more) old. A fixed "most recent" FGDB URL exists for scripting. Source: https://www.nconemap.gov/pages/parcels ; https://it.nc.gov/documents/files/nc-parcels-brief/open

13. **SafeGraph "Places product was sold to a partner ecosystem; confirm current status".** — **REFUTED.** SafeGraph Places is actively maintained: its changelog shows monthly releases through at least September 2026 (~77.3M POIs), and Esri states its ArcGIS Places datasets are built on SafeGraph-licensed content (November 2026 release on July 2026 vintage). No sale or shutdown announcement was found. Source: https://docs.safegraph.com/changelog/september-2026-release-notes ; https://doc.esri.com/en/arcgis-data/latest/arcgis-places/safegraph.html

14. **NCDOT AADT station layer has "over 44,000 AADT stations" with history 2002–present.** — **NEEDS NUANCE.** No NCDOT document with a 44,000 figure was found. NCDOT's shapefile descriptions state 48,687 stations (2024 publication, 2002–2024) and 48,817 (2023). The 2025 geodatabase claim ("first time ... as a downloadable ESRI ArcGIS Geodatabase") is confirmed, and NCDOT warns that 2025 segmentation can yield multiple AADT points per segment. Treat the station count as ~48,000–49,000 pending a read of the 2025 metadata. Source: https://connect.ncdot.gov/resources/State-Mapping/Documents/NCDOT_2024_AADT%20Station%20Shapefile_Description.pdf ; https://connect.ncdot.gov/resources/State-Mapping/Pages/Traffic-Volume-Maps.aspx

### Secondary checks (confirmed unless stated)

- Regrid coverage "50 states + DC, 160M+ parcels": confirmed; Regrid's store now says 161M parcels, 3,229 counties, 99% of population (self-reported). https://app.regrid.com/store
- Regrid API/Tileserver ToS (no offline caching without written approval; derivative geometry limited to web/mobile apps; "additional fees may be applicable"): confirmed; note the Data EULA/store licence is more permissive about tile caching on mobile, so which document governs depends on the order form. https://regrid.com/terms/api ; https://regrid.com/terms/data-eula
- ATTOM acquired Estated: confirmed (announced 2022-08-16; Estated API still supported for existing customers). https://cloud-help.attomdata.com/article/661-is-estated-api-being-replaced
- Land.com / LandWatch owned by CoStar Group: confirmed from CoStar's own releases (LandWatch acquired May 2017; LandsofAmerica via the 2012 LoopNet deal; Ag-Analytics/AcreValue added Feb 2025) — upgrade from "third-party pages" to primary. https://www.costargroup.com/fr-fr/node/2656 ; https://www.businesswire.com/news/home/20250214803122/en
- Mecklenburg County open data under MIT licence, CAMA parcels updated daily (Mon–Fri): confirmed; metadata revision date is 2024-06-05. https://github.com/mecklenburg-gis/mecklenburg-gis-opendata ; https://maps.mecknc.gov/opendata/metadata/Tax_Parcels_with_CAMA_Data.html
- Census Data API: 50 variables/query, 500 queries/IP/day without a key, key free: confirmed; `group()` bypasses the 50-variable cap for whole tables. https://www.census.gov/data/developers/guidance/api-user-guide/query-components.html
- LODES 2024 released and OnTheMap updated 2026-11-05, 2002–2024 coverage: confirmed; nuance — 2024 excludes Alaska and Michigan workers; technical doc is now LODES 8.5 (Rev. 20261019) and geography is TIGER 2025. https://www.census.gov/newsroom/press-releases/2026/onthemap-lehd-lodes.html
- Esri Updated Demographics June 2026, 2026/2031 vintage, 2,000+ variables; Tapestry 2026 = 12 LifeMode groups / 60 segments: confirmed (61 incl. one unclassified; old Tapestry fully deprecated June 2026). https://doc.arcgis.com/en/esri-demographics/latest/esri-demographics/united-states.htm
- Esri Partner Network: Startup no cost, Member US$2,000/yr: confirmed; startup eligibility criteria differ across Esri pages (≤3 yrs/<$1M vs ≤5 yrs/<$2M). https://www.esri.com/en-us/about/partners/become-partner
- NHD retired 2023-10-01, replaced by 3DHP: confirmed; USGS says full 3DHP coverage is years away and legacy NHD remains a bridge dataset. https://www.usgs.gov/national-hydrography/national-hydrography-dataset
- NWI web services refreshed twice a year: confirmed (October and May). https://www.fws.gov/program/national-wetlands-inventory/web-mapping-services
- HIFLD ~57,000 substations / 573,000 transmission miles: confirmed as figures from the January 2023 DOE/ORNL poster only; current counts not found. Data.gov lists the substations layer as accessLevel "restricted public", which conflicts with the poster's "without restrictions" — check the HIFLD hub before assuming open redistribution. https://catalog.data.gov/dataset/electric-substations-c633a
- Foursquare OS Places, Apache 2.0, 100M+ POIs: confirmed; nuance — distribution moved from a public S3 bucket to a registration/token-gated Places Portal (Iceberg catalog) in October, and NOTICE.txt attribution must be preserved. https://foursquare.com/resources/blog/data/evolving-fsq-open-source-places/
- Crexi Intelligence "153M+ property records, 46M+ sales comps": confirmed on the product page, but Crexi's own pages are inconsistent (84M+ comps on a valuations page; 13M+ on an older lender page); Crexi also sells an Intelligence Select plan at $299/mo that the notes omit. https://www.crexi.com/intelligence/product-overview
- Land Use Labs November 2026 platform launch with API keys: confirmed via RISMedia and Commercial Observer; the company first launched its six products (incl. Zoning API) in early October 2026; claims 100M+ parcels; usage-based API pricing, no public rate card. All claims are the company's own. https://www.rismedia.com/2026/11/16/land-use-labs-launches-interactive-platform-on-demand-zoning-lookups/

### Claims to treat with caution

**Claims carrying no URL in the notes**
- "Maxar (now Vantor)" — the rename is asserted with no source; not checked in this pass.
- "SafeGraph ... Places product was sold to a partner ecosystem" — no URL, and refuted above.
- "Advan: no public pricing or API documentation surfaced" and "BuildZoom: no data/API/pricing information surfaced" — absence claims with no search trail.
- "Some NC counties restrict owner-name display" — no URL; a real compliance question for the Food Lion/bank/storage packaging use case that needs a county-by-county check.
- "Esri's Updated Demographics ... are the practitioner standard in retail site selection" — opinion stated as fact, no source.
- "Cotality (formerly CoreLogic)" and "ParcelPoint now marketed as 'Parcel Essentials'" — plausible but only Cotality's own product page is cited.

**Vendor marketing presented as fact (self-reported, unaudited)**
- Parcel counts from every parcel vendor (Regrid 160–161M / "100% coverage", ATTOM 155–160M, LightBox ">97% of counties", Cotality 157M, ReportAll 154–160.6M) — none independently verifiable; each vendor's own pages disagree with themselves.
- Shovels "130M+ permits / 2.3M+ contractors" (stale) and "217M+ / 4.40M+ / 4,150+ jurisdictions / 85% of population" (current) — all from Shovels.
- Crexi "153M+ records / 46M+ comps" (and 84M+ elsewhere on crexi.com).
- EagleView "96% of the US", "3.5 billion+ images"; Vexcel "world's largest aerial imagery program"; LightBox "licensed by many federal and state agencies"; Gridics "low, predictable rate per API call" (no number).
- Land Use Labs "100M+ parcels" — one-month-old company claim.
- Foursquare "100M+ POIs" and Overture's "99M places" are counts, not quality measures; both include duplicates and closed businesses at unknown rates.

**Price figures most likely to drift or be wrong**
- Zoneomics overage rates (tier-specific; notes used Builder rates generically) and the Premium-schema tier (Growth $549, not Builder).
- Shovels tiers (vendor has announced a move to usage-based pricing in 2027).
- Planet PlanetScope "$9,650" (no source found) and all Planet self-service pricing (vendor says it is "in flux").
- Google Places free caps (10,000 Essentials vs 5,000 Pro) and the unresolved $10 vs $32 Text Search Pro conflict.
- Third-party price estimates already flagged unverified in the notes (ATTOM $95/$1,000+, Placer.ai $5k–$30k, Unacast $1/call, Foursquare $15/1,000) remain unverified; none were confirmed in this pass.

**Freshness claims to re-read before architecture decisions**
- NC OneMap "weekly" (county-dependent, quarterly minimum).
- HIFLD counts (2023 poster) and HIFLD access level (data.gov says "restricted public").
- NCDOT station count (~48.7k in NCDOT docs, not 44k).
- Mecklenburg metadata last revised 2024-06-05 even though it claims daily updates.
