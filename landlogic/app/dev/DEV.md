# Tinkering with the Land Logic map workspace

The shipped app is one file, `landlogic/app/index.html`. It is assembled from the
fragments in `dev/app/` by `dev/build.py`, so edit the fragments, rebuild, reload.

## Run it (no build needed)

```sh
cd landlogic/app
python3 -m http.server 8080
# open http://localhost:8080/
```

Serve it over http, not from a `file://` URL. The page loads the ArcGIS Maps SDK
from js.arcgis.com and basemaps from Esri, and queries the public county, NCDOT,
FEMA, wetland, zoning, census and elevation services directly from the browser.
No API key is needed. If a service does not answer, the layer falls back to the
embedded demo data and the badge in the top bar says so. State lives in the
browser's localStorage; **Settings > Reset workspace** clears it.

## Edit and rebuild

| Fragment | What it holds |
|---|---|
| `app/p0_config.js` | constants, profiles' numeric defaults, the embedded demo layers (filled in by the build) |
| `app/p1_head.html` | markup and CSS |
| `app/p2_geo.js` | map engine: SDK loading, layers, live service queries, geometry, screening context |
| `app/p3_domain.js` | buyer profiles, jurisdiction rules, criteria compiler, scoring, test fit |
| `app/p3b_org.js` | organisation data layer: clients, projects, sites, searches, knowledge, threads, importer, migration |
| `app/p4_ui.js` | assistant intents and flows, panes, site file, package, import pane, guided demo |
| `app/p5_org_ui.js` | organisation panes: start screen, workspace tree, client and project records, import card |

```sh
cd landlogic/app
python3 dev/build.py index.html      # rebuild the shipped file
```

`build.py` concatenates `p0`, `p2`, `p3`, every `p3b_*.js`, `p4` and every
`p5_*.js` into one `<script type="module">`, so a function declared in any
fragment is callable from any other at call time. Keep the one-statement-per-line
style; the harness greps the built file in a few places.

Contracts between the fragments: `ORG_CONTRACT.md` (organisation layer: state
shape, function list, hooks) and `FIX_CONTRACT.md` (engine and UI interface).

## Test

Fast, no browser (data layer only):

```sh
cd landlogic/app/dev && node org_check.js        # 72 probes, prints ALL PASS
```

Full harness (Playwright drives the built app offline against a local copy of
the SDK and, in live mode, synthetic GIS services):

```sh
cd landlogic/app/dev
npm install                      # @arcgis/core and esbuild, about 400 MB, once
sh bundle.sh                     # builds dist/ from the module list in p2_geo.js, once per SDK change
npx playwright install chromium  # once, if Playwright's browser is missing
python3 build.py                 # builds dev/app/index.html, which the harness serves
node test_app.js                 # demo mode, about 90 s, writes shots/*.png
MOCK_LIVE=1 node test_app.js     # live mode against mock services, run after the demo run
```

Both print `ALL CHECKS PASSED` and exit 0. Screenshots land in `shots/` and
`shots_live/`; look at them after a UI change.

## Where to start tinkering

- A new buyer profile: `PROFILES` and `JURIS` in `p3_domain.js`, then a word for
  it in `compileRules`.
- A new assistant phrase: the intent table in `handle()` in `p4_ui.js`.
- A new start-screen bucket: `BUCKETS` in `p3b_org.js`; the tiles render from it.
- A new import format: `FILE_RULES`, `classifyText` and `readBinaryImport` in
  `p3b_org.js`.
- A new live layer: the `liveOrDemo` calls in `p2_geo.js` and a matching entry
  in `demo_layers.json` for the offline fallback (regenerate with `make_demo.py`
  if you change the demo parcels).

## Rules the code follows

Clients is one word with one internal/external flag. Setup is the one
"What best describes you?" screen. At most one question at a time; imports ask
at most three, each with a default. Every action leaves a knowledge entry on the
record it touched. Knowledge scoped to a client never reaches another client.
Demo data is synthetic. The Settings model id stays blank unless you set it.
