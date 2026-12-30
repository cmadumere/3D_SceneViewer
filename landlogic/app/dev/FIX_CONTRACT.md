# Interface contract between the engine (p0_config.js, p2_geo.js, p3_domain.js, mock_live.js) and the UI (p4_ui.js, p1_head.html)

The app is one HTML file built by `python3 build.py app/index.html`, which concatenates p0_config.js, p2_geo.js, p3_domain.js, p4_ui.js
into a single `<script type="module">` after p1_head.html. All four parts share one module scope; p4_ui.js ends with
`Object.assign(window,{GEO,APP,CFG,...}); boot();`. Two agents edit the engine files and the UI files concurrently, so BOTH must
implement exactly these interface changes. Anything not listed here keeps its current signature.

1. Paged queries and truncation (engine). `pagedQuery` keeps returning an array of features, but sets a `truncated` boolean on it
   (`out.truncated = true` when the cap was hit while the server still had more, or when duplicate object ids were detected) and
   dedupes by object id. `GEO.fetchContext(aoi)` returns ctx with a new `ctx.truncated = {flood,nwi,zoning,aadt,roads,tracts}` map of booleans
   and calls `setStatus(key,{truncated:true, note:"first N of more"})` for each truncated layer. `GEO.fetchParcels` returns
   `{mode, data, truncated, note}`; `note` is "" or a human string such as "statewide NC OneMap parcels used".
   UI: the Layers pane shows a "first N of more" chip when `GEO.status[key].truncated`, and the run summary mentions truncated layers.

2. Error mode (engine+UI). `GEO.srcInfo(key, mode)` returns `{label:"not checked (service unavailable)", vintage:"", licence:"", mode:"err"}`
   when mode==="err". `evaluateMetrics` (p3_domain.js) treats a fact whose source mode is "err" as unknown: value "not checked",
   ok=false, close=true, and it never fails the parcel. In p4_ui.js `runScreen` throws `new Error("Live only mode: <layer> unavailable")`
   when `GEO.mode()==="live"` and `pr.mode==="err"` or any `ctx.modes[k]==="err"`; the data badge shows "Data: unavailable (<layers>)"
   when any layer mode is "err" (not "demo layers"); the run summary gets an "unavailable: ..." chip.

3. Area units (engine+UI). `GEO.metricsFor` returns `areaSf` in square feet, computed as `GEO.sqft(geom)` (geodetic). p4_ui.js must
   therefore drop every `*COS_LAT*COS_LAT*10.7639` conversion applied to `metrics.areaSf` (currently near lines 128 and 160) and use
   `m.areaSf` directly.

4. Test-fit numbers in the package (UI only). `GEO.testFit(m,use,ctx)` already returns `{graphics, nums, buildable}`; buildPackage must
   capture `const fit=GEO.testFit(...)` in its screenshot loop and use `fit.nums` / `fit.buildable` per site instead of calling
   `testFitNumbers(m,use,{w:200,d:300,...})`. Engine keeps the return shape and adds `nums.stallsDrawn` (already there).

5. Highlight returns a promise (engine). `GEO.highlight(geom)` returns the `view.goTo` promise (resolved on failure too). `GEO.waitIdle(ms=2500)`
   is a new engine function resolving when `!GEO.view.updating` or after ms. UI: buildPackage does `await GEO.highlight(...)`, then
   `await GEO.waitIdle()` before `GEO.screenshot()` instead of the fixed 900 ms sleep.

6. PIN lookup mode (engine+UI). `GEO.findByPins(pins)` returns the Map as before, but with a `mode` property on the Map:
   "live" when any live source matched, "demo" when demo parcels were used, "none" when nothing matched. In Live only mode it never
   falls back to demo parcels. It calls `setStatus("parcels",{mode, note:...})`. UI: the import dry run labels matches from `found.mode`
   ("live county parcels" / "demo parcels"), not from the last screen's status.

