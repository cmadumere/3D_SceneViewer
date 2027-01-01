# Land Logic

Claude and a live parcel map, working one project from the first idea to the finished building.

## Open it

Use one of these. Both always give you the newest version, so there is nothing to download again.

- **One small file:** save [`Land Logic.html`](../Land%20Logic.html) to your computer and double-click it. It fetches the newest version from GitHub each time. Work saved from an earlier downloaded copy is still there, in the same browser.
- **A web address:** on GitHub open Settings, Pages, choose *Deploy from a branch*, pick the branch and `/ (root)`, and save. The app is then at `https://cmadumere.github.io/3D_SceneViewer/landlogic/app/`. A new address starts empty: use Settings, Download a backup, to bring work over.

The first time, choose what describes you and paste your Regrid FeatureServer link, then paste a Claude API key at the top of the chat. Each is asked for once.

**The Claude key** comes from [platform.claude.com](https://platform.claude.com/settings/keys). Use is billed to that account, so set a monthly limit there. The key stays in your browser and goes only to Anthropic. What you type, attached files and the open project are sent to Claude. The app takes the parcel link out of any text it sends, but don't attach a PDF or picture that shows it. A version for other people to log in to needs a small server to hold the key. Never put a key in this code.

**The parcel link contains a private token.** The app keeps it in your browser and sends it only to the link's own host. Backups leave it out. Do not commit it, email it or put it in a document.

## The cycle

Tell Claude what you need in plain English. It works on live data and writes into the project, and each part feeds the next:

what's needed → land → scores, side by side → chosen site → owner letter and offer → due diligence → budget → permits → dates → site updates → closeout

Every project shows one next step with one button. Claude asks before choosing or dropping a site, changing deal terms, or moving a project to contract or later, never sends messages itself, and its last turn can be undone. The app, not the model, does the sums, the dates and the scores. Every part can also be changed by hand.

Without a key the chat box still searches addresses, owners, parcel numbers and land, and the map, site check, reports and projects all work.

## What you can do by hand

| Do this | Get this |
|---|---|
| Type an address, an owner, a parcel number, or "vacant commercial land, 2 to 5 acres, in Mooresville" | Matching parcels on the map, best first |
| Click a parcel | Owner, size, zoning, value, last sale, flood, zoning rules, traffic, and people and income within 5, 10 and 15 minutes |
| **Save this land** | It goes into a project, for a client if there is one. Notes, dates and history collect there |
| **What fits here?** | Land left after setbacks, flood, wetlands, streams and power lines, with a first building and parking sketch. Mark your own areas to avoid. Save it for Google Earth |
| **Make a report** | A printable landscape report: summary, site, what fits, trade area, competition, market, jobs and stores, next steps |
| **Bring in files** | Spreadsheets, emails, notes, KML and GeoJSON become clients, projects and land, matched to real parcels, with undo. A county or state column helps, because counties reuse parcel numbers; a number that could mean two places is left for you to match |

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
- PDFs, Word files, pictures and emails are read by Claude, so they need the key.
- Chats are kept in this browser and are not part of the backup. The project record is.
- Claude can be wrong. Budgets show where each figure came from, and offers, permits and due diligence need the right professional.
- If Claude declines a request, Anthropic may answer it with another of its models. Some of its newest models need 30-day data retention on the account; the app moves to the next model if yours does not allow it.

## Files

`js/sources.js` data sources · `js/app.js` map, search and screens · `js/sitecheck.js` what fits · `js/book.js` report · `js/org.js` clients, projects, import · `js/cycle.js` the project record, scores, dates and next steps · `js/tools.js` what Claude can do · `js/agent.js` the conversation · `vendor/` libraries · `dev/check.js` live test · `dev/release.js` version stamp

To run the live test: `LANDLOGIC_PARCELS="<your link>" node dev/check.js` (needs Playwright).

Before each push run `node dev/release.js`, so open copies see that a newer version is ready.
