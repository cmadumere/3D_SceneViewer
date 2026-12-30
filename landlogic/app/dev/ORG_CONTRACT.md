# Organisation layer: implementation contract (three agents edit different files concurrently)

Source of truth for behaviour: design/HIERARCHY_SPEC.md section 7 (POC scope: UI, state shape v2, functions, importer rules, migration) and
design/SEGMENTS_AND_GTM.md sections 3 and 5 (the "What best describes you?" screen, bucket table, profiles to add). Founder rules in
design/USER_REQUEST.md override everything: entity names are clients / projects / sites; a client has one flag `internal` (boolean);
setup asks ONE screen ("What best describes you?", seven tiles plus "Something else"); no "party", no persona vocabulary switch, no extra questions.

Files and owners
- ENGINE-DATA agent: NEW app/p3b_org.js (concatenated after p3_domain.js and before p4_ui.js) and app/p3_domain.js (only to add PROFILES
  multifamily, lots, industrial, landowner with proto, criteria, weights, and JURIS use-table rows for them).
- PANES agent: NEW app/p5_org_ui.js (concatenated after p4_ui.js) and app/p1_head.html (markup: a "Workspace" tab button first after Assistant,
  a "Start" button and a workspace/client switcher <select id="ctxSwitch"> in the top bar, a drop zone in the drawer/import markup, CSS for tiles,
  tree, kb block, pills, thread composer; print rules untouched).
- HOOKS agent: app/p4_ui.js only.
All code shares ONE module scope. Function declarations are hoisted across the whole concatenation, so p4 may call functions declared in p3b and
p5, and p3b/p5 may call p4's functions and read its consts (S, APP, save, esc, $, now, toast, addMsg, showModal, setTab, renderPane, openSite,
runScreen, logEvent, PROFILES, JURIS, GEO, CFG, DEMO) AT CALL TIME ONLY. Top-level statements in p3b/p5 must not reference p4 consts (TDZ).
p3b top level may define const tables (BUCKETS, STATUS_MAP, FILE_RULES) and function declarations only.

State (p4 owns KEY and load; p3b owns shape and migration)
- KEY = "ll-map-state-v2". p4 load sequence: `let st=null; try{ st=JSON.parse(localStorage.getItem(KEY)); }catch(e){} if(!st){ const v1=...getItem("ll-map-state-v1"); st=v1? migrateV1(JSON.parse(v1)) : freshV2(); } APP.state=ensureV2(st);`
  `freshV2()`, `migrateV1(v1)`, `ensureV2(st)` are declared in p3b (ensureV2 fills missing arrays/objects idempotently and returns st).
- Shape exactly as spec 7.2: S.v=2, S.workspace{name,bucket,bucketText,clientDefaultInternal,counties[],kb[]}, S.settings (unchanged keys),
  S.users[], S.clients[], S.contacts[], S.profiles[], S.projects[] (with clientIds[], siteIds[], projectSites[], kind, deal, tasks, kb[], source),
  S.sites{} keyed by site id, S.searches[], S.threads[], S.artefacts[], S.decisions[], S.imports[], S.packageSel, S.packageProfile, S.reviews,
  S.log, S.seeded. Compatibility: p4 keeps reading `S.lastRun` and `S.tracked` through two helpers declared in p3b:
  `currentSearch()` returns the active Search object (S.searches.find(q=>q.id===APP.searchId) or the newest unfiled one or null) and
  `trackedPids()` returns the pids tracked in the active context (the active project's projectSites pids, else the active search's trackedSiteIds
  mapped to pids). p4 replaces direct uses of S.lastRun/S.tracked/S.trackedMeta with these (lastRun -> currentSearch(); tracked -> trackedPids();
  trackedMeta -> S.sites[siteId] via siteForPid(pid)). `setTracked(pid, on)` in p3b adds/removes a pid in the active context.
- APP gains: APP.searchId (active search id or null), APP.projectId, APP.clientId (active context), APP.flow (FLOW state machine or null).

Functions declared in p3b_org.js (data layer; no DOM except through p4 helpers passed as arguments or called at call time)
- BUCKETS: array of {id, title, blurb, clientDefaultInternal, starterProfiles:[use...], opensOn:"clients"|"projects"|"site"} for the seven tiles
  (ids: broker_advisor, self_sourcing, developer_builder, landowner_seller, investor_lender, consultant, public_edc) plus `matchBucket(text)` for "Something else" (returns the bucket, or null when nothing matched) and `matchBucketInfo(text)` -> {bucket, confidence:"high"|"low"|"none", matchedWord, hits}; the start screen confirms a "low" match with one chip and keeps itself open on null.
