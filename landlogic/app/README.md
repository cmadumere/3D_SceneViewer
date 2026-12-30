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

## How work is organised (the organisation layer)

The map workspace is growing an organisation layer around the search. The design is in [`../docs/HIERARCHY_SPEC.md`](../docs/HIERARCHY_SPEC.md); this is the short version. Parts marked *planned* are specified but not yet in the single-file build (zipped shapefile, PDF, docx, zip and shared-drive links).

- **Start screen.** One question, "What best describes you?", with seven tiles (broker or advisor; retailer, bank, operator or franchise sourcing its own sites; developer or builder; landowner or seller; investor or lender; engineer, planner or consultant; public agency or economic development) plus "Something else". The answer is one field on the workspace (`settings.bucket`), editable later. It silently sets whether new clients default to external or internal, which starter criteria profiles load, and which entry chip opens first. No other setup questions.
- **Clients, projects, sites.** Three levels, three words. A *client* is one row with one flag, internal or external: a brokerage's grocer is external, a storage operator sourcing its own sites is one internal client named after the company, and everything underneath is identical. A *project* is a named unit of work through the lifecycle stages; it can be linked to any number of clients (one marked primary) and to zero or more sites, with per-project state (shortlisted, rejected, rank, score) on the project-to-site link. A *site* is one or more parcels treated as a single candidate; it exists once in the workspace however many projects look at it, and the county parcel sits beneath it as a reference. Freestyle work with no project yet is a *search* record that can be promoted later. There is no portfolio object (the client's page is the portfolio) and no "party" entity.
- **Four ways in.** Set up a client (three questions: who, what they want, where); start a project (a name, optionally who it is for and where things stand); just look (a sentence, an address, a PIN or a dropped pin, no questions); bring in what I already have (drop files, confirm the proposed tree).
- **Knowledge bases.** Every client, project, site and jurisdiction keeps a knowledge base built the same way: append-only facts with source, vintage and licence; events for every action by a person or the assistant; cited note sections (brief, status, decisions, people, open questions, history) regenerated when events arrive. Scope rule: facts about the land roll up to every project and client touching a site; a client's offer, criteria, rejection and correspondence travel only to that client.
- **Threads.** A communication path can be opened from any result (a shortlist row, a site file, a package, a project card) and is anchored to the site and project, and to the client when the recipient works for one. Team messages send at once; anything external asks once; zoning and permit statements wait for the named reviewer. Replies feed the knowledge base.
- **Import formats.** The Import pane accepts csv, xlsx, xls and xlsm, json, txt and md, kml and kmz, geojson, eml, mbox and msg, and pasted text; drop them, choose them, or paste. Spreadsheets are read with SheetJS from the CDN when it can be loaded and otherwise with a small built-in reader that unzips the workbook in the browser and reads its sheet XML (shared and inline strings, numbers, booleans, date serials in date-like columns; formulas show their cached values); only when both fail does the card say "spreadsheet parsing unavailable offline; export as CSV". The old binary .xls is not read: save it as xlsx or csv. KMZ is unzipped in the browser and its KML placemarks read like a dropped KML. Emails (.eml, a .mbox mailbox, .msg) are correspondence: the sender, recipients and signature become contacts, the parcel IDs, addresses and project names in the body anchor each message, and the proposal card lists them under **Correspondence** with the people found and the site or project each message becomes a thread note on; a message that names nothing is kept on the workspace. Files are classified by rules (pipeline tracker, contact list, spatial layer, correspondence, prose, table), a client-project-site tree is proposed with a confidence and a source row on every node, at most three questions are asked per round with defaults, and nothing is written until one confirmation.
- **Delta rule (content-keyed).** A record is matched on its content, never on the file name or the row number: a site by its parcel ID (dashed and bare forms are the same key), else its external id, else its name and address, else its coordinates; a project by its name; a client by its exact name or alias (a close-but-not-exact name is a question, never a silent merge). Rows that match are shown as "looks like an update of ..." with the key that matched, the commit button reads "Write N: x new, y updates", and the matched record is updated in place with a History entry citing the file and row. Re-uploading the same tracker therefore changes only what changed. Every record carries its import job id and "Undo this import" removes what that job created, in one action, for 30 days.
- **"Something else" confirmation.** The free-text line on the start screen is mapped to the nearest of the seven tiles by keyword. A clear match ("we are a bank opening branches") goes straight through; a weak one gets one line under the input, "Closest match: Landowner or seller. Use it?", with **Yes** and the two next-best tiles, and nothing is stored until one of them (or any tile) is tapped. The free text is kept on the workspace next to the bucket. There is one confirmation, never two, and never a second question.
- **v1 to v2 migration.** State moves from the localStorage key `ll-map-state-v1` to `ll-map-state-v2`. On first load with only v1 present, `migrateV1()` creates the workspace, turns the saved portfolio into one client (the assistant asks once whether to split it, for example into grocer, bank and storage clients), moves searches, sites and the package under it, writes v2, keeps v1 untouched for one release and logs "Migrated from v1" as the first workspace knowledge-base entry. "Reset workspace" clears both keys.

## Design documents

- [`../docs/DEMO_SCRIPT.md`](../docs/DEMO_SCRIPT.md): the ten-minute demo to read aloud: what to click or type at each step, what appears, why it matters, and an "if something goes wrong" table.
- [`../docs/HIERARCHY_SPEC.md`](../docs/HIERARCHY_SPEC.md): hierarchies and why, the entity model, the four entry pathways, knowledge-base mechanics, threads, the any-format onboarding pipeline, the POC scope cut and production notes.
- [`../docs/SEGMENTS_AND_GTM.md`](../docs/SEGMENTS_AND_GTM.md): why one `clients` table with an internal/external flag covers every customer, the segment table, the one-screen entry pathway, and the tactics for year one.
- [`../index.html`](../index.html): the vision brief; sections 02a and 05a summarise the two documents above.

## Tinkering

The single file is built from the fragments in [`dev/app/`](dev/app/) by `dev/build.py`; the Playwright harness, mock services and node probes are in [`dev/`](dev/) too. [`dev/DEV.md`](dev/DEV.md) says how to run, rebuild and test, and where to start for a new profile, phrase, bucket, import format or live layer.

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
