# Land Logic map workspace (proof of concept)

A map-centric, assistant-driven site-selection workspace built on the ArcGIS Maps SDK for JavaScript 5.2.
It runs entirely in the browser from one HTML file. There is no backend.

## Run it

The page loads the SDK from Esri's CDN and queries public GIS services, so it must be opened over http(s), not from `file://`.

```
cd landlogic/app
python3 -m http.server 8080
# open http://localhost:8080/
```

Any static server works (`npx serve`, nginx, GitHub Pages). An internet connection is needed for basemaps and live data.

## What is live and what is demo

The "Data sources" box on the map and the **Layers & data** tab show, for every search, which layers were queried live and which fell back to the embedded demo layers.

| Layer | Live source (queried for the search area) | Fallback |
|---|---|---|
| Parcels | Mecklenburg County GIS (ParcelsLandUse), Iredell County GIS (TaxSQL_Parcels); NC OneMap statewide parcels if a county service fails | Synthetic demo parcels along the real corridors |
| Traffic | NCDOT 2025 AADT stations and segments | Synthetic counts modelled on NCDOT |
| Flood | FEMA National Flood Hazard Layer (layer 28, flood hazard areas) | Synthetic flood zones |
| Wetlands | USFWS National Wetlands Inventory | Synthetic wetlands |
| Zoning | Charlotte UDO zoning; Iredell County and Mooresville zoning | Synthetic districts |
| Demographics | Census TIGERweb tracts (2020 vintage) + Census Reporter ACS 2020-2024 (or the Census Data API with a key) | Synthetic tract grid |
| Slope | USGS 3DEP elevation samples (EPQS fallback), shortlisted parcels only | Demo attribute |
| Drive time | FOSSGIS Valhalla isochrones (fair use) | Straight-line rings at 25 mph |
| Place search | Photon, then Nominatim (one request per Enter) | none |
| Basemaps | Esri basemaps (gray canvas, topographic, imagery, streets), 3D terrain | OpenStreetMap raster tiles |

Always demo, never live: jurisdiction use tables, setbacks and parking ratios (the code citations are placeholders), self-storage supply, review durations marked "demo estimate", the Statesville project, cost ranges.

Known gaps in live mode: Huntersville, Cornelius and Davidson publish no discoverable zoning REST service, so parcels there show "no district found". County parcel schemas are read at runtime and matched by field-name heuristics; if a county host blocks cross-origin requests the app falls back to NC OneMap, then to demo parcels. Several hosts were not reachable from the environment where this was built, so their field names come from service metadata and documentation, not from a live test.

## Settings

- **Data mode**: auto (live with demo fallback), live only, demo only.
- **Census API key** (optional): raises the daily limit on the Census Data API fallback.
- **ArcGIS Location Platform key** (optional): unlocks Esri basemap styles and the Esri geocoder.
- **Language model** (optional): paste a provider API key and model id to compile requests with a model instead of the rules engine. The key stays in this browser and is only sent to the provider.
- **Reviewer**: the named person who signs off AI-drafted zoning paths before a package can be shared.

Everything is stored in the browser's localStorage. "Reset workspace" clears it.

## How the numbers are made

- Acreage: geodetic area of the parcel polygon.
- Traffic: highest NCDOT count station within 1,000 ft or segment within 300 ft; a corner is two distinct counted routes within 150 ft of the lot line.
- Trade area: 2 and 3 mile geodesic rings; tract population and employed residents apportioned by overlap area; income population-weighted.
- Flood and wetlands: share of parcel area overlapped by special flood hazard areas and mapped wetlands.
- Zoning: district polygon containing the parcel centroid, read against the jurisdiction's use table.
- Slope: up to 16 USGS elevation samples inside the parcel, rise over run.
- Test-fit: parcel shrunk by setbacks, flood and wetland removed, building placed at the rear on the frontage axis, parking at 9 by 18 ft in double-loaded rows, drive-through stacking and dock where the prototype needs them. A concept, not a design.

## Files

- `index.html`: the map workspace (this app).
- `offline.html`: the earlier click-through walkthrough with no map or network dependency; useful on a plane.

## Licensing and attribution

Esri basemaps and the World Elevation service require an ArcGIS account under Esri's terms (a free ArcGIS Location Platform account is enough for development); "Powered by Esri" attribution must stay visible. OpenStreetMap data is ODbL. County parcel data is queried live and not stored; Iredell County's terms prohibit redistribution. The public Valhalla, Photon and Nominatim servers are fair-use demo services, not production infrastructure. Nothing here is legal, zoning, engineering or survey advice.

## Roadmap note

ArcGIS Maps SDK 5.2 is the last release that ships the classic widgets used here (Sketch, Measurement, Legend, LayerList); 6.0 (planned February 2027) removes them in favour of map components. The SDK version is pinned to 5.2 in the page.
