# Land Logic: who it is for, one model for all of them, and how to catch them nimbly

Market: Charlotte / Lake Norman, NC first. Product: AI-centric, map-centric land and site platform, seats sold in tiers.
Governing rule (founder's correction, see USER_REQUEST.md): the entity is **clients**, one word, one table, with a single
**internal / external** flag. No "party" entity, no "who is this land for" slot, no persona vocabulary switching. Setup
opens with one screen, "What best describes you?", seven tiles plus "Something else". Everything below is written to that rule.

---

## 1. One `clients` table covers everyone

### 1.1 The rule in one paragraph

A workspace is the paying account. Inside it: **Clients -> Projects -> Sites**, plus Parcels under Sites (a site is often two
or three PINs) and a Criteria profile attached to a project. A client row has `name`, `kind` (internal | external) and a
knowledge base. That is the entire model. A brokerage has external clients. A self-storage operator sourcing for itself has one
internal client row named after the company. A landowner has one internal client row named after the family or LLC. The
project and site layers are identical in all three cases, which is why the import engine, the map, the packages and the
knowledge base never need to know which kind of customer they are serving.

Why one flag is enough: the only places internal vs external changes behaviour are (a) the default label on the Start screen
("Add a client" vs "New project"), (b) whether the client picker is shown when creating a project (hidden when the workspace has
exactly one internal client), and (c) which package templates are offered (board / REC / land committee for internal, OM /
client package for external). Everything else, including multi-client projects, works the same.

Things the three hierarchies were missing (keep them, but under the same three nouns, not as new top-level entities):

| Need | Where it lives | Why not a new entity |
|---|---|---|
| Program or rollout ("12 Charlotte stores by 2027") | A project with a target date and a count; child projects optional | A program is a project with children; same funnel view |
| Prototype / site criteria (acreage, frontage, AADT, access, zoning, utilities, demographics) | `criteria` profile on the project, cloneable, library of starter profiles | It is what makes "freestyle site selection" useful on day one |
| Parcel vs site | `parcels` under a site, each with owner, option status, constraints | Assemblages are routine for industrial, data center, multifamily, builders |
| Deal (LOI, PSA, option, ground lease, contingency dates) | Fields and dated events on the site | Alerts come from site events, no separate pipeline object |
| Landowner outreach (letters, calls, visits) | Communications on the parcel, with contact | Homebuilders, solar, towers, industrial all need it; it is comms, not a CRM |
| Jurisdiction rules (allowed use, permit steps, shot clocks) | Shared reference data, improved centrally, read by every site | Not customer data at all |
| Approval step (REC, land committee, board, council) | A project stage with a package export | A stage, not an entity |
| Confidential code names (Project Falcon) | `display_name` plus `restricted` flag on client or project | EDCs, data centers and brokers hide the end user; a flag, not a model |

Knowledge bases attach to client, project, site and parcel and inherit downward: a note on a client is visible from every
project and site under it; a jurisdiction rule change propagates to every site in that jurisdiction.

### 1.2 Three worked examples, identical underneath

**A. Brokerage packaging land for a grocer, three banks and a storage buyer (external clients).**

```
Workspace: Lake Norman Land Advisors            bucket = broker_advisor, default client kind = external
  Clients
    Publix (external)                            KB: prototype sheet, REC dates, tenant-rep contact
      Project: Publix Lake Norman 2027           criteria = grocer (8-12 ac, 400' frontage, signalized, 25k+ AADT)
        Site: NC-73 x Beatties Ford (2 parcels)  LOI 2026-02-14, DD 60 days, REC 2026-03-10
        Site: Mooresville Brawley School Rd
    Truist (external)                            Project: Truist Huntersville pad     criteria = bank
    Sharonview FCU (external)                    Project: Sharonview Fort Mill pad   criteria = bank
    Morningstar Storage (external)               Project: Morningstar Denver NC      criteria = storage
  Shared pursuit list: one site can sit in two projects (the same pad shopped to Truist and a QSR); the
  per-client share link only shows that client's project, so interest never leaks across clients.
```

**B. Self-storage operator sourcing for itself (one internal client).**

```
Workspace: Go Store It                           bucket = self_sourcing, default client kind = internal
  Clients
    Go Store It (internal, auto-created at setup, never shown as a form)
      Project: 2027 Charlotte infill program     criteria = storage (3-5 ac, 25k+ AADT, <6 sf/capita in 3 mi)
        Site: Statesville Rd north of I-485      parcels x2, feasibility PDF, LOI, special-use permit path
        Site: Indian Land SC-160
      Project: Capital partner review            same sites, stage = investor memo
  Because there is one internal client, the client picker is hidden; "New project" is the first button.
  If the operator later takes a third-party management or JV deal, they add "Madison Capital (external)"
  and attach the project to both clients. Nothing else changes.
```

**C. Landowner packaging their own 120 acres on NC-150 near Sherrills Ford (one internal client).**

```
Workspace: Hager Family Farm LLC                 bucket = landowner_seller, default client kind = internal
  Clients
    Hager Family Farm LLC (internal, auto-created)
      Project: Sell or option the NC-150 tract    criteria = none (sell-side: "who would buy this")
        Site: NC-150 tract (3 PINs)              deed, plat, PUV status, unsolicited builder letter
          Outputs: land potential one-pager, buyer-type match (builder 50' lots, storage pad, c-store corner),
                   shareable read-only link for a broker or attorney, opt-in referral to a broker on the platform.
  The farm is the client because the farm's interest is what the project serves. Buyers who make offers are
  communications and contacts on the site, not clients.
```

### 1.3 Vocabulary: the label does not switch; the assistant understands synonyms

The UI says **Clients**, **Projects**, **Sites** for every bucket. Changing the noun per persona was rejected as verbosity
that fights nimbleness. Two things make this comfortable for self-sourcing customers without a vocabulary switch:

- When the workspace has one internal client, the Clients tab is collapsed to a single row and the navigation opens on
  Projects. The word "client" appears once, in Settings.
- The assistant and the importer accept the customer's own words as synonyms when reading their data or their prompts:
  "brand", "banner", "concept" (retail, QSR), "division" (homebuilder), "business unit", "fund" or "LP" (developer, capital),
  "program" or "rollout" (retail, bank, EV), "department" (public agency), "prospect" or "Project [code name]" (EDC). A column
  of brand names in an uploaded tracker becomes client rows (internal if the names match the workspace company, external
  otherwise); a column of store numbers or program names becomes projects. The stored noun is still `clients`.

---

## 2. Segment table

Default client kind per bucket: broker/advisor = external; self-sourcing operator = internal; developer/builder = internal
(capital partners optional external); landowner/seller = internal; investor/lender = external (sponsors) or internal (own
fund); engineer/planner/consultant = external; public agency/EDC = internal (department) with external prospects under code
names.

### 2a. Who, job, data, systems

| Segment | Who the land is for (client kind) | Day-one job | Data they bring | Systems today |
|---|---|---|---|---|
| Land brokers and commercial land teams (first prospect) | Several external clients at once (grocer, banks, storage); sellers under listing | Ingest a parcel list (PINs, KMZ, LandVision CSV), score against each client's criteria, export OM / tour book, track LOI and DD per site | Pursuit lists, OMs, comps, LOIs, client criteria sheets, county GIS downloads, NCDOT AADT | CoStar, LoopNet, Crexi, LandVision, Buildout, Excel, Google Earth, Outlook |
| Tenant-rep and net lease brokers | External tenants and their REC; BTS developer as second client | Per-tenant pipeline across the MSA, REC package on deadline, no cross-tenant visibility | Prototype sheets, trade areas, void analyses, Placer exports, REC decks | Placer, Esri BA, SiteZeus, Buxton, Salesforce, PowerPoint, tenant portals |
| Self-sourcing retailers and grocers (Publix, Harris Teeter, Lidl, Aldi, Food Lion, Lowe's, Dollar General) | Internal: the banner's new-store program | Import store list and competitors, load prototype, ranked Charlotte parcels with AADT, access, UDO use check, REC package in their template | Excel pipeline with REC dates, prototype sheet, store list, broker submittals, Placer and Esri PDFs | Excel, SharePoint, Tango or Lucernex (large), SiteZeus, Placer, CoStar, tenant-rep emails |
| Banks and credit unions (Truist, Chase de novos, Sharonview, Truliant, SECU) | Internal: the branch network; CU board is the approver | Upload branches, competitors (FDIC SOD) and aggregated member heat map; gap map; bank pad match; CRA/LMI overlay; board packet | Branch list with deposits, competitor list, pad criteria, consultant studies, lease expirations | Excel, S&P Capital IQ, FDIC SOD, Esri, Salesforce, consultants (Bancography, DBSI) |
| Self-storage operators and developers (Morningstar, Go Store It, 10 Federal, REITs) | Internal; often a JV so a project may carry an external capital partner too | Supply per capita per candidate parcel from their Radius+/StorTrack export; 3-5 ac visible parcels; by-right vs SUP by district; competitor filing watch | Feasibility model, criteria sheet, competitor pipeline exports, LOIs, zoning research | Excel, Radius+, StorTrack, Yardi Matrix, CoStar, LandVision, Dealpath (large) |
| QSR brands and multi-unit franchisees (Chick-fil-A, Bojangles, Cook Out, Raising Cane's, Dutch Bros, Tacala) | Internal (franchisor) and external (franchisee), both on one site with an approval step | Territory polygon and protected radii, pad match with access type and AM/PM side, franchisor submittal form filled from the parcel | Development agreement, prototype, submittal form, Placer, unit sales, LOIs | SiteZeus, Placer, Tango, FranConnect; franchisee: Excel, Google Maps, broker |
| Car wash and quick auto (Autobell, Take 5, Sam's Xpress, Tidal Wave, ModWash) | Internal, PE-backed growth mandate | 1-1.5 ac, 150' frontage, 30k+ AADT, competitor count in 3 mi, conditional-use check, Charlotte Water availability, competitor permit alerts | Prototype, competitor map, Placer, LOIs, utility inquiries, dispositions list | Excel, SiteZeus, Placer, CoStar, Smartsheet, Procore |
| Medical, dental, urgent care, vet (Atrium, Novant, Heartland, Aspen, FastMed, NVA, Flagship MOB) | Internal provider; MOB developer has the system as external tenant-client | 10-15 min drive-time service areas, aggregated patient-origin heat map (no PHI), competitor clinics, pads plus inline inventory, parking ratio, exec memo | Patient origin by ZIP, recruitment plans, competitor lists, prototype, lease expirations | Esri, Placer, Stratasan, Epic exports, CoStar, Tango at large DSOs |
| Industrial users, developers, IOS (Beacon, Childress Klein, Crescent, Scannell, Alterra) | Internal developer or user; EDC prospects under code names | Assemblage, net developable acres after FEMA, NWI, SWIM buffers, slope; interchange, rail, utility distance; ML/I-1 check; RFI packet | Network model targets, building spec, Phase I, wetlands, surveys, KMZ, EDC inventories | ArcGIS, CoStar, LandVision, Dealpath, Salesforce, EDPNC and Duke databases |
| Multifamily and BTR developers (Crescent, Northwood Ravin, Grubb, Greystar, Quinn, Laurel Street) | Internal; GP/LP partner as external client on the same project | UDO district filter (by-right vs conditional), unit yield from net acres after tree save and buffers, competing rezoning petitions, rent comps, investor memo | Back-of-envelope Excel, rent comps, zoning memos, sewer allocation letters, LOIs/PSAs, DD checklists | Excel, Argus, CoStar, RealPage, Dealpath, Northspyre, Polaris 3G, broker KMZ |
| Homebuilders and lot developers (Eastwood, True, Niblock, Classica, Lennar and DR Horton divisions, Forestar) | Internal division; lot developer carries builders as external clients | Import land tracker column for column, filter 10-300 ac by sewer proximity, zoning density, school zones, net acres and lot yield by product, landowner letters logged on parcels, land committee memo | Excel land tracker, feasibility model, Zonda data, sewer and school info, soils, landowner mailer lists | Excel (heavy), Zonda, LandVision, ArcGIS, Google Earth KMZ, Smartsheet, SharePoint |
| Land bankers and land investors (Walton, Forestar, regional lot developers) | Internal (own underwriting) with builders as external clients via takedowns | Portfolio of optioned tracts through entitlement stages, lot yield and residual, takedown and option critical dates | Option agreements, concept plans, pro formas, sewer allocation letters, Zonda | Excel, Argus Developer, Northspyre, Dealpath, Juniper Square |
| Build-to-suit and merchant developers (Collett, Childress Klein, Crescent, regional c-store BTS shops) | Internal developer; credit tenant, lender and equity as external clients | Per-site DD checklist with document slots, critical-date engine tied to PSA, IC memo and lender package | PSAs, DD checklists, Phase I, geotech, ALTA, title, TIS, rezoning petitions, IC memos | Dealpath, Northspyre, Procore, Argus, Excel, Box, Accela |
| Landowners, farmers, family land trusts (Lincoln, Iredell, Catawba corridors) | Internal: themselves | Enter PINs, get a plain-language land potential summary (zoning, Place Type, sewer and water nearby, flood, buffers, frontage, comps, likely buyer types), one-page package to hand to a broker | Deed, plat, tax card, perc test, PUV enrollment, builder offer letters | Paper folders, county GIS site, Google Earth, a lawyer and a CPA |
| Solar and BESS developers (Pine Gate, Strata, Birdseye, Geenex, Narenco) | Internal developer or SPV; landowners are contacts, utility is the buyer | Buildable-acre screen with county setbacks, line and substation distance, county ordinance rules, landowner outreach on parcels, option tracker, KMZ in/out | Transmission layers, queue spreadsheets, landowner lists and response logs, option templates, Transect reports | ArcGIS, Excel, Paces, LandGate, Transect, Regrid, HubSpot |
| Data center developers and land aggregators (Tract, QTS, Compass, brokers along 230/500 kV) | Internal under code name; land brokers hold assemblages for an unnamed end user | 200-800 ac assemblage with per-parcel option status, transmission and fiber proximity, by-right heavy industrial by county, opposition watch | Substation maps, load letters, fiber routes, ownership lists, options | ArcGIS, Regrid, LandGate, Velocity Suite, Dealpath |
| Cell tower site acquisition (towercos, carriers, SAC Wireless, Md7) | External: tower company or carrier; specialists are contractors | Import RF search ring KMZ, in-ring parcels filtered by wireless rules, existing towers (FCC ASR), landowner log, SCIP export, shot clock | Search rings, A/B/C lists, lease terms, zoning research, TOWAIR | Siterra, Sitetracker, Excel, Google Earth, FCC ASR |
| EV charging and fuel/c-store (Ionna, EVgo, Sheetz, Wawa, QuikTrip, Buc-ee's) | Internal network or chain; host retailer as an external client on host-site projects | Interchange and NEVI corridor filter, AADT and access, hosting-capacity overlay, AFDC competitor layer, fuel/EV use check, UST flags, export to Salesforce/Sitetracker | AADT, interchange lists, host lease terms, charger maps, NCDOT permits, Phase I/II | Salesforce, Sitetracker, ArcGIS, Placer, Kalibrate, Buxton |
| Churches, schools, childcare (Elevation, CMS, charters, Primrose and Goddard franchisees) | Internal institution; childcare franchisor as external approver | Aggregated household heat map and centroid, parcel match by acreage, sewer vs septic, frontage and allowed use, one-page committee report, permit steps | Household addresses, enrollment projections, acreage standards, franchisor criteria | Excel, Google Maps, Planning Center, county GIS, demographers |
| Economic development organizations (Lake Norman EDC, Cabarrus EDC, Iredell EDC, Charlotte Regional Business Alliance, EDPNC) | Internal (the EDC and member towns); prospects as external clients under code names | Site inventory with utility attributes, RFI PDF in, matching sites and draft response out in 48-72 hours, certified-site readiness scorecard | Inventory exports, certified-site DD, incentives, prospect pipelines, Duke readiness reports | EDPNC database, GIS Planning, LOIS, Salesforce, Executive Pulse, Excel, Word RFI templates |
| Municipalities and public agencies (City of Charlotte Real Estate, Mecklenburg Parks, Charlotte Water, Charlotte Fire, CATS, Lake Norman towns) | Internal department; council or commission approves | Facilities upload and service-gap map, parcel filter by ownership class and tax status, CIP-linked projects, appraisal/offer/closing timeline, agenda-ready PDF, GeoJSON back to ArcGIS | CIP, facility lists, level-of-service standards, acquisition policies, bond lists | ArcGIS Enterprise, Excel, Munis, Accela, Laserfiche, Smartsheet |
| Engineers, planners, land-use attorneys, environmental consultants (Kimley-Horn, LandDesign, McAdams, Bohler, Robinson Bradshaw) | External: their developer or builder client; they upload into someone else's site | View, comment and upload deliverables (sketch plan, wetlands JD, TIS, Phase I) into the client's site record; run feasibility screens for prospects | Deliverables, jurisdiction knowledge, permit timelines | AutoCAD/Civil 3D, ArcGIS, Bluebeam, Deltek, email |

### 2b. Trigger, willingness to pay, minimal features, risk

| Segment | Buying trigger | Willingness to pay | Minimal feature set (beyond the shared engine) | Risk and mitigation |
|---|---|---|---|---|
| Land brokers | New multi-site mandate; OM took two weeks; junior broker left with the spreadsheet | $100-300/seat/mo, 1-5 seats; $500-1,500/mo for a white-label client portal | Multi-client visibility walls; parcel-first ingestion; criteria scoring per client; OM/KMZ export; LOI/DD tracker; free client portal link | Protective of off-market intel: per-user ownership, explicit confidentiality; low base plus active-project add-on so quiet quarters do not churn |
| Tenant-rep and net lease | New tenant program in the Carolinas; REC cadence | $150-400/seat/mo | Reusable criteria across projects; pipeline per tenant with REC stage; REC package assembler; audit log | Placer/Esri incumbents: import their outputs; export in the tenant portal's format |
| Self-sourcing retailers | Market entry (Publix, Wegmans), store-count target, new prototype, REC deadline with 30 submittals in email | $150-400/seat/mo; 3-8 seats $10-40k/yr; do not chase Tango replacement | Prototype match; own-store and competitor distance fields; AADT, access, frontage; UDO use check; forward-to-ingest; REC export in their template | Confidential sales data, slow enterprise: target regional RE managers and mid-size chains; be the map, pipeline and package layer |
| Banks and CUs | Entering the growth ring, consolidation with relocation, lease expiration, CU field-of-membership expansion | CU $3-15k/yr; regional bank $10-50k/yr; money-center via the broker | Branch and competitor upload; gap map; bank pad match; CRA/LMI overlay; side-by-side pads; board packet; aggregated-only address upload | Compliance reviews: broker channel first, aggregation-only, SOC 2 on roadmap, flat annual pricing for CUs |
| Self-storage | Supply gap, competitor rezoning petition, fund deployment deadline, ordinance change | $200-500/seat/mo, 2-4 seats | Supply per capita per parcel from uploaded list; competitor filing watch; storage use check by district; 3-5 ac match; LOI timeline | Radius+/StorTrack own supply data: import, do not compete; sector cooled, so lead with entitlement tracking |
| QSR and franchisees | Signed development agreement with default dates, drive-thru-only prototype, territory opening | Franchisee $100-300/mo; franchisor $20-60k/yr and sponsor of franchisee seats | Territory and protected-radius map; pad match with access type; submittal export in the brand's form; shared project with approve/reject | Franchisees inconsistent, franchisors have forecasting: sell the submittal layer; get Bojangles, Cook Out, Autobell to designate it |
| Car wash and quick auto | PE mandate, saturation, town restrictions, competitor permit on a watched corner | $200-500/seat/mo, 3-8 seats; small operators $100-200/mo | Competitor density; car-wash use check with recent restrictions; utility flags; frontage, depth, corner detection; pipeline with dispositions | Sector overbuilt 2024-26: portfolio and disposition views and alerts that are useful when not building |
| Medical, dental, vet | Hired physician needs a site in six months, Atrium vs Novant race into Huntersville and Mooresville, DSO growth plan | DSO/urgent care/vet $10-40k/yr; health systems later; practice $100-300/mo | Drive-time service area with aggregated patient origin; competitor clinics; pads plus inline inventory; parking and use check; exec memo | HIPAA posture and long cycles: enter via DSOs, urgent care, vet, PT, MOB developers; publish "we never store PHI" |
| Industrial and IOS | New node in the network model, rail or power need, EDC RFI due in 10 days | Developers $300-600/seat/mo; EDCs $5-20k/yr | Assemblage with net acres after constraints; interchange, rail, utility distance; ML/I-1 check; RFI packet; code-name projects | Brokers and EDCs run ArcGIS already: start with local developers and EDCs needing fast RFI turnaround |
| Multifamily and BTR | Capital with deployment deadline, UDO amendments, Red Line to Lake Norman, broker OM, LIHTC cycle | $300-700/seat/mo, 3-10 seats; institutions keep Dealpath and add Land Logic for sourcing | Zoning filter with by-right vs rezoning flag; unit yield; rezoning petition tracker; rent comp upload; DD checklist with contingency alerts; investor memo | CoStar/Dealpath incumbency: sell sourcing and entitlement tracking, import their Excel as is |
| Homebuilders and lot developers | Lot supply under 2-3 years, new sewer line or pump station in Union or Iredell, corporate push into Lake Norman, land committee date | $300-600/seat/mo, 4-10 seats; division under ~$25k/yr without corporate IT; local builder $5-15k/yr | Tracker import preserving columns; sewer-proximity filter from uploaded lines; lot yield by product; landowner outreach log with mail merge; LOI/DD/closing alerts; committee memo; competitor plat tracker | Deeply Excel-embedded: never ask them to abandon Excel; import and sync; start with Charlotte-HQ private builders |
| Land bankers | New builder program, capital raise reporting, missed option deadline, sewer moratorium | $300-800/seat/mo, 3-15 seats | Portfolio view by entitlement stage with dollars at risk; county process templates; takedown and option calendar; investor and builder read-only portal | They trust their Excel model: import, do not replace; differentiate on map plus jurisdiction templates |
| BTS and merchant developers | Missed critical date that cost earnest money, new tenant program, headcount growth, lender wants a standard DD package | $200-600/seat/mo, 3-20 seats, or $500-2,000 per active project | DD checklist with document slots and consultant assignment; critical-date engine from PSA terms; consultant portal; IC memo export; natural-language query over sites and documents | Dealpath/Northspyre at large shops: mid-size is the opening; scanned PDF ingestion quality is the demo |
| Landowners | Estate event, sewer extension or STIP road project, neighbor's rezoning sign, unsolicited offer, revaluation | $0-30/mo; $300-2,500 one-time report; referral revenue to brokers | Single-parcel entry; document drop; "who would buy this"; shareable read-only package; opt-in broker referral | Low WTP and a legal-advice line: informational labels; free tier as lead engine for broker and attorney partners |
| Solar and BESS | Duke procurement cycles, interconnection windows, tax-credit deadlines, county moratoria | $30-120k/yr established; $500-1,000/seat/mo smaller | Buildable-acre screen with county setbacks; line and substation proximity; county ordinance rules; landowner outreach on parcels; option tracker; KMZ in/out | Paces, Anderson Optimization, LandGate and gated utility data: position as outreach and permitting layer on the shared parcel engine |
| Data centers | Substation or 230 kV capacity announcement, landowner option, county incentive change | $50-250k/yr enterprise when it fits; brokers and consultants $500-1,000/seat/mo | Assemblage with option status per parcel; transmission, substation and fiber layers; by-right check by county; opposition watch; code names | Gated utility data, outlying counties, specialized incumbents: opportunistic through brokers and tract developers already on the platform |
| Cell towers | Carrier build programs, ordinance updates, coverage gaps on I-77 corridors | $50-150 per SCIP; specialists $100-200/seat/mo | Search ring import; wireless zoning filter; tower layer; landowner log; SCIP export; shot-clock timeline | Siterra/Sitetracker locked: sell per-site to site acquisition firms; near-zero marginal build |
| EV and fuel/c-store | NEVI deadlines, Duke make-ready windows, c-store expansion into Charlotte, interchange improvements | EV networks $20-80k/yr if it feeds Salesforce/Sitetracker; c-store teams $20-50k/yr; small operators $200/mo | Corridor filter and NEVI flag; AADT and access; hosting-capacity overlay; AFDC layer; fuel/EV use check with UST flags; CRM export | Salesforce/Sitetracker centric: export to their CRM, do not replace |
| Churches, schools, childcare | Attendance above 80 percent of seats, overcrowding, bond passage, lease ending, franchisor approval | $0-100/mo or $99-499 per report; districts $10-30k/yr; franchisor-sponsored seats | Aggregated heat map and centroid; parcel match by acreage, sewer/septic, frontage and use; one-page report; permit checklist | Tiny episodic budgets: free tier and pay-per-report; reach via church brokers and franchisors |
| EDCs | RFI with a 48-hour deadline on a Friday, Duke Site Readiness cohort, board pressure on inventory | $5-25k/yr per organization through annual budget or grant | Inventory ingestion from EDPNC/LOIS exports; RFI ingestion and auto-match; readiness scorecard; code-named workspaces with NDA sharing; public site portal | Already pay GIS Planning or LOIS: enter as RFI and readiness layer, not system of record; public-records separation from private broker data |
| Municipalities | Bond passage, CIP cycle (July 1), fire response gaps from Huntersville and Mooresville growth, transit referendum, grant deadlines | $5-30k/yr under informal procurement; EDC-brokered | Service-gap map with isochrones; ownership-class filter; CIP-linked projects; appraisal/offer/closing timeline; agenda PDF and GeoJSON export | Slow procurement, records retention, they own ArcGIS: Lake Norman towns first, Charlotte later via the EDC |
| Engineers, planners, attorneys | Their client invites them; repeat developer relationships | Free as portal users; $100-200/seat/mo for their own feasibility screens | Free consultant seat on the client's site; upload slots; jurisdiction knowledge they can correct | They will not pay to populate someone else's system: free seat, credit their uploads, let them bring the next client |

---

## 3. Entry pathway: one screen catches all of them

Setup is one screen. No "who is this land for" question, no internal/external question; the bucket implies both.

**Screen 1: "What best describes you?"** Seven tiles plus "Something else" (one free-text line mapped to the nearest bucket).

| Tile | `settings.bucket` | Default client kind | Starter criteria loaded | Pathway that opens first | Records created silently |
|---|---|---|---|---|---|
| Broker or advisor | `broker_advisor` | external | grocer, bank, storage, qsr, multifamily, industrial | Clients (add your first client, or import a tracker) | Workspace only; first client created from import or first prompt |
| Retailer, bank, operator or franchise sourcing its own sites | `self_sourcing` | internal | grocer, bank, storage, qsr, car wash, medical, c-store | Projects ("New project" opens on a criteria picker) | One internal client named after the workspace company |
| Developer or builder | `developer_builder` | internal | multifamily, BTR, 50'/60' lot subdivision, industrial, storage, senior | Projects, with "Import land tracker" offered first | One internal client named after the company; capital partners added as external when a tracker column shows them |
| Landowner or seller | `landowner_seller` | internal | none; sell-side buyer-type match instead | Site ("Enter your PIN or address") | One internal client named after the person or LLC; one project "My land"; a site from the PIN |
| Investor or lender | `investor_lender` | external (sponsors) or internal (own fund) | multifamily, industrial, storage | Projects (portfolio view) | One internal client named after the fund; sponsors become external clients as they appear |
| Engineer, planner or consultant | `consultant` | external | all, read-only screening profiles | Clients (usually arrives by invitation, lands in the client's site) | Workspace only; if invited, no workspace, just a free seat on the inviter's project |
| Public agency or economic development | `public_edc` | internal (department) with code-name prospects | fire station, park, industrial 20-100 ac, certified site | Projects (service-gap or inventory import) | One internal client named after the agency or EDC; prospects added as external clients with `restricted` set |
| Something else | nearest of the seven by keyword | per mapped bucket | per mapped bucket | per mapped bucket | as mapped |

Inference rule: if the person has already said who they are (the sign-up email domain matches a known company type, the first
prompt says "we are a storage developer", or the uploaded tracker has a store-number column), the screen is pre-selected and shows
"Looks like you source sites for your own company. Change?" with one tap to switch. The bucket is one field, editable later in
Settings. Changing it never deletes data; it only changes defaults.

**Screen 2 is the product, not a form.** After the tile, the person is on the map in one of three states, matching the founder's
three pathways:

1. **Build a client portfolio** (default for brokers and consultants): "Add a client" is a single name field plus an optional
   drop zone. The client KB starts from whatever is dropped (criteria sheet, past OM, email thread).
2. **Go to projects** (default for self-sourcing, developers, investors, agencies): "New project" asks for a name and a criteria
   profile (prefilled from the bucket), then opens the search. Every project has a name; the client picker only appears when the
   workspace has more than one client.
3. **Freestyle site** (default for landowners, available to all as "Just look at a site"): paste a PIN, an address or drop a
   KMZ. The site has no parent until the person attaches it to a project or client later; the assistant offers to attach it
   when the person references a client or project in conversation.

Any project can be attached to one or several clients at any time (JV, franchisor plus franchisee, lot developer with three
builders, one pad shopped to a bank and a QSR). Re-parenting is a drag or a sentence.

**Import does the rest.** Dropping an Excel tracker, a KMZ, a folder of broker PDFs or a forwarded email runs the same mapping
review: "I found 14 clients, 31 projects and 212 sites. The 'Builder' column looks like clients (external). The 'Community'
column looks like projects. Confirm?" The bucket decides the default kind for any client column whose values match the workspace
company (internal) or not (external). Two to three prompts, not a form.

---

## 4. Nimble tactics, wedge segments, what not to build, sequence

### 4.1 Tactics ranked by impact over cost

| Rank | Tactic | Why it catches many customers | Cost |
|---|---|---|---|
| 1 | Ship a library of 20 use-type criteria profiles with Charlotte-region defaults (bank pad, QSR drive-thru, car wash, small-format grocer, storage, dental/urgent care, childcare, church, industrial 20-100 ac, data center 200+ ac, garden multifamily, BTR, 50'/60' lots, senior living, c-store/fuel, DCFC host, 5 MW solar, BESS, tower lease area, fire station) | The one artifact every bucket uses without a client form; any visitor picks a profile and sees matching Lake Norman parcels in under a minute | Low-medium: 2-3 weeks of content on the existing match engine |
| 2 | Forward-to-ingest and tracker import: a workspace email address and drop zone that turns OMs, KMZ, Excel, PDFs and screenshots into clients, projects, sites and parcels after one confirmation; Excel tracker imported column for column and kept syncable | Every segment lives in broker email plus Excel; moving off the old system on day one and catching customers without re-keying are the same feature | Medium: the extraction pipeline is already required; add mailbox and mapping review |
| 3 | Two-sided seat conversion: a broker or consultant invites the occupier or developer as a free guest seat on a project; the guest sees map, packages and comms, and converts to a paid workspace with the data already in place (the external client row becomes the new workspace's internal client) | The first prospect already serves a grocer, banks and storage buyers; every brokerage becomes distribution into the demand side | Low: a seat type and a workspace-split action |
| 4 | Sell the package, not the platform, to low-volume buyers: pay-per-site packages ($99-499) in REC, board, land committee, SCIP and RFI formats; free Scout tier (1 project, 10 sites) | Churches, franchisees, CUs, tower crews and small-town staff buy outputs on a card; each package carries the brand into the committee that approves it | Low: pricing and export templates |
| 5 | Weekly "Charlotte / Lake Norman land moves" email from public rezoning petitions, recorded plats, permit filings, segmented by use type, with one-click "watch this corner" that requires a free account | Every segment watches competitor filings on its corners; seeds the jurisdiction KB and the rezoning tracker | Low-medium: scrapers for Charlotte, Mecklenburg and the Lake Norman towns, then maintenance |
| 6 | Encode jurisdiction rules once (Charlotte UDO, Huntersville, Cornelius, Davidson, Mooresville, Matthews, Mint Hill, surrounding counties) as a shared allowed / conditional / rezoning rule base per use type | Zoning feasibility is the first question in every segment and the most expensive to answer by hand; compounds as users correct it | Medium: 3-4 weeks of ordinance reading for the first eight jurisdictions |
| 7 | Franchisor and EDC sponsorship: two or three Charlotte-HQ franchisors (Bojangles, Autobell, Cook Out, Sam's Xpress) and two EDCs (Lake Norman EDC, Cabarrus EDC) designate Land Logic as the submittal or site-inventory tool and sponsor seats | One sponsor contract brings dozens of small accounts and standardizes the export; EDCs pull in industrial developers and towns | Low cash, medium founder time: 6-10 local meetings |
| 8 | Landowner outreach log on the parcel (letters, calls, visits, option status, mail merge) as one module | Homebuilders, solar, BESS, data centers, towers and industrial assemblers spend most land time on outreach; none of their tools do it well | Medium: contacts, activities, statuses on parcel; reuses communications |
| 9 | Export instead of migrate: CSV/Excel round-trip, KMZ, shapefile, GeoJSON, PDF/PPT, then Salesforce, HubSpot, Sitetracker connectors; promise "your data leaves in the format it arrived in" | Removes the adoption objection for teams that keep Excel, Dealpath, Salesforce or ArcGIS | Medium: files cheap; connectors 1-2 weeks each after the first ten customers |
| 10 | Five design partners, one per wedge segment, 90 days free for weekly feedback, their trackers as import test data and a referenceable case | Validates the clients model and importer on real messy data before pricing hardens | Low cash, high founder time |
| 11 | Show up where land people already are (ICSC Carolinas, HBA of Greater Charlotte, NAIOP Charlotte, ULI Charlotte, CRCBR, REBIC, Lake Norman Chamber) and demo a live criteria match on a corner the room knows | The buyer is one or two titled people with a local network; a match on a corner they recognise beats a deck | Low: memberships and a curated demo workspace |
| 12 | Segment landing pages that open the matching criteria profile on the map ("Find a bank pad in Lake Norman", "Lot supply for Union County builders", "Car wash sites Charlotte UDO allows") | Captures long-tail intent per use type and routes everyone into one engine; marketing looks vertical, product stays one | Low: a page per profile |

### 4.2 Wedge segments (first 12 months, in order)

1. **Land brokers and commercial land teams** (the first prospect): external clients, fastest to close, and the channel into
   every demand-side segment via guest seats.
2. **Homebuilders and lot developers, Charlotte-HQ private first** (Eastwood, True, Niblock, Classica, local Lake Norman and
   Union County lot developers): biggest local volume, Excel-plus-broker-email today, buy under corporate IT thresholds.
3. **Self-storage and car wash operators** (Morningstar, Go Store It, Autobell, Sam's Xpress): local HQs, corporate-card
   budgets, clean criteria, competitor-filing alerts they want even when not building.
4. **Multifamily and BTR developers** (regional shops, not institutions): highest seat price among local buyers, entitlement
   tracking is the pain.
5. **Credit unions and regional banks via the broker** (Sharonview, Truliant, Pinnacle, SouthState): low volume but board-ready
   packet demand and a warm path through the first prospect.
6. **Lake Norman towns and EDCs** (Lake Norman EDC, Cabarrus EDC, Huntersville, Mooresville): small, fast, local, and a route
   to industrial developers and later the City of Charlotte.

Later pulls, served through brokers and developers already on the platform, not sold directly in year one: hyperscale data
centers, money-center bank corporate RE, health systems, solar developers (rural counties), tower companies, EV networks.

### 4.3 What not to build yet

- No sales forecasting or demographics engine (SiteZeus, Placer, Esri, Buxton own it): import their PDFs and CSVs.
- No supply database for storage (Radius+, StorTrack) or lot data (Zonda): import exports.
- No proprietary power or fiber data (LandGate, Velocity Suite): public HIFLD plus uploads.
- No full CRM: contacts and communications on parcels and sites, exports to Salesforce and HubSpot.
- No construction PM (Procore, Northspyre): stop at permitting and delivery tracking, export the schedule.
- No SOC 2 or HIPAA programme before the first ten customers; publish the "aggregated uploads only, no PHI, no raw member
  addresses" stance and keep enterprise at arm's length through brokers.
- No persona-specific UI, nouns or schemas: one `clients` table, one flag, one bucket field, criteria profiles and export
  templates carry all the variation.

### 4.4 Sequence

**90 days**

- Weeks 1-2: `clients.kind` flag, `settings.bucket`, the seven-tile screen with inference, hidden client picker for
  single-internal-client workspaces. Starter profiles: grocer, bank, storage, QSR (exist), add multifamily, 50'/60' lots,
  industrial 20-100 ac, landowner sell-side.
- Weeks 2-5: Excel tracker import with column mapping review and round-trip export; KMZ and PDF drop into sites; forward-to-ingest
  mailbox.
- Weeks 3-6: Guest client seat and workspace split; per-client share links; package exports (client OM, REC, land committee
  memo, board packet, one-page landowner summary).
- Weeks 4-8: Jurisdiction rule base v1 for Charlotte UDO, Huntersville, Cornelius, Davidson, Mooresville for the first twelve
  use types; rezoning petition scraper and weekly email.
- Weeks 1-12: five design partners (one broker, one builder, one storage or car wash operator, one multifamily developer, one
  CU via the broker or one EDC); demos at HBA of Greater Charlotte and ICSC Carolinas.
- Day 90 target: ten paying workspaces, three from guest-seat conversions, 200 free Scout accounts from the weekly email.

**12 months**

- Months 4-6: landowner outreach log and mail merge on parcels; LOI/DD/closing alerts; competitor plat tracker; pay-per-package
  checkout; landing page per profile; Matthews, Mint Hill, Iredell, Cabarrus, Union, Lincoln, Gaston rules.
- Months 6-9: Salesforce, HubSpot and Sitetracker exports; EDC RFI responder and inventory import; franchisor submittal
  templates with two sponsor contracts; consultant free seats with upload slots.
- Months 9-12: assemblage and net-developable-acre engine (FEMA, NWI, SWIM buffers, slope) for industrial, multifamily and
  builder profiles; code-name restricted projects; SOC 2 readiness begun once a regional bank or health system asks.
- Month 12 target: 60-80 paying workspaces across the six wedges, three sponsor or EDC contracts, two enterprise pulls in
  progress through the broker channel.

---

## 5. Implications for the POC

**Start screen.** Replace any client intake form with the single "What best describes you?" screen (seven tiles plus "Something
else"). On selection, land the person directly in one of the three states: Clients (broker, consultant), Projects
(self-sourcing, developer, investor, agency), Site (landowner). Show a one-line banner "Looks like you source sites for your own
company. Change?" when the bucket was inferred. Keep "Just look at a site" visible for every bucket.

**Data model changes in the POC.** `clients[].kind: "internal" | "external"`, `settings.bucket`, `projects[].clientIds: []`
(many), `sites[].projectIds: []` (many, may be empty), `clients[].restricted` and `displayName` for code names. Auto-create one
internal client named after the workspace when the bucket defaults to internal; hide the client picker while there is exactly
one client.

**Criteria profiles to ship.** Existing: `grocer`, `bank`, `storage`, `qsr`. Add: `multifamily` (N2-A/N2-B/CAC by-right vs
conditional, units per net acre after tree save and SWIM buffers), `lots` (50'/60' lot subdivision, 10-300 ac, sewer proximity,
school zone, lot yield by product), `industrial` (20-100 ac, ML/I-1, interchange distance, net acres after FEMA/NWI/slope),
`landowner` (sell-side: no filter, returns zoning, Place Type, utilities nearby, frontage, buyer-type match and comps). Each
profile carries its own output template.

**Vocabulary.** No switch. Labels read Clients, Projects, Sites in every bucket. For single-internal-client workspaces, collapse
the Clients tab to one row and open on Projects. The assistant maps "brand", "banner", "concept", "division", "fund", "program",
"department", "prospect" to the right record type when reading prompts and imports, and says so in the confirmation
("I treated 'Division' as your client").

**Output adapters to demo.** Client package (broker, external): aerial, parcel facts, criteria score, trade area, comps, share
link. REC site submittal (grocer, QSR, car wash, internal). Board packet (bank, CU). Land committee memo (builder, multifamily)
with lot or unit yield and contingency dates. Investor memo (storage, multifamily) with the capital partner as a second client.
Landowner one-pager with buyer-type match and a read-only link. Excel round-trip of the land tracker. KMZ export of any project.

**Demo script in one sentence per bucket, on real Lake Norman parcels.** Broker: "Show the Truist pads and the Publix sites on
one map, then send the Publix package to Dana." Self-sourcing storage operator: "New project, storage profile, Statesville Rd
corridor, which parcels are by-right and under 6 sf per capita?" Builder: "Import this land tracker and flag every parcel within
1,500 feet of the new Union County sewer line." Landowner: "Here is PIN 00512345; what is this land worth to whom?"