7. Slope (engine+UI). Engine sets `GEO.demDown=true` after the first 3DEP failure and then goes straight to EPQS; `GEO.slopeFor` keeps returning
   `{slopePct,samples,source}`. UI runs the shortlist slope with `Promise.allSettled` plus a per-parcel 15 s `Promise.race` timeout and
   emits a progress message "Sampling elevation for the shortlist..." before it starts.

8. Evaluation loop (UI). The yield in the evaluation loop becomes time based: `let tick=performance.now()` before the loop and
   `if(performance.now()-tick>50){ onMsg(...); await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))); tick=performance.now(); }`.
   Engine makes `metricsFor` fast via a spatial grid index built in fetchContext (`ctx.grid`), memoised rings/apportionment per quantised
   centroid (`ctx.apporCache`), and `intersectsOperator.accelerateGeometry` where available; the metricsFor signature is unchanged.

9. Context cache (engine). `GEO.aoiKey()` keys on the full extent (`[xmin,ymin,xmax,ymax].map(v=>v.toFixed(5)).join(",")+"|"+name`).
   `GEO.cache` keeps at most 3 `ctx:` entries (LRU). `fetchContext` stores `ctx.aoiQ` (the buffered query geometry). UI `openSite` reuses
   `APP.ctx` when `APP.ctx && APP.ctx.aoiQ && containsOperator.execute(APP.ctx.aoiQ, p.geometry)` instead of refetching a 0.5 mile context.

10. Storage supply marker (UI). `estimateStorageSupply` stays a demo estimate; when the storage profile is run, p4 calls
    `setStatus("storage",{mode:"demo",label:"Storage supply (demo estimate)"})` so the badge reads "live + demo fallback"; the Sites card and
    package show "demo estimate" next to the supply fact. `CFG.demoSources.storage` already exists. setStatus is `GEO.setStatus` on window
    for p4 (engine exports it: `GEO.setStatus=setStatus`).

11. Zoning fact split (engine, p3_domain.js). `evaluateMetrics` pushes two facts: the district code fact with the live zoning source,
    and a separate "Use status for <use> (jurisdiction use table, demo placeholder)" fact whose src is
    `{label:"Jurisdiction use table (demo placeholder)",vintage:"",licence:"",mode:"demo"}`.

12. Model output validation (engine, p3_domain.js `compileWithModel`): validate profile against PROFILES, coerce numerics with Number()
    and isFinite fallback to base, filter jurisdictions to Object.keys(JURIS), wrap in try/catch falling back to compileRules. Sets
    `spec.placesNamed = true/false` (whether the request named places) so the UI can compute `aoiFromPlaces` from `spec.placesNamed`
    instead of comparing `jurisdictions.src==="your request"`; `compileRules` sets the same flag.

13. Attribution in package (UI). Under each snapshot image add a caption with `GEO.basemapCredit()` (engine: returns
    "Basemap: Powered by Esri, © Esri and partners" or "Basemap © OpenStreetMap contributors" when the OSM basemap is active, plus
    "Routing/search data © OpenStreetMap contributors" when rings/geocode results exist).

14. Model key field (UI): label "Anthropic API key", placeholder "sk-ant-…", refuse to save a key not starting with "sk-ant-".
    Census key field type="password". Settings "What is real" text says Photon with Nominatim fallback and the Esri key wording per the
    trust finding. The model id field stays blank by default (never hardcode a model id anywhere).

15. Demo-only wording (UI): share link, nudge and share-with-reviewer actions say "Demo: ..." / "simulated"; guided demo auto-review logs
    "simulated sign-off"; packagePlan only accepts known reviewer names from settings/JURIS reviewers list.

16. Licensing (UI): persist only pid + name + jurisdiction + score for lastRun.top entries whose source licence contains "not redistributed"
    or "live query only"; omit owner names from the package for those sources; add the county source/disclaimer line to the package footer.
    Demo parcel owners print as "Demo owner: <name>" in the package header.

Everything else in each finding list is file local. When a finding's fix conflicts with this contract, the contract wins.