- `setBucket(id, text)`: writes S.workspace.bucket/bucketText/clientDefaultInternal, creates the single internal client named S.workspace.name when
  clientDefaultInternal and no client exists, writes a workspace kb entry, returns the bucket.
- `addClient({name, internal, assetTypes, counties, contactIds, tags})` -> client (id "c_"+slug), creates a CriteriaProfile per asset type by cloning
  PROFILES[use].criteria into S.profiles with status "assumed"; `updateClient(id, patch)`.
- `addProject({name, clientIds, kind, stage, jurisdiction, siteIds})` -> project (name required: throw Error("Every project needs a name") if blank);
  `linkClient(projectId, clientId)` with conflict check (same asset type and county across two clients -> sets project.conflictAck=null and returns
  {conflict:true, with:otherClient}); `unlinkClient`.
- `siteForPid(pid)` finds or creates the Site in S.sites from APP.parcels / results metrics (pids:[pid], name, jurisdiction, acres, zoning, facts[] with
  src and scope "site"); `siteById(id)`; `addSiteToProject(projectId, siteId, {status, rank, score, reason})`.
- `recordSearch(run, spec)` creates/updates a Search from a finished runScreen (label, spec, aoi name, profile, summary{pool,pass,close}, top[],
  dataModes, ranAt, clientId/projectId from APP context) and returns it; p4's runScreen calls it instead of writing S.lastRun.
- `promoteSearch(searchId, {name, clientIds})` -> project (moves tracked pids to projectSites status "shortlisted", copies search.log into project.kb).
- `kbAppend(entry)` where entry = {t, who, what, scope, section, subjects:{siteId,projectId,clientId,searchId,threadId}, src}: appends to each named
  subject's kb[] and rolls up per spec 4.4 (site-scoped -> containing projects -> their clients; client-scoped -> that client and the project;
  project-scoped stops at project). `kbFor(entityKind, id)` returns entries newest first. Also appends to S.log (so the Log tab still works) in
  the old {t,who,what} shape.
- `openThread({siteId, projectId, clientId, to:[ids], subject, body, artefactId})` -> thread with first message status "awaiting_approval" when any
  recipient is a contact (external), else "sent"; `approveThread(threadId)` marks sent (simulated). `threadsFor(kind,id)`.
- `addDecision({projectId, siteId, clientId, outcome, reasons})`.
- `dueSoon(days=30)` -> [{projectId, name, what, date}] from tasks and deal dates.
- `scoreSiteForAll(metrics)` -> [{clientId|null, use, eval}] running evaluateMetrics against every client profile and the starter PROFILES.
- Importer: `classifyText(name, text)` -> {label, parsed} using spec 7.4 rules (csv via p4's parseCsv at call time; json arrays; GeoJSON
  FeatureCollection; KML placemarks via DOMParser; prose regexes); `proposeTree(parsedList)` -> {clients:[], projects:[], sites:[], contacts:[],
  questions:[{id, text, chips:[]}], mapping}; `applyImport(tree, answers)` -> ImportJob written to S.imports with createdIds and the records created
  (sites matched by PIN through GEO.findByPins at call time when available, otherwise unmatched); `undoImport(id)`; delta on repeat (same PIN -> update; content-keyed: >=60% PIN/external-id overlap with an earlier job sets tree.deltaOf {jobId,file,at,overlap} whatever the new filename).
- Readers and correspondence (round 3): `readBinaryImport(name, arrayBuffer)` -> parts [{name,text,label?,note?,size?}] (SheetJS when loadable, else the native zip/xlsx reader; kmz -> its doc.kml text; pdf/docx/zip kept as label "document"); `xlsxToTexts`, `unzipArchive`, `kmzToKmlText`; `parseMail(name,text)` for .eml/.mbox/pasted mail (classifyText label "correspondence"); `recordInboundThread({fromId,siteIds,projectId,subject,body,at})` writes a received thread on the site/project, never a client. p4 hooks: readFileText hands binary files to readBinaryImport; GEO.onMapClick(point) (defined in p4, called by both p2 click handlers when no graphic is hit) answers an open site step through parcelAtPoint; p5 paneClient has a one-line add-person form (data-org="client-add-person") calling addContact({...,source:"record"}).
  `loadSheetJS()` lazily loads https://cdn.sheetjs.com/xlsx-latest/package/dist/xlsx.full.min.js and resolves false on failure (offline harness blocks
  it; xlsx then reports "spreadsheet parsing unavailable offline; export as CSV").
