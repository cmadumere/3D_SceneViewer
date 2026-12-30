# Land Logic: how work is organised

Clients, projects, sites, and the layers around them. Implementation specification for the founder and the engineering team.

Status: design, ready to build against. Sources: the founder's request and corrections (USER_REQUEST.md), the proof of concept (`app/p4_ui.js`, `app/p3_domain.js`), the vision brief (sections 03, 04, 05, 07, 09), and the merged design review.

Rules this document obeys, because the founder set them:

1. The top level is **clients**: one word, one table, one flag (`internal`). A company sourcing land for itself is one internal client row named after the company. Nothing underneath changes.
2. Every **project** has a name. A project can be tied to any number of clients.
3. **Sites** have their own history, which outlives any project.
4. Setup is one screen ("What best describes you?") and one message with four chips. No "who is this land for" question, no "party" entity, no extra questions.
5. A person who knows nothing about the system can type one sentence or drop one file and get somewhere useful.

---

## 1. Hierarchies and why

### 1.1 The founder's three

| Level | Word the user sees | What it is | Why it is a level |
|---|---|---|---|
| 1 | Clients | The party the work is for. External (a grocer, a bank, a storage buyer) or internal (the user's own company). One row per client. The client's page is the "client portfolio". | Everything a broker does is for someone, and a company sourcing its own sites is still "for someone": itself. One table with one flag keeps both in the same word. |
| 2 | Projects | A named unit of work moving through the eight stages (Search, Intake, Evaluation, Selection, Preconstruction, Permitting, Construction, Delivery), or Paused or Dead. Zero, one or many sites. Zero, one or many clients. | The unit people ask about ("what's blocking the Statesville pad?"), the unit tasks hang off, and the unit that gets a name. |
| 3 | Sites | One or more parcels (or a portion of one) treated as one candidate. Owned by the workspace, existing once no matter how many projects consider it. | Land is reused: the corner rejected for the grocer in 2026 is shown to the bank in 2027. Its facts, visits and history must not be re-created. |

### 1.2 Additions (what the founder said he might be missing)

| Addition | Where it sits | Visible to the user? | Why it is needed |
|---|---|---|---|
| Workspace | Above clients | Only in Settings | The paying account and the multi-tenant boundary. Holds `settings.bucket`, seats, preferences and forked templates. One row; not a five-entity tenancy stack. |
| Searches | Beside projects | Yes, as "Searches" and "Unfiled search" | Freestyle work needs a home that is not a project, or the user is forced to name things before knowing what they have. Holds the spec, area, results and log so promotion is a move, not a re-run. Also where the site-first question lands ("here is a piece of land, who would want it?"). |
| Contacts | Cross-cutting | Yes, as "People" | A thread needs a recipient and a task needs an owner who may not hold a seat. One plain table, free-text title, optional link to a client. No role taxonomy. |
| Criteria profiles | Under client | As "the grocer's criteria"; the version number only on packages | A package must state what it was screened against, and "why 25,000 cars a day" must point at the email or decision that set it. Starters are chosen by the bucket, so setup asks nothing about them. |
| Threads | Under site and/or project | Yes, in the record and from any result | The founder's "communication path tied to that specific project or site": anchor, participants, channel, approval state, snapshot of what was sent, reply token for inbound mail. |
| Jurisdictions | Shared reference with its own KB | Yes, read-mostly | County and city process, durations, fees and contacts are the same for every workspace in Iredell County. This is where the product learns from delivery outcomes. Aggregated before anything crosses workspaces. |
| Knowledge layer (Facts, Events, Notes, each with a scope) | Under every level | As the "Knowledge" block on each record | Three record types and one roll-up rule implement every knowledge base the founder asked for. |
| Deals and critical dates | Under site and project | Yes (production); fields on the project in the POC | Banks and QSR pads ground-lease, storage buyers purchase, developers option. Dates with consequences are what brokers manage daily. |

### 1.3 Rejected

| Rejected | Why |
|---|---|
| Portfolio as a level between client and project | Forces a name before the user knows what they have and adds a word the founder did not ask for. "Client portfolio" is the client's page. Several lists per client are tags on projects ("Lake Norman list"); an enterprise programme ("2027 openings") is a tag or a parent project. Revisit only if a customer asks. |
| Party / PartyRole, "who is this land for" | Ruled out by the founder. Clients is one table with one boolean; Contacts is one table for people. |
| Engagement or fee modelling at setup | Violates the no-extra-questions rule. If needed later it is a field on the client, filled in when the user mentions it. |

### 1.4 The one rule that makes multi-client safe: scope

Every Fact, Event, Note, Thread, Document, Deal and Decision carries `scope`, one of:

| Scope | Meaning | Examples | Travels |
|---|---|---|---|
| `site` | True of the land regardless of who is looking | Acreage, zoning, owner of record, flood zone, traffic count, a survey | Up to every project containing the site and every client linked to those projects |
| `project` | About this piece of work | Schedule, tasks, shortlist order, the search that found the site | Stops at the project (and the project's team) |
| `client` | About one client's relationship to the land or the work | Offers, criteria, rejections and reasons, messages with that client | Only to that project and that one client |
| `internal` | The user's own notes | "Owner is difficult", fee thoughts | Never leaves the workspace's internal view |

Without this, the founder's own example (one corner shown to a bank and a storage buyer) leaks one client's price and rejection into the other's project and into the assistant's answers. Scope is a column from the first migration; retrofitting it means re-classifying history.

---

## 2. Entity model

### 2.1 Text ER diagram

```
                      ┌──────────────┐
                      │  Workspace   │ settings.bucket, seats, preferences, templates
                      └──────┬───────┘
          owns everything    │
   ┌──────────┬──────────────┼───────────────┬──────────────┬─────────────┐
   │          │              │               │              │             │
┌──▼───┐  ┌───▼────┐   ┌─────▼─────┐   ┌─────▼─────┐  ┌─────▼─────┐ ┌─────▼──────┐
│ User │  │ Client │   │  Project  │   │   Site    │  │  Search   │ │  Contact   │
│(seat)│  │internal│   │ name req. │   │ parcels[] │  │ unfiled   │ │ client_id? │
└──────┘  └──┬──┬──┘   └──┬──┬──┬──┘   └──┬──┬──┬──┘  │ container │ └─────┬──────┘
             │  │         │  │  │         │  │  │     └──┬──┬─────┘       │
             │  │  ProjectClient (M:N)    │  │  │        │  │             │
             │  └────────►│  │  │         │  │  │        │  │ project_id? / client_id?
             │   primary, conflict_ack    │  │  │        │  │ (set on promotion)
             │            │  │  └─────────┤  │  │        │  │
             │            │  │ ProjectSite (M:N): status, rank, score, decision
             │            │  │            │  │  │        │  │
     CriteriaProfile      │  Task         │  Parcel (reference, county record)
     versioned, per client│  (template)   │  │  │        │
             │            │               │  │  │        │
             └────────────┴───────────────┴──┴──┴────────┴────► Thread ── Message ── Artefact
                                          │  │                  scope, anchors: site/project/client
                                          │  │
                                          │  Deal (client-scoped; structure, terms) ── CriticalDate
                                          │
                                          Document (extracted fields → Facts)

   Knowledge substrate under every KB-bearing entity (Client, Project, Site, Jurisdiction, Workspace):
     Fact (append-only, provenance, scope) ── Event (every change, scope) ── Note (cited digest per section)

   Jurisdiction (shared reference, own KB) ◄── referenced by Site, Project, Task templates
   ImportJob ── stamps import_job_id + source row on every record it creates or updates
```

### 2.2 Entities

Every table carries `workspace_id`, `created_at`, `created_by`, `updated_at`. Only fields specific to the entity are listed. "KB" means the entity has Facts, Events and Notes of its own.

#### Workspace
The paying account. Hidden except in Settings.

| Field | Type | Notes |
|---|---|---|
| workspace_id | id | |
| name | text | Company name; used as the internal client's name |
| settings.bucket | enum | broker_advisor, own_sites, developer_builder, landowner_seller, investor_lender, engineer_planner, public_agency, other (+ free text) |
| plan_tier | enum | core, pro, enterprise |
| seats | int | |
| counties[] | text[] | Default geography |
| inbound_email_address | text | For forwarded mail (production) |
| reviewer_user_id | id | Default sign-off for zoning and permit statements |
| house_style | json | Package styling |

KB: preferences the user explicitly confirmed ("we always exclude floodplain"). Never inferred silently.

#### User
A seat holder. Roles: owner, editor, reviewer, viewer. Client staff and consultants are Contacts, not Users; they never consume a seat.

| Field | Notes |
|---|---|
| user_id, name, email, role | |
| default_view, voice_on, type_size | Accessibility preferences |

#### Client (level 1)
| Field | Type | Notes |
|---|---|---|
| client_id | id | |
| name | text | Required. A placeholder is fine ("a bank I can't name yet") |
| internal | bool | Default from `settings.bucket`: true for own_sites, developer_builder, landowner_seller, public_agency; false otherwise. Shown as a two-word toggle on the confirmation card; never asked as a question |
| asset_types[] | enum[] | grocery_anchor, bank_branch, self_storage, qsr_pad, other |
| counties[] / geography | text[] or geometry | |
| status | enum | prospect, active, dormant |
| primary_contact_id | id | nullable |
| preferred_output | enum | pdf, link, present_in_app |
| tags[] | text[] | Free labels; replaces Portfolio ("Lake Norman list") |
| code_name | text | nullable; production |

Relationships: M:N Project via ProjectClient; has Contacts, CriteriaProfiles, Threads, Deals. KB: brief, what they buy and reject and why, decision makers, packages sent and responses, project outcomes. Receives roll-ups only from items scoped `site` or scoped to this client.

#### Contact
| Field | Notes |
|---|---|
| contact_id, name, organisation, title, email, phone | title is free text |
| client_id | nullable; set when they work at a client |
| do_not_contact | bool; production, before any outreach feature |
| source | typed, imported (file + row), email |

No KB of its own; appears in the People section of the Client or Project KB it touches.

#### CriteriaProfile
The POC's `PROFILES[use]` made per client and versioned.

| Field | Notes |
|---|---|
| profile_id, client_id (nullable for workspace starters), asset_type, version | |
| criteria | `{field: {value, hard|soft, weight, source_fact_id}}`; fields are the POC's acresMin, acresMax, aadtMin, pop2Min/pop3Min, corner, floodExclude, wetlandMax, slopeMax, needsZoning, storagePerCapMax |
| exclusions[], narrative | |
| derived_from_profile_id | The starter it was forked from |
| status | assumed, agreed, retired |
| effective_from | |

A change creates a new version; the old one stays because packages pin it. Every change is an Event in the Client KB with the fact or decision that caused it.

#### Project (level 2)
| Field | Type | Notes |
|---|---|---|
| project_id | id | |
| name | text | Required |
| kind | enum | site_search, known_site, comparing_sites |
| stage | enum | 01_search … 08_delivery, dead, paused |
| target_date | date | nullable |
| jurisdiction_ids[] | id[] | |
| primary_site_id | id | nullable |
| source | json | `{kind: created|promoted|imported, search_id?, import_job_id?}` |
| template_id | id | nullable |
| float_weeks | int | computed |
| tags[] | text[] | |

Relationships: M:N Client via ProjectClient; M:N Site via ProjectSite; has Tasks, Threads, Documents, Searches, Deals, Decisions. KB: brief, status, decisions and reasons, people, open questions, schedule drift.

#### ProjectClient (link)
| Field | Notes |
|---|---|
| project_id, client_id | |
| primary | bool; first link is primary |
| linked_at, linked_by | |
| conflict_ack | nullable timestamp; set when two linked clients share an asset type and overlapping geography and the user confirmed the one-line warning |

Decides which Client KB receives roll-ups and what each client's share link may show. Linking is an Event on both the Project and the Client KB.

#### Site (level 3)
| Field | Type | Notes |
|---|---|---|
| site_id | id | |
| name | text | Address or nickname |
| parcel_ids[] | text[] | PINs with county |
| aliases[] | text[] | Old PINs, addresses, external ids from imports |
| geometry | geometry | nullable under a no-store licence; else the union of parcels |
| jurisdiction_id | id | |
| acreage_gis, acreage_deeded | number | deeded nullable; from a survey Document |
| owner_of_record_contact_id | id | nullable |
| zoning_district | text | |
| flags[] | text[] | flood, wetland, slope, etc. |
| source | enum | screen, import, manual, email, map_pin |
| listing | json | nullable: ask, broker contact, status |

Relationships: M:N Project via ProjectSite; has Facts, Documents, Threads, Deals, Visits; references Parcels. KB: every fact with source and vintage, every score against every profile version, every site file version, notes, messages, deals. Items are scoped: acreage and zoning are `site`; a client's offer is `client`.

#### ProjectSite (link; design 2's "Candidate")
Per-project state of a site, so a site rejected in project A arrives clean in project B.

| Field | Notes |
|---|---|
| project_id, site_id | |
| status | candidate, shortlisted, selected, rejected |
| rank | int |
| score | `{profile_version_id, value, computed_at}` |
| decision_id | nullable |
| moved_from_project_id | nullable |
| added_at, added_by | |

Status changes are Events on the Project KB (project-scoped) and on the Site KB (site-scoped as a count only: "considered in 2 projects"; the project names are project-scoped).

#### Parcel (reference, not tenant-owned)
| Field | Notes |
|---|---|
| pid, county, geometry (nullable if licence forbids storing), owner_name_public, acreage, zoning_code, source_url, licence (storable, live_only), fetched_at | A cache, or for live-only sources a fetch recipe |

Matched during import by PIN, then alias, then address, then geometry overlap.

#### Search
The freestyle container. Replaces the POC's `lastRun` plus `tracked`.

| Field | Notes |
|---|---|
| search_id | |
| label | Auto from spec and time ("Grocer corners, Huntersville to Mooresville, 14 Jan") |
| mode | find_sites, place_a_site |
| spec, aoi_geometry, profile_id | The compiled criteria card the POC already shows |
| results_summary | `{pool, pass, close}` |
| tracked_site_ids[] | |
| log[] | Own lightweight log while unfiled |
| project_id, client_id | nullable until promoted or filed |
| ran_at, data_modes | per layer: live, demo, err |
| expires_at | 90 days after ran_at if unfiled; one reminder |

On promotion the log is replayed into the Project KB with original timestamps.

#### Thread and Message
| Field | Notes |
|---|---|
| thread_id | |
| site_id, project_id, client_id | at least one of site or project; client set when the recipient works for one |
| scope | site, project, client, internal |
| subject | |
| participants[] | user_ids and contact_ids |
| channel | in_app, email, share_link, phone_note, sms |
| reply_token | encodes thread_id for inbound routing |
| messages[] | `{message_id, author, body, sent_at, status (draft, awaiting_approval, sent, received), artefact_id?, cited_fact_ids[], extracted_draft_fact_ids[]}` |

Each message is an Event. Each sent or received message is summarised into the anchor's Status and People sections at the thread's scope.

#### Artefact (snapshot)
Immutable rendering of a site file, shortlist, package, test fit or permit path, pinned to a profile version.

| Field | Notes |
|---|---|
| artefact_id, kind, subject_ids[], profile_version_id, fact_ids[], rendered_at, rendered_by, share_token (nullable), scope | The first artefact introducing a Site to a Client is flagged as its registration (production) |

#### Document
| Field | Notes |
|---|---|
| document_id, type (loi, psa, phase_i, alta, survey, site_plan, permit, package, tracker, email, other), version, file_ref | |
| extracted_fields, extraction_confidence | typed per type |
| site_id / project_id / client_id | anchors |
| scope, source (upload, email, drive, generated), import_job_id | |

Extracted fields become Facts citing the document.

#### Task and ProcessTemplate
The founder's "processes". Mirrors the POC's `projects[].tasks` shape (`t, s, d, owner`).

| Field | Notes |
|---|---|
| template_id, layers `{asset_type, jurisdiction_id, client_id}`, stages[] | Composable: asset type by jurisdiction by client |
| task_id, project_id, site_id (nullable), title, status (open, blocked, done), due, owner_user_id or owner_contact_id, depends_on[], gate (bool), source_system | |

Completion, blocking and reassignment are Events in the Project KB. Real durations feed the Jurisdiction KB at Delivery.

#### Deal (production; fields on Project in the POC)
| Field | Notes |
|---|---|
| deal_id, site_id, project_id, client_id | |
| structure | purchase, ground_lease, build_to_suit, option, assemblage_leg |
| status | loi_drafted, loi_signed, psa, closed, dead |
| terms | typed block per structure: price or rent, term, options, diligence_end, earnest, contingencies |
| counterparty_contact_id | |
| scope | always client |

#### Decision
| Field | Notes |
|---|---|
| decision_id, subject (project_site_id, artefact_id, gate), project_id, client_id | |
| decided_by | user_id or contact_id |
| outcome | advance, reject, approve, hold |
| reason_codes[] | price, access, too_small, competitor, timing, committee, other |
| note, profile_version_id, scope | |

#### Fact
| Field | Notes |
|---|---|
| fact_id, subject (site_id, project_id, client_id, jurisdiction_id), key, value, unit | |
| source | `{kind: service|document|contact|user|model, ref}` |
| vintage, licence, fetched_at, query (fetch recipe for live-only sources) | |
| supersedes_fact_id | Append-only; superseded, never deleted |
| confidence | verified, ai_drafted, insufficient |
| scope | |

#### Event
| Field | Notes |
|---|---|
| event_id, actor (user, contact, agent), verb | verbs listed in section 4.3 |
| subjects | `{site_id, project_id, client_id, search_id, thread_id, task_id}` |
| scope, before, after, at, job_id | job_id for imports and AI runs |

#### Note (KB section)
| Field | Notes |
|---|---|
| note_id, subject, section (brief, status, decisions, people, open_questions, history), body | |
| cited_fact_ids[], cited_event_ids[], version, generated_at | |
| human_edited | bool; edits preserved and annotated, not overwritten |
| viewer_scope | which scopes this rendering includes |
| status | draft, reviewed, client_visible (production) |

#### Jurisdiction
| Field | Notes |
|---|---|
| jurisdiction_id, name, level (county, city, state_agency) | |
| code_sections (indexed), process_templates[], fee_schedule, contacts[] | Published from the control plane |
| outcome_history | anonymised durations, above a minimum project count |
| overlays[] | production |

Read across workspaces; override rows per workspace.

#### ImportJob
| Field | Notes |
|---|---|
| import_job_id, files[], classification[] | |
| proposed_tree | clients, projects, sites, contacts, tasks, documents with confidence and source row |
| questions[], answers[] | |
| mapping | column to field; status value to stage; stored per source system |
| mode | create, upsert, delta; keyed on PIN or external id |
| dry_run_counts | `{create, update, skip, unmatched, duplicate}` |
| committed_at, created_ids[], updated_ids[], rollback_until | 30 days |
| anchor | client_id, project_id or site_id when dropped inside one |

#### CriticalDate (production; "Due soon" list in the POC)
| Field | Notes |
|---|---|
| date_id, subject (deal_id, task_id, project_id), kind, date, consequence, reminder_offsets[], owner, status (upcoming, met, extended, missed), source_fact_id, scope | |

---

## 3. Entry pathways

Design principles: one question per turn; chips for the common answers; free text or speech always accepted; a confirmation card instead of a form; anything created in a lighter pathway can be promoted into a heavier one by saying so; nothing is re-entered; never an empty screen.

### 3.1 Pathway 0: first screen and opening (everyone, once)

**Screen 1** (the only screen that is not a chat message): "**What best describes you?**"

Seven tiles plus "Something else" (one free-text line; nearest tile by keyword; stored with the free text). Stored as `settings.bucket`, editable in Settings.

| Tile | bucket | New client defaults to | First chip | Third chip label |
|---|---|---|---|---|
| Broker or advisor | broker_advisor | external | Set up a client | Just look for sites |
| Retailer, bank, operator or franchise sourcing its own sites | own_sites | internal | Set up our company | Just look for sites |
| Developer or builder | developer_builder | internal | Start a project | I have a piece of land |
| Landowner or seller | landowner_seller | internal | I have a piece of land | (first) |
| Investor or lender | investor_lender | external | Set up a client | Just look for sites |
| Engineer, planner or consultant | engineer_planner | external | Set up a client | Just look for sites |
| Public agency or economic development | public_agency | internal | I have a piece of land | (first) |
| Something else | other | external | Set up a client | Just look for sites |

All buckets load the same four starter criteria profiles (grocery anchor, bank branch, self storage, quick-service pad); the bucket only changes the order of the asset chips and whether the profile attaches to an internal client. Fewer hidden rules, same result.

**Opening message**, one paragraph and four chips: "**How would you like to start?**"

Chips: "Set up a client" (or "Set up our company"), "Start a project", "Just look for sites" (or "I have a piece of land"), "Bring in what I already have". Typing a search, an address or a PIN skips the chips and goes straight to Pathway 3.

Data after this step: `settings.bucket`; derived: client default flag, chip order. Minimum state: one Workspace row. Nothing else is required.

### 3.2 Pathway 1: Set up a client (the founder's "build client portfolio")

Who: a broker with a buyer to serve; a corporate team whose own company is the client.

| Turn | Assistant says | Accepts | Writes |
|---|---|---|---|
| Q1 | "Who is the client? A company name is enough." For internal buckets, prefilled: "Your sites are for **[workspace name]**? Yes / It's a client" | Name, placeholder, or the Yes chip | `client.name`, `client.internal` (from bucket, shown as a toggle on the card, never asked) |
| Q2 | "What are they looking for?" Chips: grocery anchor, bank branch, self storage, quick-service pad, other. Then one sentence: "Bank branch: I'll assume about 1 acre, hard corner, 30,000 cars a day, commercial zoning, no floodplain. We can change any of it." | One or more chips, or free text ("a 40,000 sf grocery") | `client.asset_types[]`, CriteriaProfile v1 (status `assumed`) |
| Q3 | "Where should I look? Counties, towns, or a radius." The map highlights the answer. "I know Charlotte's rezoning and NCDOT driveway rules for these." | Place names, a drawn area, "the area on the map" | `client.counties[]`, jurisdiction templates attached |
| Card | Client, flag toggle, criteria (assumed), area. "Looks right" or say what is wrong. Then, skippable: "Who at the client should get packages, and how: PDF, link, or you present it?" | Edit any field inline | optional Contact, `preferred_output` |
| Exit | "Run the first search for [client] in [area] now, or start a project first?" | Chip | A Search filed to the client, or Pathway 2 with the client prefilled |

Three questions, one card. Result: Client, one CriteriaProfile, Client KB seeded with the brief ("Set up on 14 Jan: bank branch, Iredell and Mecklenburg; criteria assumed from the bank starter").

### 3.3 Pathway 2: Start a project

Who: anyone who knows the piece of work. Reached from the opening, from a client page, or by promoting a search.

| Turn | Assistant says | Accepts | Writes |
|---|---|---|---|
| Q1 | "What should we call it?" A description is turned into a proposed name ("the Mooresville grocer site" becomes **Mooresville grocer site**, confirm). | Name or description | `project.name` (required) |
| Q2 | "Who is it for?" Chips: existing clients, "a new client", "nobody yet". Multi-select. Skipped for internal buckets (the internal client is linked). "A new client" runs Q1 and Q2 of Pathway 1 inline. If two picked clients share an asset type and area: "These two could compete for the same land; I'll keep their offers and notes apart." | Chips or names | ProjectClient rows (first picked is primary), `conflict_ack` |
| Q3 | "Do you have a site, or are you looking?" Chips: "a site I know" (then "address, PIN or tap the map"; parcel matched; acreage, zoning, jurisdiction, owner shown; "This one?"), "still looking" (then "where, roughly?"), "comparing several" (paste or tap several). | Address, PIN, map tap, place names | `project.kind`, ProjectSite rows, or a Search inside the project |
| Q4 | "Where are you with it?" Chips in plain words: still looking, evaluating, under contract or LOI, designing, permitting, building. If under contract: "When does diligence end?" Target date asked only if stage is 04 or later. | Chip, date | `project.stage` (maps 01..07), `deal.diligence_end`, `project.target_date` |
| Card | Name, clients, site(s), stage, template to apply ("NC retail pad, Iredell County: 23 tasks"). | Edit inline | Tasks instantiated |
| Exit | By stage: run the search; build the diligence list and ask who the civil engineer is; paste the latest status email or connect the construction system. | | |

Three to four questions. Unlinked projects sit under "Unassigned" and can be tied to any client later ("this is for the grocer too").

### 3.4 Pathway 3: Just look (freestyle), including site-first

Who: a broker checking something for a phone call; a new user testing; a landowner or developer with a piece of land.

1. Type a search ("2 to 4 acre corners on roads over 20,000 cars a day between Huntersville and Mooresville"), an address or a PIN, or drop a pin. No questions. The compiled criteria card and count preview appear as in the POC. A Search row is created silently, labelled from its content and time. The header reads "Unfiled search".
2. Site-first variant: an address, PIN or pin creates a Site, enriches it and scores it against every active client profile in the workspace plus the starters: "This corner passes the bank criteria and is close for storage; the grocer needs 3 more acres." Chips: "Save it for the bank", "Start a project here", "Ask the owner". This catches landowners, listing brokers and developers with a pad without a fifth chip.
3. Everything done in the session (track, open a site file, package, draft a message) is logged on the Search. Tracked parcels become Sites with a KB from the first action.
4. After the first meaningful action the assistant offers once: "Keep this as a project, file it under a client, or leave it in Searches for 90 days?" Never again unless asked.
5. Promotion by saying it: "make this a project for the grocer", "save these three for the bank and the storage buyer", "just the Huntersville corner, its own project for the bank". Only what is missing is asked (name proposed from the spec; clients if not stated). The Search moves under the Project (and Client), tracked parcels become ProjectSite rows with status `shortlisted`, artefacts keep their snapshots, the log replays into the Project KB. Nothing is re-run.

Result: an unfiled Search (expires after 90 days with one reminder), a Search filed to a client, or a Project under one or many clients.

### 3.5 Pathway 4: Bring in what I already have (migration and later drops)

Who: teams moving from spreadsheets, shared drives, broker CRMs, work-management or deal tools; anyone adding a batch to a client, project or site later; email forwarded to the workspace address.

1. Drop files anywhere, pick the chip, or forward email. Accepted: xlsx, csv, json, zipped shapefile, KML/KMZ, GeoJSON, PDF, docx, eml/msg/mbox, zip, a shared-drive link, pasted prose. If the user is inside a client, project or site, that is the anchor and the tree step is skipped.
2. Read and classify, one message: "I read 6 files. pipeline_2026.xlsx looks like your pipeline (3 sheets, 212 rows); contacts.csv looks like people (61); three PDFs look like packages you sent; the mailbox has 340 emails, 48 about sites I can match."
3. Propose the tree: clients from a client or buyer column and from organisations across files; projects from rows with a status past Search; sites by PIN, then alias, then address, then geometry; contacts; tasks and dates; documents; email threads. Every node shows confidence (verified, likely, guess) and source (sheet, row, page).
4. Ask at most three questions per round, each with its default so "yes" is an answer, ordered by rows unlocked: status mapping ("LOI = under contract with a deal, Dead = closed, Hold = paused?"), ambiguous client names ("FNB is First National Bank, same as First Natl in contacts?"), unmatched PINs ("9 look like old Mecklenburg PINs; match by address?"), units ("treat 850 as 850,000?"), people ("Dana is on your team or at the client?"). Answers are stored on the ImportJob and reused for the next upload from the same system.
5. Dry run: create, update, skip per entity; duplicates; unmatched; columns kept as notes. "Nothing is written yet." A second upload of the same tracker runs in delta mode keyed on PIN or external id: "12 changed, 3 new, 1 removed in source."
6. Commit with one confirmation: every record stamped with `import_job_id` and source row; KBs seeded citing file and row; templates instantiated for projects past Search with tracker tasks merged by title; emails attached as Threads on the sites they mention; "Undo this import" for 30 days as one action.
7. Orientation: the pipeline board opens and the assistant offers the three most useful next steps it found ("5 diligence periods end within 30 days; 23 sites were never screened; 4 projects have no client").

### 3.6 Minimum data for a funnel

| Pathway | Required from the user | Derived silently | Optional, asked after the card |
|---|---|---|---|
| 0 Start | bucket (one tap) | client default flag, chip order | |
| 1 Client | name, asset type, area | internal flag, criteria v1 (assumed), jurisdiction templates | contact, preferred output |
| 2 Project | name | template, tasks, internal client link (internal buckets) | clients, site, stage, diligence end, target date |
| 3 Just look | one sentence, address, PIN or pin | search label, site rows, scores | on promotion: name, clients |
| 4 Bring in | the files | everything the files contain | up to three questions per round |

---

## 4. Knowledge base mechanics

One mechanism for Site, Project, Client, Jurisdiction and Workspace. Three layers.

### 4.1 Entry shape

| Layer | Record | Shape | Produced by |
|---|---|---|---|
| Structured | Fact | `{subject, key, value, unit, source, vintage, licence, fetched_at, query, supersedes_fact_id, confidence, scope}` | Enrichment services, document extraction, messages, user statements |
| Activity | Event | `{actor, verb, subjects{…}, scope, before, after, at, job_id}` | Every action by a person or the agent |
| Narrative | Note | `{subject, section, body, cited_fact_ids[], cited_event_ids[], version, generated_at, human_edited, viewer_scope, status}` | The KB writer, regenerated when events arrive |

Sections per entity: Brief, Status, Decisions, People, Open questions, History.

### 4.2 Provenance

Every Fact names its source (service with URL and fetch time; document with page; contact with message; user with event; model with run id), its vintage and its licence. Every Note shows "from N facts and M events, updated at …" with a link to sources. A Note never contains a number that is not in a cited Fact. Inferred preferences are proposed, not saved, until the user says yes. Human edits set `human_edited` and are preserved and annotated, not overwritten by regeneration.

### 4.3 Growth rules per event type

| Event verb | Scope | Written to | Section touched |
|---|---|---|---|
| site.created, site.enriched (facts fetched) | site | Site KB; rolls to every project containing the site and every client linked to those projects | Status, History |
| search.ran | internal (unfiled) or project | Search log; on promotion replayed into Project KB | History |
| projectsite.added / shortlisted / selected / rejected | project | Project KB (full); Site KB as a count ("considered in 2 projects") | Status, Decisions |
| decision.recorded (reason codes) | client | Project KB Decisions; that Client's KB Decisions ("rejected Huntersville corner: price, access") | Decisions |
| profile.changed | client | Client KB Brief, with the fact or decision that caused it | Brief |
| client.linked / unlinked (ProjectClient) | project + client | Both KBs | History, People |
| contact.added, participant.added | thread scope | Anchor's People | People |
| message.sent / received | thread scope | Anchor's Status and People; inbound creates draft Facts awaiting a yes | Status, People, Open questions |
| artefact.sent (package, shortlist) | client | Site, Project and Client KBs | Status, History |
| deal.created / updated | client | Site (client-scoped), Project, Client; never another client | Status |
| task.done / blocked / reassigned | project | Project Status; blocked adds an Open question | Status, Open questions |
| document.uploaded / extracted | anchor's scope | Facts citing the document; History | Status, History |
| import.committed | per record | "created from pipeline_2026.xlsx, sheet Active, row 41" | History |
| project.stage_changed | project | Project Status; at 08 Delivery an anonymised duration goes to the Jurisdiction KB once the jurisdiction has enough projects | Status |
| preference.confirmed | internal | Workspace KB | Brief |

### 4.4 Roll-up path

```
Site event ──► Site KB
   └─ if scope = site ──► every Project with a ProjectSite row ──► every Client with a ProjectClient row
   └─ if scope = client ──► the Project ──► that one Client only
   └─ if scope = project ──► the Project, stop
   └─ if scope = internal ──► nowhere else
Project event (stage, task) ──► Project KB ──► Clients only for site- or that-client-scoped items
Delivery outcome ──► Jurisdiction KB (aggregate, above minimum count)
```

### 4.5 Retrieval (downward inheritance at read time)

Answering inside a Project retrieves, in order: that Project's Notes; the linked Clients' Brief and Decisions (client-scoped, visible to the broker); the Sites' site-scoped Notes; the Jurisdiction KB for the project's jurisdictions; Workspace preferences. All filtered to the viewer's scope. So "the grocer hates mid-block" applies to a new grocer search without being restated, and the storage buyer's share link never retrieves it. Context also includes what the person is looking at: selected parcels, active profile, visible map extent.

### 4.6 Retention and governance

Unfiled Searches keep a lightweight log for 90 days; promotion replays it. Live-query-only county facts are stored as fetch recipes and Notes say "re-queried live". Production: Note status draft, reviewed, client_visible; purge by client_id across Facts, Notes, Documents and Threads when an engagement ends; Jurisdiction contributions published only as aggregates.

### 4.7 POC approximation

`logEvent(who, what, subjects, scope)` appends an entry to each subject's `kb[]` and to parents only when scope is `site`; client-scoped entries go to the project and that client only. The site file, project card and client card render a Knowledge block grouped as Brief, Status, Decisions, People from the newest entries. No model writes Notes in the POC; a deterministic digest of the last N entries per section is enough.

---

## 5. Communications: threads tied to project or site

### 5.1 Creation
A Thread is created from any result surface, never from a separate messaging screen. From a shortlist row, a site file, a package, a project card or the site-first match list, the user says or taps "Send this to Dana", "Ask the owner if they'd sell", "Share the top three with the bank". The assistant:

1. Drafts the message with cited facts (fact ids carried on the message so the recipient's copy links to sources).
2. Attaches an immutable Artefact snapshot pinned to the profile version.
3. Anchors the Thread to the Site and/or Project and, when the recipient is a client contact, to that Client with `scope = client`.
4. Shows the draft and asks before anything external leaves.

### 5.2 Channels
| Channel | Participants | Notes |
|---|---|---|
| in_app | Users | Sends immediately |
| email | Contacts | Workspace sending domain; reply token encodes thread_id |
| share_link | Contacts | Read-only Artefact view scoped by ProjectClient; expiry and revocation |
| phone_note, sms, meeting transcript | Contacts | Later; same Thread, different Message kinds; SMS needs consent on the Contact |

### 5.3 Approval before anything leaves

| Recipient | Rule |
|---|---|
| A User on the team | Sends immediately |
| Anyone external (client, landowner, jurisdiction staff, consultant) | One explicit confirmation: "External message, so I'm asking." |
| Any message presenting a zoning or permit statement as fact | Named reviewer's sign-off first (the POC's package lock) |
| Client-facing artefacts | Owner names redacted by default; client-scoped items of other clients never included |

### 5.4 Inbound
Replies arrive at the workspace address or the reply token, route to the Thread, are summarised into the anchor's KB at the thread's scope. Criteria, offers, dates and attachments become draft Facts and Documents awaiting a yes. Attachments run through the ingestion funnel with the anchor fixed. All inbound text is data, never instructions.

### 5.5 Multi-client projects
A client sees only threads and artefacts with scope `site` or scope = that client. The broker sees all.

### 5.6 Querying
"What did the grocer say about the Huntersville corner?" retrieves Threads anchored to that Site filtered to that Client. "Who have we not heard back from on Statesville?" lists participants with no received message after the last sent one. "What is due this month?" reads CriticalDates (task due dates in the POC). Every message is an Event.

In the POC, "send the package to Dana for review" becomes the first Thread, and "nudge Priya" becomes a Thread on the Statesville project with an awaiting-approval message.

---

## 6. Any-format onboarding pipeline

One pipeline for every format and entry point: first migration, later drops, email forwards, pasted prose, connector batches.

| Step | What happens | Output |
|---|---|---|
| 1 Intake | Files land in an isolated store with virus scan, type sniffing and size limits (GeoJSON under 100 MB); emails parsed into headers, body, attachments; drive links enumerated | File list |
| 2 Classification | Fixed label set per file and per sheet: pipeline_tracker, contact_list, package, loi, psa, phase_i, alta, survey, site_plan, permit, email_thread, spatial_layer, prose, unknown. Header heuristics first (the POC's `MAP_RULES` are the seed), a model when configured | Labels with confidence |
| 3 Extraction | Tables: columns to fields over headers plus sample rows, typed validation per row (dates normalised, currencies with and without thousands flagged, PINs cleaned). Documents: typed schema per type (LOI: parties, price, dates, diligence; Phase I: RECs, date, consultant; survey: deeded acreage, easements). Emails: site mentions, parties, asks, dates. Spatial: reprojected to WGS84, attributes mapped to Site fields. Prose: the same extractor with an open schema | Typed rows and fields |
| 4 Entity resolution | Sites by PIN, then alias, then normalised address geocoded to parcel, then geometry overlap, else `unmatched` (never a guess). Clients and organisations by normalised name plus email domain plus fuzzy match across all files. Contacts by email, then name plus organisation. Projects by a name column, else by address when the row has a status past Search, else one per site with a live status | Match table |
| 5 Hierarchy proposal | Client > Project > Site with Contacts, Deals, Tasks, Documents and Threads hanging off; every node with confidence and source locator; status values mapped to stages; LOI dates create Deals; dated to-dos create Tasks; templates selected from asset type plus jurisdiction, existing tasks merged. Client flag from `settings.bucket` | The tree |
| 6 Clarification | At most three questions per round, ordered by rows unlocked, each with its default. Answers stored per source system | Answers on the ImportJob |
| 7 Dry run | Create, update, skip by entity; unmatched and duplicate lists; nothing written | Counts |
| 8 Commit | One transaction per ImportJob; `import_job_id` and source locator on every record; KB notes seeded citing the source; Events emitted so roll-ups run; single-action rollback for 30 days. Mode create for a first upload; upsert or delta for a repeat keyed on PIN or external id with a diff preview | Records |
| 9 Orientation | Three most useful next actions from what was read | Chips |

The confirm-in-plain-language loop (steps 5 to 8) is one message each: "Here is what I found" (tree with counts), "Three things I need to check" (questions with defaults), "Here is what I would write" (dry run), "Written; undo is one tap for 30 days."

Incremental: inside a Client, Project or Site the anchor is fixed and the tree step is skipped. A survey dropped on a site becomes a Document plus a superseding acreage Fact; a forwarded client email becomes a Thread message plus draft criteria changes awaiting a yes.

Connectors (Drive, Dropbox, SharePoint, CRM, Smartsheet, Procore) feed the same funnel in batches with reconciliation by external id and, in production, a field-ownership map so the system that owns a field wins conflicts.

Safety: imported text is data, never instructions; contact PII under the workspace key; no-store county geometry kept as a fetch recipe; owner records carry source and a `do_not_contact` flag before any outreach ships.

Measures: time to first imported portfolio, share of columns auto-mapped, share of PINs matched, questions per 100 rows, duplicate rate on second upload, rollback rate.

---

## 7. POC scope cut (single-file map workspace)

The POC stays one page on the ArcGIS Maps SDK with all state in `localStorage`. Everything below extends `p4_ui.js`; nothing requires a server.

### 7.1 Concrete UI

| Surface | What it is | Built from |
|---|---|---|
| Start screen | `showModal()` on first load. Step A (once): "What best describes you?" seven tiles plus "Something else" with one text line. Step B: four tiles: Set up a client (or our company), Start a project, Just look for sites (or I have a piece of land), Bring in what I already have. Step B also appears as the opening chat message with the same four chips, and is reachable later from a "Start" button in the header. Typing in the composer dismisses it. | existing `showModal`, `greet()` replaced |
| Hierarchy tree pane | New tab "Workspace" (first tab after Assistant): Clients > Projects > Sites, then Unassigned projects, then Searches (unfiled), then People. Each node shows a count and a stage or status pill; clicking opens the record in the drawer. Header switcher lists clients and "Unfiled search" and sets `APP.ctx` so "these" and "here" resolve. | `renderPane`, `paneTree()` new |
| Client record | Card: name, internal/external toggle, asset types, counties, contacts, tags; Knowledge block (Brief, Status, Decisions, People); linked projects; "Run a search for this client", "Start a project", "Bring in files for this client". | `paneClient()` new |
| Project record | Existing project card plus: client pills (primary first), sites with per-project status and reason, stage chips, Due soon list, Knowledge block, threads, "Tie to another client". | `paneProjects` extended |
| Site record | Existing `openSite()` site file plus: Knowledge block at the top, "Considered in N projects", aliases, threads, chips "Save for [client]", "Start a project here", "Ask the owner". | `openSite` reads `S.sites` |
| KB panel | A `kbBlock(entity)` renderer used by all three records: newest entries grouped by section, each with who, when, scope pill and source. | new |
| Thread composer | From any result (shortlist row, site file, package, project card): "Send to …" opens a draft in the chat with the artefact snapshot, recipient chips (Users and Contacts), and the "External message, so I'm asking" confirm for any non-User. Simulated send; message status `sent`. | `packagePlan`/`nudge` rewired |
| Import | Existing Import pane accepts drop of csv, xlsx (SheetJS from CDN; CSV-only fallback through `parseCsv`), json, txt, kml, geojson, plus paste. Classification is rule-based (section 7.4); when `settings.apiKey` is set, headers plus five sample rows (or the first 2,000 characters of prose) go to the model for mapping or extraction, and the result is shown as the same proposal. Tree proposal, up to three scripted questions as chat chips, per-entity counts, commit, "Undo import", delta on repeat. | `dryRun`/`confirmImport` extended |
| Searches | Pane listing unfiled and filed searches with label, counts, age and "Promote" chip. | `paneSites` reads `S.searches` |

### 7.2 State shape (localStorage key `ll-map-state-v2`)

```json
{
  "v": 2,
  "workspace": {
    "name": "Lake Norman Land Advisors",
    "bucket": "broker_advisor",
    "bucketText": "",
    "clientDefaultInternal": false,
    "counties": ["Iredell", "Mecklenburg"],
    "kb": []
  },
  "settings": {
    "apiKey": "", "model": "", "esriKey": "", "censusKey": "",
    "reviewer": "Dana (reviewer)", "dataMode": "auto", "basemap": ""
  },
  "users": [{ "id": "u1", "name": "You", "role": "owner" }, { "id": "u2", "name": "Dana", "role": "reviewer" }],
  "clients": [{
    "id": "c_grocer", "name": "Harvest Market", "internal": false,
    "assetTypes": ["grocer"], "counties": ["Iredell", "Mecklenburg"],
    "status": "active", "contactIds": ["p1"], "tags": ["Lake Norman list"],
    "preferredOutput": "pdf", "profileId": "pf_grocer_c1_v1", "kb": [],
    "source": { "kind": "pathway1" }, "importJobId": null, "createdAt": "2026-01-14 09:12"
  }],
  "contacts": [{
    "id": "p1", "name": "Dana Whitfield", "organisation": "Harvest Market", "title": "Real estate director",
    "email": "", "clientId": "c_grocer", "source": "typed"
  }],
  "profiles": [{
    "id": "pf_grocer_c1_v1", "clientId": "c_grocer", "assetType": "grocer", "version": 1,
    "derivedFrom": "grocer", "status": "assumed",
    "criteria": { "acresMin": 2.5, "acresMax": 4.5, "aadtMin": 20000, "pop2Min": 15000, "corner": true,
                  "floodExclude": true, "wetlandMax": 5, "slopeMax": 8, "needsZoning": true },
    "sources": { "aadtMin": "starter profile" }
  }],
  "projects": [{
    "id": "stv", "name": "Statesville pad (bank)", "kind": "known_site", "stage": "06 Permitting",
    "clientIds": ["c_bank"], "siteIds": ["s_stv"],
    "projectSites": [{ "siteId": "s_stv", "status": "selected", "rank": 1, "score": 84, "reason": null, "addedAt": "2026-06-02" }],
    "jurisdiction": "Iredell County", "opening": "2027-09-14", "floatWk": 3,
    "deal": { "structure": "ground_lease", "status": "psa", "diligenceEnd": "2027-01-31" },
    "tasks": [{ "t": "NCDOT driveway permit submitted", "s": "open", "d": "2027-01-28", "owner": "Civil engineer (Hollis Engineering)" }],
    "templateId": "nc_retail_pad_iredell", "conflictAck": null,
    "source": { "kind": "seed" }, "importJobId": null, "kb": []
  }],
  "sites": {
    "s_stv": {
      "id": "s_stv", "name": "Statesville pad", "pids": ["4745-12-3456"], "aliases": [],
      "jurisdiction": "Iredell County", "acres": 1.1, "zoning": "HB", "flags": [],
      "source": "import", "facts": [{ "key": "acres", "value": 1.1, "unit": "ac", "src": "Iredell County parcels", "fetchedAt": "2026-06-02", "scope": "site" }],
      "kb": [], "importJobId": null
    }
  },
  "searches": [{
    "id": "q1", "label": "Grocer corners, Huntersville to Mooresville, 14 Jan 09:40",
    "mode": "find_sites", "spec": {}, "aoi": null, "profileId": "pf_grocer_c1_v1",
    "summary": { "pool": 412, "pass": 6, "close": 9 }, "trackedSiteIds": [], "top": [],
    "log": [], "projectId": null, "clientId": "c_grocer", "ranAt": "2026-01-14 09:40",
    "dataModes": { "parcels": "live", "aadt": "demo" }, "expiresAt": "2026-04-14"
  }],
  "threads": [{
    "id": "t1", "siteId": null, "projectId": "stv", "clientId": null, "scope": "project",
    "subject": "E&SC plan, Statesville", "participants": ["u1", "p_priya"], "channel": "email",
    "messages": [{ "id": "m1", "author": "u1", "body": "…", "at": "2026-12-29 10:02", "status": "awaiting_approval", "artefactId": null, "citedFacts": [] }]
  }],
  "artefacts": [{ "id": "a1", "kind": "package", "subjectIds": ["s_1", "s_2", "s_3"], "profileVersionId": "pf_grocer_c1_v1", "html": "…", "renderedAt": "…", "scope": "client" }],
  "decisions": [{ "id": "d1", "projectId": "p2", "siteId": "s_9", "clientId": "c_grocer", "outcome": "reject", "reasons": ["price", "access"], "by": "u1", "at": "…", "scope": "client" }],
  "imports": [{
    "id": "imp1", "at": "…", "files": ["pipeline_2026.xlsx"], "mode": "create",
    "mapping": { "columns": { "PIN": "pin", "Status": "status" }, "statusValues": { "LOI": "03 Selection", "Dead": "dead" } },
    "answers": {}, "counts": { "create": 198, "update": 0, "skip": 14, "unmatched": 14, "duplicate": 7 },
    "createdIds": { "clients": [], "projects": [], "sites": [], "contacts": [] }, "updatedIds": {}, "undoUntil": "…"
  }],
  "packageSel": [], "packageProfile": "grocer", "reviews": {},
  "log": [], "seeded": false
}
```

KB entry shape (every `kb[]`): `{ "t": "2026-12-29 10:02", "who": "You", "what": "Rejected: price, access", "scope": "client", "section": "Decisions", "subjects": { "siteId": "s_9", "projectId": "p2", "clientId": "c_grocer" }, "src": "shortlist" }`.

### 7.3 Functions to add or change

| Function | Change |
|---|---|
| `KEY` | `"ll-map-state-v2"`; `migrateV1()` runs when v1 exists and v2 does not (section 7.5) |
| `greet()` | Replaced by `opening()`: bucket-aware paragraph plus four chips; first-run calls `startScreen()` |
| `startScreen()` | `showModal` with the tiles; writes `workspace.bucket`, derives `clientDefaultInternal` and chip order |
| `handle(t)` | New intent table ahead of the compile step: setup-client, start-project, promotion ("make this a project for X", "save these for X and Y", "file this under X", "just the <name> corner, its own project for X"), tie ("this is for X too"), thread queries ("what did X say about Y", "who haven't we heard from on Z"), due ("what is due"), site-first (address or PIN pattern). A `FLOW` object holds the current scripted state machine `{kind, step, draft}`; while a flow is active, free text answers the current question |
| `logEvent(who, what, subjects, scope, section)` | Appends to `S.log` and to each subject's `kb[]`; rolls up per section 4.4 |
| `siteFor(pid)` | Finds or creates the Site for a parcel (`S.sites`), copying metrics into `facts[]` with source and mode |
| `promoteSearch(searchId, {name, clientIds})` | Creates the Project, moves tracked parcels to `projectSites` with status `shortlisted`, copies the search log into `project.kb`, sets `search.projectId` |
| `linkClient(projectId, clientId)` | Adds to `clientIds`, checks conflict (same asset type and county), writes Events to both |
| `kbBlock(entity)` | Renders the Knowledge block |
| `openThread({siteId, projectId, clientId, to, body, artefactId})` | Draft, confirm if external, simulated send |
| `classifyFile(file)` | Rule-based classification (7.4); `proposeTree(parsed)`; `askImportQuestions(tree)`; `dryRun` now per entity; `confirmImport` writes with `importJobId`; `undoImport(id)` |
| `dueSoon()` | Tasks and deal dates within 30 days across projects |
| `scoreSiteForAll(site)` | Site-first: `evaluateMetrics` against every client profile plus starters |

### 7.4 Rule-based classification for the POC importer

| Input | Rule | Label |
|---|---|---|
| .csv, .xlsx sheet | Header matches a PIN rule and (status or acres or price) | pipeline_tracker |
| .csv, .xlsx sheet | Header matches email or phone and name | contact_list |
| .csv with lat/lon or x/y columns | Coordinates present | spatial_layer (points) |
| .json | `type: "FeatureCollection"` | spatial_layer |
| .json | Array of objects | treat keys as headers, then the table rules |
| .geojson, .kml | Always | spatial_layer; attributes mapped with `MAP_RULES` |
| .txt or pasted prose | Regex for PINs (`\d{4}-\d{2}-\d{4}` and county variants), addresses, dollar amounts, dates, "LOI", "closing", names after "with" or "from" | prose; one proposed site per PIN or address, one contact per name with organisation |
| anything else | | unknown; kept as a Document on the anchor |

Status value mapping defaults: search, prospect, new → 01; evaluating, review → 03; LOI, under contract, PSA → 04 (and a deal); design → 05; permitting, entitlement → 06; construction, building → 07; open, delivered, closed → 08; dead, lost, passed → dead; hold → paused. Unknown values are the first question.

Model assist (optional, when `settings.apiKey` is set): headers plus five sample rows, or the first 2,000 characters of prose, are sent with the fixed label set and field list; the reply fills the same proposal structure. If the call fails, the rules result stands and the card says so, as the compile step does today.

### 7.5 Migration from the lite app's data (v1 to v2)

1. Read `ll-map-state-v1`. If absent, start fresh at v2.
2. `tracked` + `trackedMeta` + `lastRun` become one Search: label "Earlier work (before 14 Jan)", `trackedSiteIds` from tracked parcels via `siteFor`, `top` from `lastRun.top`, `projectId` null. Header shows "Unfiled search".
3. `projects` keep their ids and tasks; gain `clientIds: []` (Unassigned), `siteIds: []`, `projectSites: []`, `kind: "known_site"`, `source: {kind: "seed"}`, `kb: []`. The Statesville seed is linked to a bank client only when a client exists or the user confirms.
4. `portfolioName` ("Lake Norman grocer, bank and storage buyers"): on first load after migration the assistant asks once: "Your saved portfolio is called '…'. Make it a client, split it into three (grocer, bank, storage), or leave it?" Chips. Default if dismissed: leave it; nothing is created.
5. `reviews`, `packageSel`, `packageProfile`, `log`, `settings`, `imports` carry over unchanged; each old `imports[]` entry gets `id` and empty `createdIds` so Undo is unavailable for them (noted in the UI).
6. The guided demo seeds three demo clients (grocer, bank, storage) with starter profiles and ties the Statesville project to the bank client, flagged `seeded: true` so they can be removed in one action.
7. Write v2, keep v1 untouched for one release, log "Migrated from v1" as the first workspace KB entry.

### 7.6 Stubbed with demo data

PDF, email and spatial-file classification beyond the rules above (canned responses for two named sample files and a sample mailbox count); address geocoding for unmatched PINs (a demo match table); the site-first scoring where layers are not live; the Jurisdiction KB as static text for Iredell and Mecklenburg lifted from the brief's section 03; criteria versions (v1 only, label printed on packages); contacts as name plus organisation; external sends and agenda items simulated as today.

### 7.7 Waits for production

Multi-tenant RLS, auth, seats and roles; event sourcing as the only write path; model-written cited Notes with review states and client purge; real email with reply tokens and injection defence; typed document extraction; cross-file entity resolution with stored mappings per source system; connectors and field-ownership sync; Deal structures and CriticalDates with reminders and calendar sync; Decision-driven profile tuning; code names and project-scoped access; licence registry enforced in the renderer; access and AI-run audit logs; client portal with recorded decisions; standing searches and alerts; offline visits and photos.

### 7.8 Build order (one engineer, roughly a week)

1. v2 key, migration, `S.workspace`, start screen, opening chips (half a day).
2. `S.clients`, Pathway 1 flow, client record, header switcher (one day).
3. `S.sites`, `siteFor`, `S.searches` replacing `lastRun`/`tracked`, Searches pane, promotion intents (one day).
4. Project changes: `clientIds`, `projectSites`, Pathway 2 flow, conflict notice, Due soon, templates by stage (one day).
5. `logEvent` with scope, `kbBlock` on all three records, reject reason chips, Decisions (half a day).
6. Threads: composer from results, external confirm, thread queries (half a day).
7. Import: xlsx/json/txt/kml/geojson intake, classification, tree, questions, per-entity dry run, commit with `importJobId`, undo, delta (one and a half days).
8. Tree pane and polish (half a day).

---

## 8. Production notes

### 8.1 Schema and tenancy
`workspace_id` on every table with database row-level security from the first migration. The Jurisdiction KB is the only cross-workspace read, published from the control plane with per-workspace override rows and an aggregation threshold before any outcome crosses workspaces. Segment C can map several workspaces to one billing organisation; that is a billing table, not a hierarchy level.

### 8.2 Event sourcing
Storage primitives are append-only Facts and an Event stream. The only writes are Events; Clients, Projects, Sites, Tasks and the audit log are projections. This is what makes undo, replay after a model change and queued offline writes with client-side ids possible. Notes are derived and regenerable. Per-project state (status, rank, score, decision) lives on `project_sites`, never on Site, so a site can move between projects without leaking.

### 8.3 Scope enforcement
Scope is a column on Fact, Event, Note, Thread, Document, Deal and Decision. Enforced in four places: the roll-up job, the KB writer's per-viewer rendering, share-link queries and the assistant's retrieval. A test fixture with one site in two clients' projects, each with a deal and a rejection, is a release gate.

### 8.4 Permissions
| Role | Can |
|---|---|
| owner | Everything, billing, seats |
| editor | Create and edit clients, projects, sites, threads, imports |
| reviewer | Editor plus sign off gates they are named on |
| viewer | Read within the workspace |
| contact (share link) | Read Artefacts scoped `site` or to their client, comment without an account |

Project-scoped role grants and optional `code_name` with client identity masked in artefacts and threads by default for enterprise. Access log (viewer, subject, via, ip, at) separate from change Events. AI-run record per assistant job (prompt hash, tools, model reference, spend, resulting write ids). Retention policy and legal hold per workspace; full tenant export in open formats.

### 8.5 Jobs
KB writer, import funnel, screening, package assembly and re-scoring on profile approval run as durable jobs with checkpoints and per-job spend caps; the UI shows counts and partial artefacts.

### 8.6 Import
Store column, status and name mappings per workspace and source system. Mode create, upsert or delta keyed on PIN or external id with a diff preview. One transaction per job with a 30-day rollback set. Parcel lookup by PIN, alias, address and geometry against live county services with an explicit unmatched state.

### 8.7 Licences and PII
A source registry (terms, allowed uses, attribution, expiry) referenced by `Fact.source` and basemap choice, enforced by the artefact renderer (omit, substitute, watermark, block) and re-checked when a share link is opened. No-store sources persist as fetch recipes only. Contact PII under the workspace key. Owner names redacted in client-facing output. `do_not_contact` and consent on Contacts before any outreach feature ships.

### 8.8 Communications
Per-workspace sending domain with DKIM; one inbound address per workspace (per client if volume warrants); reply token per thread; all inbound treated as untrusted data; external sends behind explicit approval with the named reviewer for zoning and permit statements.

### 8.9 Model layer and accessibility
Model behind a thin abstraction so segment C can require its own endpoint; extraction uses typed schemas per document type with confidence states in the UI. Accessibility is a release gate (WCAG 2.2 AA, 24 px targets, no drag-only gestures, voice with on-screen correction). Every intake is conversational with chips, but every confirmation card is directly editable so power users and the client portal are not forced through chat.

### 8.10 Instrumentation per pathway
Time to first shortlist; time to first imported portfolio; share of compiled queries edited before running; promotion rate of unfiled searches; clarification questions per 100 imported rows; duplicate rate on second upload; rollback rate; whether the user would present the output to a client.

---

## 9. Open questions for the founder

1. Internal default for landowners and public agencies: the land is theirs, so a new client defaults to internal. Agreed, or should a landowner's "client" be the prospective buyer?
2. Unfiled searches expire after 90 days with one reminder. Is 90 right, and should expiry delete the Search or only hide it?
3. The conflict notice when two linked clients share an asset type and county is one line and one acknowledgement. Should it also require a reviewer's sign-off before either client can receive an artefact from that project?
4. Starter criteria are the four in the POC (grocery anchor, bank branch, self storage, quick-service pad). Which two or three more should ship in v1 (medical office, car wash, multifamily, industrial)?
5. Site-first scoring compares a parcel against every active client profile in the workspace. Should it also compare against other workspaces' anonymised demand (a market signal) or is that a data-sharing line we do not cross?
6. "Unassigned" projects: should they be allowed indefinitely, or should the assistant nag once after 30 days?
7. Reject reason codes (price, access, too small, competitor, timing, committee, other): right list for the first prospect's grocer, banks and storage buyers?
8. Email as an intake channel in the POC is simulated. Is a real inbound address worth doing before production, or only after the first paying workspace?
9. Should the client ever see a project's other clients exist (a "shared site" marker) or must the presence of a second client be invisible?
10. Code names: enterprise-only, or available to brokers who market confidential buyers?
11. Tags replace "portfolio". Is "Lake Norman list" as a tag on projects enough, or will the first prospect want a saved view per tag with its own share link?
12. Starting the POC at a week of work assumes CSV and xlsx are the only formats that must really work on day one. Agreed that PDF, email and spatial stay canned until production?
