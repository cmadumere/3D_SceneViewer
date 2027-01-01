# Land Logic

A map for finding, checking and presenting land, on real parcels. Double-click `index.html`. There is nothing to install.

## First time

1. Get the code (`git pull`, or Download ZIP on GitHub and unzip it).
2. Double-click `landlogic/app/index.html`.
3. Choose what describes you and paste your Regrid FeatureServer link. It is asked for once.

**The parcel link contains a private token.** The app keeps it in your browser and sends it only to the link's own host. Backups leave it out. Do not commit it, email it or put it in a document.

## What you can do

| Do this | Get this |
|---|---|
| Type an address, an owner, a parcel number, or "vacant commercial land, 2 to 5 acres, in Mooresville" | Matching parcels on the map, best first |
| Click a parcel | Owner, size, zoning, value, last sale, flood, zoning rules, traffic, and people and income within 5, 10 and 15 minutes |
| **Save this land** | It goes into a project, for a client if there is one. Notes, dates and history collect there |
| **What fits here?** | Land left after setbacks, flood, wetlands, streams and power lines, with a first building and parking sketch. Mark your own areas to avoid. Save it for Google Earth |
| **Make a report** | A printable landscape report: summary, site, what fits, trade area, competition, market, jobs and stores, next steps |
| **Import** | Spreadsheets, emails, notes, KML and GeoJSON become clients, projects and land, matched to real parcels, with undo. A county or state column helps, because counties reuse parcel numbers; a number that could mean two places is left for you to match |

## Where the facts come from

| Facts | Source |
|---|---|
| Parcels, owners, zoning | Regrid, through your link |
| Nearby stores, buildings, roads, power lines, water | Overture Maps, newest monthly release, read straight from its public files |
| Store counts across a metro | OpenStreetMap, hosted by Esri |
| People, income, homes, jobs | US Census ACS 5-year through Census Reporter; 2010 and 2020 counts and boundaries from TIGERweb |
| Traffic | US DOT HPMS |
| Flood, wetlands | FEMA and US Fish & Wildlife Service, hosted by Esri |
| Drive times | Valhalla's public server, on OpenStreetMap |
| Ground height | Terrain Tiles on AWS |
| Imagery and base maps | Esri |

The app contains no sample data. If a source does not answer, the screen says so and the figure is left out. If OpenStreetMap's store count near the site falls well below Overture's, the metro table is left out. Market rents and vacancy come from paid services, so the report shows them only when you type in your own figures with a source.

Before selling this, check each provider's terms. The drive-time and place-search servers are free community services with no uptime promise, and the Esri map layers need an account for commercial use.

## Limits

- Work is saved in one browser on one computer. Use Settings, Download a backup, to move it. Shared accounts and seats need a server.
- "What fits" is a screening sketch. Where the zoning data gives no setback, the app uses 30 ft front, 15 ft side and 20 ft rear, and says so.
- Income for a drive-time area is estimated from household brackets, because medians cannot be averaged.
- PDF and Word files are kept by name only; their contents are not read yet.
- The Claude assistant is optional and needs your own Anthropic key (Settings). It picks the action; the facts still come from the sources above.

## Files

`js/sources.js` data sources · `js/app.js` map, search and screens · `js/sitecheck.js` what fits · `js/book.js` report · `js/org.js` clients, projects, import · `js/assistant.js` optional Claude assistant · `vendor/` map libraries · `dev/check.js` live test

To run the live test: `LANDLOGIC_PARCELS="<your link>" node dev/check.js` (needs Playwright).