- `seedDemoOrg()` for the guided demo: three demo clients (grocer, bank, storage; synthetic names, flagged seeded:true), ties the Statesville project
  to the bank client, creates one unfiled search from the tracked demo parcels; `removeSeeded()`.
- No model identifiers anywhere. Optional model assist for import mapping reuses the fetch pattern in p3_domain compileWithModel with
  S.settings.apiKey and S.settings.model only when both are set; failure falls back to rules silently with a note.

Functions declared in p5_org_ui.js (rendering; returns HTML strings or manipulates DOM via p4 helpers at call time)
- `startScreen()` -> showModal with the seven tiles + "Something else" input; on choose: setBucket, then `opening()`; stores nothing else.
- `opening()` replaces greet(): one bucket-aware paragraph + four chips [Set up a client | our company, Start a project, Just look for sites | I have
  a piece of land, Bring in what I already have] rendered through addMsg with data-c="flow" data-kind=...
- `paneTree()` (tab "workspace"): Clients > Projects > Sites tree with counts and pills, Unassigned projects, Searches (unfiled), People; nodes carry
  data-open-client / data-open-project / data-open="pid" / data-open-search attributes that p4's pane click handler dispatches.
- `paneClient(id)`, `paneProject(id)` (full record views rendered into the drawer via `openRecord(kind,id)` which p4 declares), `kbBlock(kind,id)`,
  `threadList(kind,id)`, `threadComposer({siteId,projectId,clientId,artefactId})` (HTML with recipient chips from S.users + S.contacts, body
  textarea, buttons data-c="thread-send"), `importProposalCard(tree)` (HTML with counts, questions as chips data-c="import-answer", buttons
  data-c="import-commit"/"import-cancel"), `paneSearches()`, `dueSoonCard()`, `ctxSwitchOptions()` (HTML <option>s for #ctxSwitch).
- Styling: use existing classes (card, sitecard, chip, pill, kv, small, muted, btnrow) plus new .tiles/.tile/.tree/.kb/.scope-pill in p1_head.html.

p4_ui.js responsibilities (HOOKS)
- Load/migrate per above; `greet()` -> `opening()`; first run (no S.workspace.bucket) -> `startScreen()`; header "Start" button -> opening chips;
  #ctxSwitch change sets APP.clientId/projectId/searchId and re-renders.
- Tabs: add "workspace" (paneTree) first after assistant; "projects" tab uses paneProject cards with client pills and Due soon; pane click handler
  dispatches data-open-client/project/search to `openRecord(kind,id)` (declare in p4: renders paneClient/paneProject HTML into the drawer).
- `logEvent(who, what, subjects, scope="internal", section="History")` now delegates to kbAppend; existing two-argument calls keep working.
- handle(t): before compiling a search, an intent table: setup-client / start-project / just-look / bring-data chips and phrases; promotion
  ("make this a project for X", "save these for X and Y", "file this under X"); tie ("this is for X too"); thread queries ("what did X say about Y");
  due ("what is due"); site-first (PIN pattern \d{4}-\d{2}-\d{4} or \d{8,11}, or an address -> geocode -> findByPins/evaluate ad hoc -> scoreSiteForAll
  card). `APP.flow` scripted state machines: setup-client (name -> asset chips -> area chips -> confirm card), start-project (name required ->
  client chips multi-select incl. "new client" -> site by PIN/address optional -> stage chips), while a flow is active free text answers its step.
- runScreen: `const q=recordSearch(run,spec)`; results and ranked lists read from currentSearch(); tracked lists from trackedPids(); openSite reads
  S.sites via siteForPid for KB block, "Considered in N projects", chips "Save for [client]", "Start a project here", "Ask the owner" (-> threadComposer).
- buildPackage/packagePlan: the package becomes an Artefact (S.artefacts) and "send" opens a thread via openThread with artefactId; external ->
  awaiting approval card with data-c="thread-approve".
- Import pane: file input + drop zone accepting .csv,.xlsx,.json,.txt,.kml,.geojson and paste; for each file read text (xlsx via loadSheetJS when
  available) -> classifyText -> proposeTree -> importProposalCard in the chat and in the pane; answers -> applyImport; "Undo import" per job.
- Guided demo: step 0 calls seedDemoOrg(); reset clears v2 and v1.
- Keep all existing harness-visible behaviours (status box, data badge, package, settings) working.
