# 09. Project and portfolio management for development pipelines, and onboarding or migrating from existing systems

Research date: 27 December 2026. Sources are mostly vendor documentation, vendor marketing pages, trade press and third-party review sites; vendor claims are labelled as such. Where a figure could not be confirmed on a primary source it is marked "unverified". Network access in this environment allowed WebSearch only (page content returned through the search tool); WebFetch was not available for most hosts, so quotations are taken from search-tool page content.

## Summary

Development and acquisition teams still run pipelines on a patchwork: spreadsheets (version drift, unowned status columns, dates with no alerts), general project tools (Smartsheet, Monday, Asana), CRE-specific deal trackers (Dealpath, since January 2026 also Northspyre Deal), post-close cost platforms (Northspyre), construction systems (Procore), CRMs (Salesforce, HubSpot, Buildout/Apto/Rethink for brokers) and document stores (SharePoint, Google Drive, Box, Dropbox). The peer products converge on one data-model pattern Land Logic should copy and extend: a configurable pipeline of stages with role-based tasks, dependencies that shift milestone projections, approval gates with pending states and an audit trail, custom fields rolled up from property to deal to portfolio, and (in Procore) a work-breakdown structure that pairs required cost code and cost type segments with up to ten custom segments. None of the peers model the parcel/site geometry natively; that is Land Logic's differentiator and the thing its Esri background makes tractable (ArcGIS Online already defines the accepted spatial import formats: zipped shapefile, KML/KMZ, GeoJSON under 100 MB, CSV with coordinates or addresses). Import paths with the most leverage are Excel/CSV with AI-assisted column mapping (OneSchema, Dromo, Flatfile and csvbox all now ship header-matching AI; Dromo publishes $599/month), the Salesforce and HubSpot REST APIs (with per-org 24-hour and per-10-second limits that force batching), Smartsheet and Monday APIs (300 requests/min per token; 5M-point complexity per query), Procore's REST API and webhooks, and file-storage delta/changes APIs or a unified file-storage API such as Merge (Launch plan $650/month for 10 linked accounts). Dealpath's API exists but is enterprise-gated and reviewers complain that integrations cost extra. "Start from scratch" templates can be seeded from free public checklists (Adventures in CRE's 105-task development checklist, Publix's site development checklist, NAHB's land development checklist, Pathway Lending's three-stage checklist, Inside Self-Storage's timeline guidance) and local jurisdiction process documents (Charlotte's rezoning runs "four to six months at a minimum" with four required meetings and three conditional tiers). For outputs, Buildout-style automated offering memorandums, ArcGIS StoryMaps (Creator user type; shareable link, embeddable, no account needed to view) and shareable web links are the proven patterns; Procore's unlimited-user licensing, Asana's unlimited free guests on paid plans and monday/Smartsheet viewer tiers set customer expectations that reviewing and commenting should not cost a seat. Standards to adopt from day one: OAuth 2.0 per RFC 9700 (PKCE mandatory for public clients, S256), OpenAPI 3.1 with its native `webhooks` field, and Standard Webhooks 1.0.0 signing with exponential backoff plus a reconciliation endpoint.

## Findings

### Q1. What systems do brokers, developers and corporate real estate teams use today, and what do they like and hate?

**Spreadsheets remain the default pipeline tool, and their failure modes are well documented.**
- A MotionCRE guide on deal-tracker spreadsheets names the failures directly: "version drift. The moment two people edit, there are two versions"; "a DD expiration that lives only in a spreadsheet cell has no way to warn you". https://motioncre.com/resources/deal-tracker-spreadsheet
- Titleman.ai's "Dealpath vs Excel" comparison (2026) says to stay with an Excel tracker if the team is small, deal volume is low, and a flexible sheet everyone already knows is enough; it positions Dealpath as taking "the place of a pipeline tracker, while models can stay in Excel." https://titleman.ai/resources/blog/dealpath-vs-excel
- Dealpath's own FAQ states that Excel models do not sync automatically: "data does not flow directly from newly updated Excel spreadsheets to Dealpath." https://www.dealpath.com/faq/
- Buildout's "CRE tech maturity model" places Excel in the low-tech tier alongside email and a single data source, with CRMs such as Salesforce and HubSpot in a higher tier (vendor framing). https://www.buildout.com/papers/the-commercial-real-estate-tech-maturity-model
- Buildout's benchmarking survey reports brokers averaged 64 out of 100 on technology use; among non-CRM database users the average score was 52 (vendor survey, date not stated in the result). https://www.buildout.com/blog-posts/survey-scores-brokers-appetite-for-cre-tech
- Buildout's "DNA of CRE" survey: "37% of brokers are looking to invest in CRM this year" (vendor survey). https://go.buildout.com/hubfs/BO-The_Ultimate_CRM_Guide-2024.pdf
- A 2025 CARW (Commercial Association of Realtors Wisconsin) data survey one-sheet lists Salesforce, Apto, ReThink and HubSpot under "low CRM and back-office tool adoption"; the percentages were cut off in the result and are unverified. https://carw.com/wp-content/uploads/2025/05/CARW-Data-Survey-One-sheet.pdf
- I found no reliable figure for the share of CRE brokers or developers who run their pipeline in spreadsheets; treat any such number as unverified.

**Dealpath (acquisitions / deal management).**
- Dealpath describes itself as a deal management platform tracking deals from sourcing through closing; it offers Growth, Professional and Enterprise packages with quote-based pricing ("Contact Dealpath for pricing information"). https://www.capterra.ca/software/164485/dealpath
- Capterra lists a nominal starting price of "$0.01 Per Feature, Per Year", no free trial, a 4.5 overall rating from 22 reviews and value-for-money 4.4 (19). The $0.01 is a listing placeholder, not a real price. https://www.capterra.com/p/164485/Dealpath/
- G2 shows 8 reviews averaging 4.3; a reviewer complaint: "integration with external resources is limited without incurring additional costs." https://www.g2.com/products/dealpath/reviews
- Third-party comparisons note Dealpath has "No native financial modeling or live Excel model sync" and a user minimum that lower-cost Excel-based tools (IntellCRE, CREModels, RealData) avoid, though "None of them replicates Dealpath's pipeline collaboration features." https://morainecre.com/software/deal-management/dealpath/alternatives ; https://creflow.pro/blog/dealpath-alternatives
- Dealpath's 2021 fast-facts sheet states the company is SOC2 Type 2 compliant (older source). https://www.dealpath.com/wp-content/uploads/2021/01/Dealpath-Fast-Facts.pdf

**Northspyre (development cost management; now also deal management).**
- Northspyre's platform tracks budgets and forecasts cash flow; "Proposed budget changes are marked as pending until final sign-off", every transaction is logged in an audit trail; commitments (contracts, change orders, exposures) are managed in one place; an invoice data index shows approved invoices by project or portfolio, invoices can be sent to accounting individually or in bulk. https://www.northspyre.com/budget-management ; https://www.northspyre.com/real-estate-project-management-financial-planning-software
- Case study: North Development cut invoice approval time from 25 days to no more than five, reported as an 80% reduction, and scaled to a $1.5 billion pipeline (vendor case study). https://www.northspyre.com/case-study/north-development-case-study-northspyre
- Northspyre's accounting connectors include MRI, Sage Intacct, QuickBooks Online and Desktop, AppFolio, Entrata, RealPage, Acumatica and Oracle JD Edwards; the RealPage integration "currently only syncs invoices, payments, cost codes, and vendors." https://www.northspyre.com/northspyre-accounting-integrations
- Northspyre's "Data Inbox" connects to email, digitizes incoming project documents, indexes them and queues them for approval (vendor page). https://northspyre.com/?p=6184
- G2: 4.4 of 5 from 26 reviews; praise for budgeting and document control; complaints include wanting a better ACR report and payment management, "no email alerts when invoices are ready for approval", lag on draw requests, and data entry hard to get through during setup. Most reviews found are from 2021. https://www.g2.com/products/Northspyre/reviews ; https://www.capterra.com/p/239377/Northspyre/
- Northspyre launched "Northspyre Deal" on 22 January 2026 (Business Wire release), described as "built for development-focused acquisition teams", with a Deal Pipeline ("rank and filter deals"), a Deal Dashboard, and a Pro Forma tool for discounted cash flows and return metrics across scenarios. https://www.businesswire.com/news/home/20260122366462/en ; https://www.northspyre.com/blog/introducing-northspyre-deal/
- Conflict: Northspyre's January 2026 year-in-review release cites "over $200 billion in projects" while a syndicated copy of the Deal launch release cites "over $500 billion"; unresolved. https://www.businesswire.com/news/home/20260108193626/en
- Conflict: a Moraine CRE listing marks Northspyre as "Acquired"; no other source confirms this; treat as unverified. https://morainecre.com/software/deal-management

**Procore (construction).**
- Procore prices on unlimited users rather than per seat: contracts include employees and collaborators such as clients, subcontractors and vendors, and Procore says it "will never charge for adding more users"; pricing is quote-based with a yearly contract that reviewers say "can become costly for smaller firms." https://www.procore.com/pricing ; https://www.procore.com/jobsite/understanding-procores-pricing-model ; https://www.larksuite.com/blog/procore-pricing
- Free Procore accounts have 3 permission levels; one level lets users only view projects and bids they have been invited to. https://support.procore.com/faq/how-do-permissions-work-for-free-procore-accounts

**General work-management tools (Smartsheet, Monday, Asana).**
- Smartsheet FAQ: Pro starts at $9 per member per month and Business at $19, billed annually; monthly billing at higher rates; custom Enterprise pricing. https://www.smartsheet.com/content/smartsheet-faqs
- Third-party 2026 comparisons: Smartsheet has no free plan, only a 30-day trial; Pro doesn't include Guests, Business and above do. monday.com Free covers up to 2 seats; unlimited free viewers on Basic and higher; guests from Standard, "4 single-board guests billed as 1 seat"; viewers can't comment. Asana Free covers up to 2 users; paid plans include unlimited free guests. These are blog summaries, not vendor pricing pages. https://saascompared.com/blog/smartsheet-pricing-2026-explained ; https://wisegrid.co/blog/monday-alternatives/ ; https://hackceleration.com/labs/pricing-index/project-management-software-pricing ; https://www.smartsuite.com/blog/monday-com-vs-asana-vs-smartsuite

**Gaps.** I found no 2025-2026 user research on Juniper Square, Yardi, MS Project or Primavera P6 specifically in development pipeline tracking; the Procore and Northspyre integration pages confirm Yardi and MRI as the accounting systems of record that development platforms sync to (https://www.dealpath.com/faq/ ; https://www.northspyre.com/northspyre-accounting-integrations), but like/hate evidence for those is absent.

### Q2. What data model patterns fit a development portfolio, and how do Northspyre, Dealpath and Procore model theirs?

**Dealpath: configurable pipeline of deals with linked property records, stages, tasks, dependencies, approvals and custom fields.**
- "set up their own workflows, stages, tasks, and approval processes" to match the development process; "add task dependencies to dynamically shift milestone date projections"; fields, pipelines and reporting views are configurable. https://www.dealpath.com/development/
- Tasks have due dates and dependencies; role-based tasks with automated reminders. https://www.dealpath.com/lending/ ; https://www.dealpath.com/deal-pipeline-management/
- The implementation guide lists "building custom info fields/views to house deal data across deal types" as a standard configuration step (2021-2022 PDFs). https://www.dealpath.com/wp-content/uploads/2022/03/PS_ImplementationGuide.pdf
- Deal and Property are distinct records: the Salesforce example creates "a corresponding deal and property" when an opportunity reaches a set stage and the API "can populate key fields in the Dealpath deal and property records." https://www.dealpath.com/blog/dealpath-api/
- Affinius Capital case study: configuration included rolling property-level metrics up to the deal level. https://www.dealpath.com/case-studies/affinius-capital/
- Separate pipelines per deal type: disposition pipelines "distinct from acquisitions." https://www.dealpath.com/dispositions/
- Bulk imports "map data directly to your Dealpath data model" (FAQ), but the model's fields are not published. https://www.dealpath.com/faq/

**Northspyre: project-centric cost model (budget lines, commitments, invoices, exposures, vendors, documents) with pending/approved states and an audit trail.**
- Budget lines with spent, committed and exposure columns (the Anticipated Cost Report); commitments = contracts, change orders and potential exposures; exposures can be converted, archived or merged into change orders; invoices matched to contracts; vendor hub for invoices, contracts, lien waivers and COIs. https://www.northspyre.com/budget-management ; https://www.northspyre.com/vendor-management
- Northspyre Deal adds Deal (pipeline record), Deal Dashboard and Pro Forma scenarios upstream of the project. https://www.northspyre.com/blog/introducing-northspyre-deal/

**Procore: company > project > tools, with a Work Breakdown Structure for financial coding.**
- Before WBS, Procore financial line items were limited to three segments: cost code, cost type and sub job (optional). With WBS "you can now continue to use those three (3) default segments and also create up to ten (10) custom segments"; cost code and cost type remain required. Segment items are flat (cost types) or tiered (cost codes); a budget code combines segment items. https://support.procore.com/products/online/user-guide/company-level/admin/tutorials/about-work-breakdown-structure ; https://procore.github.io/documentation/tutorial-wbs
- API impact: Budget Line Items v1.1 uses `wbs_code_id` in place of `cost_code_id` and `line_item_type_id`; custom WBS segments are "not currently supported in companies with Field Productivity and/or ERP Integrations tools enabled" (2022-2023 docs). https://support.procore.com/faq/what-is-a-budget-code-in-procores-wbs
- REST resources are scoped `/rest/v1.0/projects/{project_id}/rfis`, `/companies/{company_id}/...`, and document revisions under `/companies/{company_id}/projects/{project_id}/document_management`. https://developers.procore.com/reference/rest/rfis?version=latest ; https://developers.procore.com/documentation/content/document-management-document-revisions

**Merge's unified file-storage model shows how to abstract document systems.**
- Drive, Folder, File, User, Permission and Group objects; Google Drive represents folders as a file type, OneDrive/SharePoint represent both as DriveItems; Box models sharing as "collaborations" and "shared_links" while Google Drive uses a single permissions sub-model. https://docs.merge.dev/merge-unified/filestorage/integrations/overview ; https://www.merge.dev/blog/guide-to-document-and-file-storage-apis-and-integrations

**Inference (not sourced).** A Land Logic core should model: Organization (tenant) > Portfolio > Program (optional grouping, e.g. "Food Lion 2027 Carolinas") > Project > Site/Parcel (geometry, PIN, jurisdiction) with Deal as the commercial wrapper; Pipeline (per deal type) > Stage > Task (owner, due date, dependencies, documents) > Milestone; Approval gate (pending/approved/rejected with actor and timestamp); Document (versioned, linked to tasks and gates); Budget (WBS-style segments: cost code + cost type required, custom segments optional); Schedule (milestones with dependency-driven projections); Stakeholder/Contact (internal, external collaborator, jurisdiction staff); Jurisdiction (process templates, fee schedules, meeting cadence). This is the superset of what Dealpath (deal/property/task/approval), Northspyre (budget/commitment/invoice/audit) and Procore (WBS) each expose.

### Q3. Which import paths matter, and what do good migration experiences look like?

**Spreadsheets with AI-assisted column mapping.**
- csvbox describes AI mapping as "automatically matching column headers from uploaded CSVs or spreadsheets to your application's data model." https://csvbox.io/resources/ai-column-mapping
- OneSchema says its platform "intelligently maps columns during import and proactively identifies errors" and that users can "get started with OneSchema for free, or talk to the OneSchema sales team"; its pricing page lists a small-team tier with a 1,200 annual file upload limit. https://www.oneschema.co/use-cases/customer-onboarding ; https://oneschema.co/pricing
- Dromo publishes $599/month for Professional with 250 imports included, then $3 per import, with AI-powered mapping on every plan. https://dromo.io/pricing
- Flatfile does not publish pricing; a 2023 Flatirons article cites 2022 data of $6,000/year to $50,000/year+ (older, secondary). A competitor claims Flatfile renamed itself "Obvious" (unverified). https://flatirons.com/blog/flatfile-pricing-how-much-does-flatfile-cost
- ImportKit (competitor blog) lists a Pro plan at EUR 149/month for 100,000 rows monthly (unverified). https://dev.to/importkit/importkit-vs-flatfile-the-best-affordable-alternative-for-small-startups-in-2026-3hda

**Spatial files (shapefile, KML/KMZ, GeoJSON, CSV).**
- ArcGIS Online: shapefiles "must be compressed as a .zip file containing at least the .shp, .shx, and .dbf files. If the shapefile does not include a .prj file, the x,y domain extent must be between -180 and 180 degrees"; KML/KMZ single files or a .zip collection where "Each file is equivalent to one layer"; GeoJSON (.geojson or .json) "must be smaller than 100 MB" to publish; CSVs with coordinate fields or address fields are geocoded on import. https://doc.arcgis.com/en/arcgis-online/reference/supported-items.htm ; https://developers.arcgis.com/documentation/portal-and-data-services/data-services/feature-services/import-data/ ; https://doc.arcgis.com/en/arcgis-online/manage-data/publish-features.htm

**CRM APIs (Salesforce, HubSpot).**
- Salesforce: Enterprise and Professional editions get a base of 100,000 requests per 24 hours plus 1,000 calls per license; Unlimited/Performance get 5,000 per license; Developer Edition 15,000 total; limits "are enforced against the aggregate of all API calls made to the org in a 24-hour period" and are not per user; the hard cap returns HTTP 403 `REQUEST_LIMIT_EXCEEDED`; the REST `/limits` resource reports DailyApiRequests. https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html ; https://developer.salesforce.com/blogs/2024/11/api-limits-and-monitoring-your-api-usage ; https://developer.salesforce.com/docs/platform/api-rest/guide/resources-limits.html
- Salesforce Bulk API 2.0: daily ingest cap of 150,000,000 records per rolling 24 hours; 15,000 daily batch allocation shared with Bulk API; query jobs do not consume batches; 60,000 ms max CPU time (from an older API-version page; verify). https://developer.salesforce.com/docs/atlas.en-us.230.0.api_bulk_v2.meta/api_bulk_v2/bulk_api_2_limits.htm ; https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-common-limits.html
- HubSpot: OAuth integrations are "only subject to the limit of 100 requests per 10 seconds" on Free and Starter; marketplace OAuth apps get 110 requests every 10 seconds per installing account; daily limits apply to API-key integrations, not OAuth; exceeding returns 429; the API limit increase add-on does not raise limits for marketplace apps. https://developers.hubspot.com/docs/api/usage-details ; https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines

**Work-management APIs (Smartsheet, Monday).**
- Smartsheet: 300 requests per minute per API token; resource-intensive calls count as 10; 500 rows per add/update call; sheets up to 20k rows (legacy) or 100k rows (large-scale) and 400 columns; 429 on overage. Webhook scope is fixed at creation; sheet webhooks can be limited to specific columns via `subscope`; a June 2026 changelog/community post removed the sheet-size restriction on webhooks (error codes 5634-5636 removed); July 2026: sheet-level webhooks accept an array of event patterns instead of only `*.*`. https://developers.smartsheet.com/api/smartsheet/guides/limitations ; https://developers.smartsheet.com/api/smartsheet/guides/webhooks/webhook-access ; https://community.smartsheet.com/discussion/146913/webhooks-now-supported-on-large-sheets ; https://www.smartsheet.com/content-center/smartsheet-webhooks-just-got-a-volume-knob
- monday.com: 5M complexity points per query; personal tokens share a 10M-per-minute pool, app tokens get separate 5M read and 5M write budgets; trial/NGO/free accounts drop to 1M; unbounded boards/items/groups queries cost 1,000; maximum nesting depth 6; `items_page` default page 25, max 500; webhooks via `create_webhook` mutation. https://developer.monday.com/api-reference/docs/rate-limits ; https://developer.monday.com/api-reference/reference/items-page ; https://developer.monday.com/api-reference/docs/build-on-monday-with-ai

**Construction (Procore).**
- Webhooks "must be created within a company and/or project scope", with triggers keyed by resource and event type and a deliveries list for troubleshooting; document-revision webhooks send only identifiers so the record must be fetched afterward; API versions in play include v1.0, v2.0 and v4.0 for document-revision hooks. https://developers.procore.com/reference/rest/hooks?version=latest ; https://developers.procore.com/reference/rest/triggers?version=latest ; https://developers.procore.com/documentation/content/document-management-document-revisions
- Procore Extracts is a separate application for pulling project data. https://support.procore.com/faq/which-tools-can-i-extract-project-data-from-using-the-procore-extracts-application

**Deal management (Dealpath).**
- Dealpath's open API reaches "pipeline data, deal analytics, and property information", with published use cases for MRI, Yardi and Salesforce; the FAQ says Dealpath "cannot be connected to loan servicing platforms". A Dealpath MCP connector lets AI tools such as Claude read pipeline and deal data; write access is off by default and must be enabled by IT. https://www.dealpath.com/blog/dealpath-api/ ; https://www.dealpath.com/faq/ ; https://www.dealpath.com/ai/mcp-plp/
- Gap: no public API reference (endpoints, schema, auth) surfaced; G2 reviewers report integrations cost extra. Treat Dealpath import as partner-dependent.

**Documents (SharePoint, Google Drive, Box, Dropbox).**
- Microsoft Graph: drive delta is the recommended sync mechanism; "If you are trying to maintain a full local representation of the items in a folder or a drive, you must use delta for the initial enumeration"; endpoints such as `/sites/{siteId}/drive/root/delta` and `/drives/{drive-id}/root/delta`; delta does not return changes inside a shared folder added to a drive; each SharePoint document library is its own drive; Microsoft recommends delta plus webhooks instead of polling. https://learn.microsoft.com/en-us/graph/api/driveitem-delta?view=graph-rest-1.0 ; https://learn.microsoft.com/onedrive/developer/rest-api/concepts/scan-guidance ; https://learn.microsoft.com/en-za/graph/delta-query-overview
- Google Drive: `changes.getStartPageToken` then `changes.list` with `nextPageToken`; `changes.watch` push notifications carry no detail, so the client still calls `changes.list`. https://developers.google.com/drive/manage-changes ; https://developers.google.com/workspace/drive/api/guides/manage-changes?authuser=6
- Merge File Storage unified API covers Box, Dropbox, Google Drive, OneDrive and SharePoint; only Google Drive and Box support webhooks for real-time permission changes, the others update on the sync schedule; some integrations are labelled Beta or Coming soon on marketing pages. https://www.merge.dev/categories/file-storage-api ; https://help.merge.dev/en/articles/10439047-file-storage-access-control-list-acls
- Gap: Box events API and Dropbox `list_folder`/longpoll specifics were not returned by search; not covered.

**Email ingestion.**
- Northspyre's Data Inbox ingests emailed invoices and documents (see Q1). https://northspyre.com/?p=6184
- Altrio says it turns forwarded emails and attachments into structured deal records; DealRoom connects Outlook/Gmail to log threads and attachments to deals with a person approving AI suggestions (vendor claims). https://altrio.com/deal-sourcing-screening ; https://dealroom.net/pipelineai
- Zapier publishes templates "Create deal intake record from each inbound email". https://zapier.com/templates/details/create-deal-intake-record-from-each-inbound-email
- Gap: no evidence found that Dealpath offers email-to-deal or OM parsing.

**What good migration/onboarding experiences look like.**
- Flatfile: "Time to value (TTV) measures the time from signup to the time users activate. If your data onboarding or migration process relies on time-consuming spreadsheet uploads and follow-up emails to handle the inevitable data errors that arise, you can expect a delay in activations." https://flatfile.com/blog/4-customer-success-metrics-better-data-onboarding/
- Dromo: "A frictionless import experience helps customers achieve success in minutes instead of weeks, greatly shortening time-to-value." https://dromo.io/blog/how-to-improve-customer-experience-through-better-data-onboarding
- Practitioner guidance: step-by-step wizards over a giant settings page; "Just-in-Time Configuration: Only reveal settings when they become relevant to the user's task"; real-time row-level validation with specific messages. https://dev.to/michaelaiglobal/debugging-your-b2b-onboarding-5-critical-bottlenecks-and-how-to-fix-them-with-code-49gc ; https://www.apideck.com/blog/build-better-saas-onboarding-through-automated-data-imports
- Smashing Magazine (2020, older): data onboarding is the high-friction stage where customer patience is most tested; offer white-glove/concierge migration for complex legacy data. https://smashingmagazine.com/2020/10/overcome-data-onboarding-challenges-software-products/
- Flatfile reports Zywave freed up engineer time by up to a third after automating onboarding (vendor case). https://flatfile.com/blog/improving-customer-data-onboarding-flatfile-concierge/
- Unverified: a claim that roughly 70% of churn happens in the first 90 days attributed to a 2026 OnRamp report was only seen second-hand. https://blog.hubspot.com/service/b2b-customer-onboarding-best-practices

### Q4. What templates would a "start from scratch" portfolio need (retail pads, grocery-anchored centres, bank branches, self-storage)?

**Generic development critical path and checklists.**
- Pathway Lending / SimonCRE "Pathway to Development Checklist" (August 2025) splits development into 3 stages: site selection and deal making; development and entitlement; construction and tenant turnover; it lists the professionals involved (architects, landscape architects, civil engineers, site planners, attorneys, lenders, contractors). https://pathwaylending.org/wp-content/uploads/2025/08/Pathway-to-Development_Checklist.pdf
- Adventures in CRE offers a downloadable development due-diligence checklist with 105 pre-filled tasks across 10 sections. https://www.adventuresincre.com/real-estate-development-due-diligence-checklist/
- NAHB's Land Development Checklist covers steps from pre-purchase review through approvals with timeline and cost estimates. https://www.nahb.org/-/media/C2B6D944BE694707A3D87AB3333FE7D2.ashx
- ULI session material: "80% to 90% of project value is created in the pre-development phase"; entitlement factors to track: time, cost, stakeholders, conditions of approval, vesting, fees, entitlement at building permit. https://americas.uli.org/wp-content/uploads/ULI-Documents/LongFundamentals.pdf
- Area Development (Q1 2019, older): "three entitlement issues - zoning, infrastructure, and design regulations, along with the respective costs and associated schedules - generally control the decision to recommend a site". https://www.areadevelopment.com/construction-project-planning/Q1-2019/acing-a-projects-entitlement-phase.shtml
- Propmodo: obtain a zoning report early; "if the proposed use of a site is not permitted by zoning laws, the path to entitlement can be lengthy and difficult." https://propmodo.com/?p=9337
- Crexi developer checklist: parcel size and shape, zoning type and approved uses, existing structures, nearby businesses. https://www.crexi.com/blog/developer-due-diligence-checklist-cre
- Gap: no official ULI or NAIOP critical-path template was found; NAIOP's closest item is a Development magazine article on due-diligence panels. https://blog.naiop.org/?p=13219

**Grocery-anchored centres and retail pads/outparcels.**
- Publix Site Development Checklist (2020 version) items: approved preliminary or lease site plan; current topographic survey and legal description; temporary site access and staging plan; FEMA flood zone mapping and finished floor elevations; pylon sign locations; locations and pad elevations for compactors, generators and pad-mounted transformers; copies of jurisdictional requirements such as lighting restrictions and noise ordinances. https://corporate.publix.com/-/media/documents/design-construction-forms/pdf-forms/publix-site-development-checklist.ashx
- Hinckley Allen: for a ground-leased pad "It should be expected that site plan approval will be required, and the approval process will require planning board approval unless the shopping center owner, in a prior process, had the site pre-approved subject to certain conditions." https://www.hinckleyallen.com/publications/retail-pad-developments-2/
- JD Supra: outparcel issues "need to be addressed and anticipated in the initial lease document that is negotiated with the primary tenant"; developers may record a declaration creating cross-easements. https://jdsupra.com/legalnews/considerations-when-developing-outparcel-42719
- ICSC ground-lease seminar: the entitlement process for a whole-center ground lease "will need to address all that would be required for the development of a shopping center". https://www.icsc.com/uploads/education/Seminar_6__Digging_Deep_into_the_Ground_Lease_Materials.pdf
- Timeline data point (Gaithersburg, MD): file preliminary/final site plan October 21, 2023; Planning Commission action February 2024; anchor grocery opening Q2 2024; pad site opening Q4 2025. https://www.gaithersburgmd.gov/home/showpublisheddocument/12627/638233756430630000
- Phillips Edison publishes an outparcels program page (grocery-anchored REIT). https://www.phillipsedison.com/outparcels

**Bank branches.**
- Financial Brand: "The best sites are free-standing buildings with drive-up capabilities at hard corner intersections with dedicated parking", visibility from both streets, multiple access points. https://thefinancialbrand.com/news/banking-branch-transformation/retail-branch-strategies-banking-site-selection-73428
- Evaluate drive-thru circulation, pedestrian movement, delivery access, emergency access and turning patterns before a purchase or lease becomes binding; feasibility covers zoning, visibility, road access, parking, utilities and construction conditions; score every site against the same weighted criteria. https://rentalrealestate.com/blog/what-branch-site-selection-strategy-covers-before-ground-breaks/
- A practitioner uses a five-minute drive-time trade area and finds daytime household count a better predictor than residential households; "the best site is not simply the parcel with the highest traffic count." https://www.prosightfa.org/insights/betting-the-branch-and-the-dog-ten-things-to-consider-when-opening-a-branch/
- Gap: no published traffic-count minimums or standard branch development timeline found.

**Self-storage.**
- Inside Self-Storage: for a three- or four-story building the average is 12 to 13 months from groundbreaking to turnover; budget roughly six months beyond the original schedule and about 10% more per square foot; zoning may allow self-storage by right, conditional use or rezoning; common mistake is underestimating entitlement time and utility lead times; one developer uses a five-page checklist covering 19 major categories paired with a timeline; software and access control must work by opening. https://www.insideselfstorage.com/self-storage-construction/setting-a-realistic-self-storage-construction-timeline-and-tips-for-sticking-to-it ; https://www.insideselfstorage.com/development/checklist-self-storage-development-success ; https://www.insideselfstorage.com/self-storage-development/the-opening-hurdles-3-critical-steps-in-new-self-storage-development
- Pre-sales schedule starts 16 to 18 months before opening. https://www.insideselfstorage.com/sales/from-construction-to-cash-flow-mastering-self-storage-pre-sales-to-accelerate-lease-up-and-reduce-financial-risk
- Template seller (lower reliability): typical US facility 18-36 months to open. https://financialmodelslab.com/blogs/how-to-open/self-storage-development

**Jurisdiction template example: Charlotte, NC rezoning.**
- City of Charlotte rezoning packet (2026): "generally the process takes four to six months at a minimum"; "After an application has been accepted there are four meetings during the rezoning process"; conditional notes require a second community meeting; the community meeting must not have been held more than six months prior to the public hearing; requirements are in Article 37 of the UDO. https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-07-01-2026.pdf
- Fee schedule (April 2026) defines Conditional Tier 1 (no site plan, limited conditions), Tier 2 (site plan required, under 10 acres), Tier 3 (site plan required, 10 acres or more). https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Fee-Schedule-2026-04-09-2026.pdf
- Data point: petition 2025-126 had Zoning Committee on February 3, 2026 and City Council decision March 23, 2026. https://ww.charmeck.org/docs/Rezoning/2025-PostHSA/2025-126-PostHSA.pdf

**Inference.** Templates should be composed from three layers: (1) asset-type template (retail pad, grocery-anchored centre, bank branch, self-storage) carrying milestone checklists, document checklists (survey, ALTA, Phase I, geotech, traffic study, anchor-approval items from the Publix list), approval gates (LOI, PSA, DD expiry, entitlement, permit, GMP, CO) and RACI; (2) jurisdiction template (Charlotte UDO Article 37 meeting cadence and tiers) that supplies durations and meeting steps; (3) client template (e.g., the grocery chain's or bank's own site criteria and submittal list). Dealpath's model of configurable stages/tasks/dependencies supports exactly this layering.

### Q5. Which integration standards and vendors should an early-stage SaaS adopt, and what do they cost?

**Standards.**
- RFC 9700 (BCP 240), published January 2025, updates RFCs 6749, 6750 and 6819: "Public clients MUST use PKCE"; "PKCE is RECOMMENDED for confidential clients"; "Authorization servers MUST support PKCE" and "MUST mitigate PKCE downgrade attacks"; S256 is currently the only challenge method that does not expose the verifier; servers should publish `code_challenge_methods_supported`. https://www.rfc-editor.org/rfc/rfc9700.html ; https://datatracker.ietf.org/doc/rfc9700/
- Standard Webhooks 1.0.0 (Apache 2.0) is a community spec with signing/verification libraries in several languages; it is "not a specification language" and sits alongside OpenAPI/AsyncAPI. https://github.com/standard-webhooks/standard-webhooks ; https://www.svix.com/blog/standard-webhooks/
- OpenAPI 3.1 has a top-level `webhooks` field for defining outbound webhook operations. https://buildwithfern.com/learn/api-definitions/openapi/endpoints/webhooks.md
- Guidance: sign every delivery, exponential backoff on failure, and "supplement with a polling or reconciliation endpoint for catch-up after downtime. Never rely on webhooks alone for correctness-critical flows." https://alivedise.github.io/backend-engineering-essentials/api-design/webhooks-and-callback-patterns

**Vendors (iPaaS / unified API / embedded integration).**
- Merge Unified: first 3 production linked accounts free; Launch plan $650/month for up to 10 production linked accounts, $65 per additional account, billed on the net-average daily count of the previous month's production Linked Accounts; Professional and Enterprise are contract-based (Enterprise adds Audit Trail, unlimited sandboxes, SLAs). Merge Agent Handler is priced separately on tool calls (Free 2,000 monthly credits; Pro $300/month). https://www.merge.dev/pricing/unified ; https://help.merge.dev/en/articles/6641605-launch-plan-faqs-self-serve-with-merge
- Nango: Free plan and Enterprise (custom); pay-as-you-go "$0.29 / connection / mo" with "$50 in credits each month"; pricing page lists 10 free connections while the changelog says "1,000 free connections still available on the Free plan (unlimited on Free Self-Hosted)" (conflict; verify); free self-hosting covers auth and proxy only, tools/syncs/triggers/MCP require Enterprise. https://nango.dev/pricing/ ; https://nango.dev/docs/updates/product
- Paragon: no public prices; Platform ("Start free"), Pro and Enterprise tiers, quote-based; "unlimited integrations" on every plan; usage lever is "purely based on the number of Connected Users"; Enterprise adds on-premise deployment, dynamic field mapping, SSO, RBAC; startup discounts. https://www.useparagon.com/pricing ; https://www.useparagon.com/blog/merge-vs-nango
- Workato: no published Embedded prices; usage measured in tasks (loops multiply); Skyvia reports Workato Free gives 50,000 one-time credits and Pro starts at $75 a month for 2,500 credits (third-party, unverified); Activepieces cites one high-volume anecdote of $170,000 list negotiated to about $79,900 for ten million tasks (anecdote). https://www.workato.com/predictable-pricing ; https://zapier.com/blog/workato-pricing ; https://skyvia.com/blog/workato-pricing/ ; https://www.activepieces.com/blog/workato-pricing

### Q6. How should outputs leave the system for clients and presentations?

- Dealpath's own positioning: outputs flow to systems of record (Yardi, MRI, Salesforce) via API; Excel does not round-trip. https://www.dealpath.com/faq/
- Buildout automates "creation of brochures, flyers, and offering memorandums from listing data inputs" using templates; pricing listings disagree: TrustRadius CRM edition from $120 per month per user; Software Advice Showcase $199.00/user/mo and Showcase+ $249.00/user/mo billed monthly; PricingSaaS lists Rethink $129/month and Rethink+ $299/month with 7 plans and 1 add-on. https://www.trustradius.com/products/buildout-crm/pricing ; https://www.softwareadvice.com/crm/buildout-profile ; https://pricingsaas.com/companies/buildout ; https://www.capterra.com/p/173044/Buildout/
- ArcGIS StoryMaps: activated only for organizations with the Creator or GIS Professional Basic user type; stories "can be shared with stakeholders via a link, embedded within your website"; viewing does not require an account when shared with everyone; existing web maps and web scenes can be embedded; free public accounts are for noncommercial use and lack embedding web pages, map actions, theme customisation and Google Analytics; Esri pricing is via contact form. https://esri.com/en-us/arcgis/products/arcgis-storymaps/buy ; https://gis.colorado.gov/public/help/en/storymaps/reference/licensing.htm
- ArcGIS Online hosted feature layers accept the same formats Land Logic would export (zipped shapefile, GeoJSON, CSV), so a round-trip to a client's ArcGIS Online org is straightforward. https://doc.arcgis.com/en/arcgis-online/reference/supported-items.htm
- Procore exposes RFI PDFs via API (`/rest/v1.0/projects/{project_id}/rfis` includes PDF retrieval). https://developers.procore.com/reference/rest/rfis?version=latest
- Gap: no evidence of a Power BI or BI connector at Buildout, Dealpath or Northspyre surfaced; Northspyre reviewers complain the software "has no financial reporting capabilities integrated" (GetApp review, 2021 era). https://www.getapp.co.uk/software/2052606/northspyre
- Gap: PowerPoint generation and PDF site-package tooling specifics were not researched beyond Buildout; mark as open.

### Q7. How do collaborative review and client-facing portals work in peer products?

- Dealpath external collaborators get a narrower set of options than internal users and access is limited to the deals they have been given (2021 blog). https://www.dealpath.com/blog/external-collaborators-dealpath/
- A third-party listing says Dealpath's audit trail records user actions tied to documents and workflow steps, with permissions at deal and workflow level (secondary; verify). https://sourceforge.net/software/product/Dealpath/
- Northspyre: vendor hub lets vendors upload invoices, contracts, lien waivers and COIs; budget changes are pending until sign-off with an audit trail. https://www.northspyre.com/vendor-management ; https://www.northspyre.com/budget-management
- Procore: unlimited users including clients, subcontractors and vendors; free accounts with 3 permission levels including view-only for invited projects. https://www.procore.com/pricing ; https://support.procore.com/faq/how-do-permissions-work-for-free-procore-accounts
- Deal-room norms: Intralinks DealCentre activity log shows document access, document changes, permission, and user and group history; DealRoom exposes an Audit Log under Reports. https://support.intralinks.com/hc/en-us/articles/27796553400219 ; https://support.dealroom.net/en/articles/13401335-how-do-i-track-activities-in-the-audit-log
- Guest economics in general tools: Asana paid plans include unlimited free guests; monday.com unlimited free viewers on Basic+, guests from Standard with 4 guests = 1 seat, viewers cannot comment; Smartsheet viewers free on paid plans, free guests on Business and Enterprise (third-party summaries; see Q1). https://hackceleration.com/labs/pricing-index/project-management-software-pricing ; https://wisegrid.co/blog/monday-alternatives/ ; https://saascompared.com/blog/smartsheet-pricing-2026-explained

## Numbers and prices

| Item | Value | As-of date | URL |
|---|---|---|---|
| Merge Unified Launch plan | $650/month, up to 10 production linked accounts; $65 per additional; first 3 free | Page current Dec 2026 (search) | https://www.merge.dev/pricing/unified |
| Merge Agent Handler | Free 2,000 monthly credits; Pro $300/month | Dec 2026 (search) | https://www.merge.dev/pricing/unified |
| Nango pay-as-you-go | $0.29 / connection / mo; $50 credits/month; Free plan 10 connections (pricing page) vs 1,000 (changelog) | Dec 2026 (conflict) | https://nango.dev/pricing/ ; https://nango.dev/docs/updates/product |
| Paragon | Quote-based; Platform / Pro / Enterprise; priced on Connected Users | 2026 | https://www.useparagon.com/pricing |
| Workato Pro (third-party) | $75/month for 2,500 credits; Free 50,000 one-time credits (unverified) | 2026 blog | https://skyvia.com/blog/workato-pricing/ |
| Dromo Professional | $599/month, 250 imports, then $3 per import | Dec 2026 (search) | https://dromo.io/pricing |
| OneSchema small-team tier | 1,200 annual file upload limit; prices not public | Dec 2026 | https://oneschema.co/pricing |
| Flatfile (older, secondary) | $6,000/year to $50,000/year+ | 2022 data in 2023 article | https://flatirons.com/blog/flatfile-pricing-how-much-does-flatfile-cost |
| Smartsheet Pro / Business | $9 and $19 per member per month, billed annually | Dec 2026 FAQ | https://www.smartsheet.com/content/smartsheet-faqs |
| monday.com Free | up to 2 seats; unlimited free viewers Basic+; 4 guests = 1 seat from Standard | 2026 (third party) | https://wisegrid.co/blog/monday-alternatives/ |
| Asana | Free up to 2 users; paid plans unlimited free guests | 2026 (third party) | https://hackceleration.com/labs/pricing-index/project-management-software-pricing |
| Procore | Unlimited users, quote-based annual contract | Dec 2026 | https://www.procore.com/pricing |
| Dealpath | Growth / Professional / Enterprise, quote-based; Capterra placeholder "$0.01 Per Feature, Per Year"; Capterra 4.5 (22 reviews); G2 4.3 (8) | Dec 2026 | https://www.capterra.com/p/164485/Dealpath/ ; https://www.g2.com/products/dealpath/reviews |
| Northspyre | Pricing not published; G2 4.4 (26 reviews); Deal launched Jan 22, 2026 | Jan 2026 | https://www.g2.com/products/Northspyre/reviews ; https://www.businesswire.com/news/home/20260122366462/en |
| Buildout | $120/user/mo (TrustRadius); Showcase $199, Showcase+ $249/user/mo (Software Advice); Rethink $129, Rethink+ $299/mo (PricingSaaS) | 2026 listings (conflicting) | https://www.softwareadvice.com/crm/buildout-profile ; https://pricingsaas.com/companies/buildout |
| Salesforce API | 100,000 + 1,000/license per 24 h (Enterprise/Professional); 5,000/license (Unlimited/Performance); 15,000 (Developer) | Dec 2026 | https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html |
| Salesforce Bulk API 2.0 | 150,000,000 records per rolling 24 h; 15,000 batches/day shared | Older API version page | https://developer.salesforce.com/docs/atlas.en-us.230.0.api_bulk_v2.meta/api_bulk_v2/bulk_api_2_limits.htm |
| HubSpot OAuth | 100 requests / 10 s (Free, Starter); 110 / 10 s per installing account for marketplace apps | Dec 2026 | https://developers.hubspot.com/docs/api/usage-details |
| Smartsheet API | 300 req/min per token; 500 rows per call; 20k/100k rows, 400 columns | Dec 2026 | https://developers.smartsheet.com/api/smartsheet/guides/limitations |
| monday.com API | 5M complexity per query; 10M/min personal tokens; 5M read + 5M write app tokens; 1M trial/free; nesting max 6; items_page max 500 | Dec 2026 | https://developer.monday.com/api-reference/docs/rate-limits |
| Procore WBS | 3 default segments + up to 10 custom segments | 2022-2023 docs | https://support.procore.com/products/online/user-guide/company-level/admin/tutorials/about-work-breakdown-structure |
| ArcGIS Online GeoJSON publish limit | under 100 MB | Dec 2026 | https://doc.arcgis.com/en/arcgis-online/manage-data/publish-features.htm |
| Charlotte rezoning | "four to six months at a minimum"; four meetings; Tier 1/2/3 (10-acre threshold) | July 2026 packet; April 2026 fee schedule | https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-07-01-2026.pdf |
| Self-storage construction | 12 to 13 months groundbreaking to turnover (3-4 storey); add ~6 months and ~10%/sq ft contingency | Trade press, undated in result | https://www.insideselfstorage.com/self-storage-construction/setting-a-realistic-self-storage-construction-timeline-and-tips-for-sticking-to-it |
| Adventures in CRE checklist | 105 tasks, 10 sections | Undated | https://www.adventuresincre.com/real-estate-development-due-diligence-checklist/ |
| North Development case | invoice approval 25 days to 5; $1.5 billion pipeline | Vendor case study | https://www.northspyre.com/case-study/north-development-case-study-northspyre |
| RFC 9700 | Published January 2025; BCP 240 | Jan 2025 | https://www.rfc-editor.org/rfc/rfc9700.html |

## Implications for Land Logic

1. **Model the pipeline the way Dealpath does, the money the way Northspyre/Procore do, and add the parcel.** Adopt: Portfolio > Program > Project > Site/Parcel + Deal; configurable Pipeline > Stage > Task with dependencies that shift milestone projections; Approval gates with pending state, actor, timestamp and immutable audit log; Document versions linked to tasks/gates; Budget lines with WBS-style segments (cost code + cost type required, custom segments optional, cap at ten like Procore); Jurisdiction as a first-class entity carrying process templates. Geometry on Site/Parcel is the differentiator none of the peers have.
2. **Ship three importers in the MVP, in this order: (a) Excel/CSV with AI column mapping (build on Dromo/OneSchema or in-house with an LLM over headers and sample rows, validating row-by-row during upload), (b) spatial files (zipped shapefile, KML/KMZ, GeoJSON, CSV with coordinates/addresses, mirroring ArcGIS Online's accepted formats and 100 MB GeoJSON limit), (c) Google Drive / SharePoint / Box / Dropbox document linking via delta/changes APIs or Merge's file-storage unified API.** CRM (Salesforce, HubSpot) and work-management (Smartsheet, Monday) connectors come next and must be built with batching and backoff because of hard per-org limits (Salesforce 24-hour aggregate; HubSpot 100/10 s; Smartsheet 300/min; Monday complexity budgets).
3. **Treat Dealpath and Procore as partner integrations, not self-serve imports.** Dealpath's API is enterprise-gated with no public reference and customers report integration surcharges; Procore's API is public but versioned per tool (v1.0/v2.0/v4.0) and scoped company/project. Offer a "bring your Dealpath export" CSV path for small firms and a partner-built sync for segment 3.
4. **Make email a first-class intake channel.** Northspyre's Data Inbox and Altrio/DealRoom show the pattern: a per-portfolio inbound address, AI extraction of OM/LOI/invoice fields, human approval before records are created. This directly serves the "older professionals in natural language" goal because forwarding an email is zero-training.
5. **Build templates as composable layers** (asset type x jurisdiction x client). Seed asset-type templates from Pathway Lending's three stages, Adventures in CRE's 105 tasks, Publix's site development checklist (grocery), Financial Brand/ProSight branch criteria (bank) and Inside Self-Storage's 12-13 month build and 16-18 month pre-sale windows (storage). Seed the first jurisdiction template from Charlotte's UDO Article 37 process (four meetings, 4-6+ months, Tier 1/2/3). Let customers fork templates; store RACI on the template so it propagates to tasks.
6. **Onboarding UX: measure time-to-first-imported-portfolio.** Use a wizard with just-in-time configuration, row-level validation, and a concierge/white-glove migration option for segment 2 and 3 customers moving off Smartsheet/Monday/Dealpath. Expect import to be the activation moment.
7. **Integration platform choice.** For the first 12 months, Nango's pay-as-you-go ($0.29/connection/month plus $50 credits, or its free tier) or Merge Launch ($650/month for 10 linked accounts) are the only publicly priced options; Paragon and Workato are quote-only. Merge's file-storage category is attractive for document linking; a custom OAuth layer per RFC 9700 remains necessary for Esri, Salesforce and HubSpot regardless. Decide per connector: unified API where the model is commodity (files, CRM), direct where the model is bespoke (ArcGIS, Procore, Dealpath).
8. **Public API from day one.** Publish an OpenAPI 3.1 spec including the `webhooks` section, OAuth 2.0 authorization-code with PKCE (S256) and client-credentials for server integrations, Standard-Webhooks-signed events with exponential backoff and a reconciliation (list-changes-since) endpoint. Segment 3's security review will ask for exactly these plus the audit log.
9. **Outputs.** Offer (a) a shareable, permissioned web link (view/comment without a seat, like Asana guests and monday viewers), (b) PDF site package / OM generated from templates (Buildout's model), (c) export to the client's ArcGIS Online as hosted feature layers and optionally a StoryMap (requires the client's Creator user type), (d) Excel export of pipeline and budget tables. Do not build a BI connector in v1; expose a read API and document Power BI/Tableau via OData/REST later (open question).
10. **Collaboration and seats.** Follow Procore/Asana expectations: external reviewers (clients, jurisdiction staff, consultants) should not consume paid seats; internal editors do. Deal-level and workflow-level permissions, comment threads on tasks and documents, and an exportable audit trail (Intralinks/DealRoom pattern) are table stakes for segment 2 and 3.

## Open questions

- Dealpath API: what is the actual endpoint/schema and commercial gating? No public reference surfaced; needs a partner conversation.
- Northspyre: is it independent or acquired (one listing says "Acquired"), and does it expose a public API beyond accounting connectors? Which project-volume figure ($200B vs $500B) is current?
- Nango free tier: 10 or 1,000 connections? Pricing page and changelog conflict.
- Flatfile's current branding and pricing ("Obvious" rename unverified).
- Share of CRE brokers/developers running pipelines in spreadsheets: no 2025-2026 figure found; the 2025 CARW survey PDF may contain adoption percentages.
- Box events API and Dropbox cursor/longpoll specifics were not retrieved.
- Smartsheet/Monday/Asana guest and viewer rules were taken from third-party 2026 summaries; verify on vendor pricing pages.
- Bank-branch and grocery-anchored development: no standard duration benchmarks found; need practitioner interviews (the founder's first prospect's grocery and bank clients are the obvious source).
- BI connectors and PowerPoint generation in peer products: not found; decide whether to build or defer.
- Yardi, Juniper Square, MS Project and Primavera P6: no user-sentiment evidence gathered for development pipeline use.

## Sources

1. https://www.dealpath.com/blog/dealpath-api/
2. https://www.dealpath.com/faq/
3. https://www.dealpath.com/ai/mcp-plp/
4. https://www.dealpath.com/development/
5. https://www.dealpath.com/lending/
6. https://www.dealpath.com/deal-pipeline-management/
7. https://www.dealpath.com/dispositions/
8. https://www.dealpath.com/case-studies/affinius-capital/
9. https://www.dealpath.com/wp-content/uploads/2022/03/PS_ImplementationGuide.pdf
10. https://www.dealpath.com/blog/external-collaborators-dealpath/
11. https://www.dealpath.com/wp-content/uploads/2021/01/Dealpath-Fast-Facts.pdf
12. https://www.capterra.com/p/164485/Dealpath/
13. https://www.capterra.ca/software/164485/dealpath
14. https://www.g2.com/products/dealpath/reviews
15. https://sourceforge.net/software/product/Dealpath/
16. https://www.northspyre.com/budget-management
17. https://www.northspyre.com/real-estate-project-management-financial-planning-software
18. https://www.northspyre.com/northspyre-accounting-integrations
19. https://www.northspyre.com/vendor-management
20. https://www.northspyre.com/case-study/north-development-case-study-northspyre
21. https://www.northspyre.com/blog/introducing-northspyre-deal/
22. https://northspyre.com/?p=6184
23. https://www.businesswire.com/news/home/20260122366462/en
24. https://www.businesswire.com/news/home/20260108193626/en
25. https://www.g2.com/products/Northspyre/reviews
26. https://www.capterra.com/p/239377/Northspyre/
27. https://www.getapp.co.uk/software/2052606/northspyre
28. https://www.procore.com/pricing
29. https://www.procore.com/jobsite/understanding-procores-pricing-model
30. https://www.larksuite.com/blog/procore-pricing
31. https://support.procore.com/faq/how-do-permissions-work-for-free-procore-accounts
32. https://support.procore.com/products/online/user-guide/company-level/admin/tutorials/about-work-breakdown-structure
33. https://procore.github.io/documentation/tutorial-wbs
34. https://support.procore.com/faq/what-is-a-budget-code-in-procores-wbs
35. https://developers.procore.com/reference/rest/rfis?version=latest
36. https://developers.procore.com/reference/rest/hooks?version=latest
37. https://developers.procore.com/reference/rest/triggers?version=latest
38. https://developers.procore.com/documentation/content/document-management-document-revisions
39. https://support.procore.com/faq/which-tools-can-i-extract-project-data-from-using-the-procore-extracts-application
40. https://developers.smartsheet.com/api/smartsheet/guides/limitations
41. https://developers.smartsheet.com/api/smartsheet/guides/webhooks/webhook-access
42. https://community.smartsheet.com/discussion/146913/webhooks-now-supported-on-large-sheets
43. https://www.smartsheet.com/content-center/smartsheet-webhooks-just-got-a-volume-knob
44. https://www.smartsheet.com/content/smartsheet-faqs
45. https://developer.monday.com/api-reference/docs/rate-limits
46. https://developer.monday.com/api-reference/reference/items-page
47. https://developer.monday.com/api-reference/docs/build-on-monday-with-ai
48. https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html
49. https://developer.salesforce.com/blogs/2024/11/api-limits-and-monitoring-your-api-usage
50. https://developer.salesforce.com/docs/platform/api-rest/guide/resources-limits.html
51. https://developer.salesforce.com/docs/atlas.en-us.230.0.api_bulk_v2.meta/api_bulk_v2/bulk_api_2_limits.htm
52. https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-common-limits.html
53. https://developers.hubspot.com/docs/api/usage-details
54. https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines
55. https://learn.microsoft.com/en-us/graph/api/driveitem-delta?view=graph-rest-1.0
56. https://learn.microsoft.com/onedrive/developer/rest-api/concepts/scan-guidance
57. https://learn.microsoft.com/en-za/graph/delta-query-overview
58. https://developers.google.com/drive/manage-changes
59. https://developers.google.com/workspace/drive/api/guides/manage-changes?authuser=6
60. https://www.merge.dev/pricing/unified
61. https://help.merge.dev/en/articles/6641605-launch-plan-faqs-self-serve-with-merge
62. https://www.merge.dev/categories/file-storage-api
63. https://docs.merge.dev/merge-unified/filestorage/integrations/overview
64. https://www.merge.dev/blog/guide-to-document-and-file-storage-apis-and-integrations
65. https://help.merge.dev/en/articles/10439047-file-storage-access-control-list-acls
66. https://nango.dev/pricing/
67. https://nango.dev/docs/updates/product
68. https://www.useparagon.com/pricing
69. https://www.useparagon.com/blog/merge-vs-nango
70. https://www.workato.com/predictable-pricing
71. https://zapier.com/blog/workato-pricing
72. https://skyvia.com/blog/workato-pricing/
73. https://www.activepieces.com/blog/workato-pricing
74. https://www.rfc-editor.org/rfc/rfc9700.html
75. https://datatracker.ietf.org/doc/rfc9700/
76. https://github.com/standard-webhooks/standard-webhooks
77. https://www.svix.com/blog/standard-webhooks/
78. https://buildwithfern.com/learn/api-definitions/openapi/endpoints/webhooks.md
79. https://alivedise.github.io/backend-engineering-essentials/api-design/webhooks-and-callback-patterns
80. https://csvbox.io/resources/ai-column-mapping
81. https://www.oneschema.co/use-cases/customer-onboarding
82. https://oneschema.co/pricing
83. https://dromo.io/pricing
84. https://dromo.io/blog/how-to-improve-customer-experience-through-better-data-onboarding
85. https://flatirons.com/blog/flatfile-pricing-how-much-does-flatfile-cost
86. https://dev.to/importkit/importkit-vs-flatfile-the-best-affordable-alternative-for-small-startups-in-2026-3hda
87. https://flatfile.com/blog/4-customer-success-metrics-better-data-onboarding/
88. https://flatfile.com/blog/improving-customer-data-onboarding-flatfile-concierge/
89. https://dev.to/michaelaiglobal/debugging-your-b2b-onboarding-5-critical-bottlenecks-and-how-to-fix-them-with-code-49gc
90. https://www.apideck.com/blog/build-better-saas-onboarding-through-automated-data-imports
91. https://smashingmagazine.com/2020/10/overcome-data-onboarding-challenges-software-products/
92. https://blog.hubspot.com/service/b2b-customer-onboarding-best-practices
93. https://doc.arcgis.com/en/arcgis-online/reference/supported-items.htm
94. https://developers.arcgis.com/documentation/portal-and-data-services/data-services/feature-services/import-data/
95. https://doc.arcgis.com/en/arcgis-online/manage-data/publish-features.htm
96. https://esri.com/en-us/arcgis/products/arcgis-storymaps/buy
97. https://gis.colorado.gov/public/help/en/storymaps/reference/licensing.htm
98. https://motioncre.com/resources/deal-tracker-spreadsheet
99. https://titleman.ai/resources/blog/dealpath-vs-excel
100. https://morainecre.com/software/deal-management/dealpath/alternatives
101. https://morainecre.com/software/deal-management
102. https://creflow.pro/blog/dealpath-alternatives
103. https://www.buildout.com/papers/the-commercial-real-estate-tech-maturity-model
104. https://www.buildout.com/blog-posts/survey-scores-brokers-appetite-for-cre-tech
105. https://go.buildout.com/hubfs/BO-The_Ultimate_CRM_Guide-2024.pdf
106. https://carw.com/wp-content/uploads/2025/05/CARW-Data-Survey-One-sheet.pdf
107. https://www.trustradius.com/products/buildout-crm/pricing
108. https://www.softwareadvice.com/crm/buildout-profile
109. https://pricingsaas.com/companies/buildout
110. https://www.capterra.com/p/173044/Buildout/
111. https://saascompared.com/blog/smartsheet-pricing-2026-explained
112. https://wisegrid.co/blog/monday-alternatives/
113. https://hackceleration.com/labs/pricing-index/project-management-software-pricing
114. https://www.smartsuite.com/blog/monday-com-vs-asana-vs-smartsuite
115. https://pathwaylending.org/wp-content/uploads/2025/08/Pathway-to-Development_Checklist.pdf
116. https://www.adventuresincre.com/real-estate-development-due-diligence-checklist/
117. https://www.nahb.org/-/media/C2B6D944BE694707A3D87AB3333FE7D2.ashx
118. https://americas.uli.org/wp-content/uploads/ULI-Documents/LongFundamentals.pdf
119. https://www.areadevelopment.com/construction-project-planning/Q1-2019/acing-a-projects-entitlement-phase.shtml
120. https://propmodo.com/?p=9337
121. https://www.crexi.com/blog/developer-due-diligence-checklist-cre
122. https://blog.naiop.org/?p=13219
123. https://corporate.publix.com/-/media/documents/design-construction-forms/pdf-forms/publix-site-development-checklist.ashx
124. https://www.hinckleyallen.com/publications/retail-pad-developments-2/
125. https://jdsupra.com/legalnews/considerations-when-developing-outparcel-42719
126. https://www.icsc.com/uploads/education/Seminar_6__Digging_Deep_into_the_Ground_Lease_Materials.pdf
127. https://www.gaithersburgmd.gov/home/showpublisheddocument/12627/638233756430630000
128. https://www.phillipsedison.com/outparcels
129. https://thefinancialbrand.com/news/banking-branch-transformation/retail-branch-strategies-banking-site-selection-73428
130. https://rentalrealestate.com/blog/what-branch-site-selection-strategy-covers-before-ground-breaks/
131. https://www.prosightfa.org/insights/betting-the-branch-and-the-dog-ten-things-to-consider-when-opening-a-branch/
132. https://www.insideselfstorage.com/self-storage-construction/setting-a-realistic-self-storage-construction-timeline-and-tips-for-sticking-to-it
133. https://www.insideselfstorage.com/development/checklist-self-storage-development-success
134. https://www.insideselfstorage.com/self-storage-development/the-opening-hurdles-3-critical-steps-in-new-self-storage-development
135. https://www.insideselfstorage.com/sales/from-construction-to-cash-flow-mastering-self-storage-pre-sales-to-accelerate-lease-up-and-reduce-financial-risk
136. https://financialmodelslab.com/blogs/how-to-open/self-storage-development
137. https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-07-01-2026.pdf
138. https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Fee-Schedule-2026-04-09-2026.pdf
139. https://ww.charmeck.org/docs/Rezoning/2025-PostHSA/2025-126-PostHSA.pdf
140. https://altrio.com/deal-sourcing-screening
141. https://dealroom.net/pipelineai
142. https://zapier.com/templates/details/create-deal-intake-record-from-each-inbound-email
143. https://support.intralinks.com/hc/en-us/articles/27796553400219
144. https://support.dealroom.net/en/articles/13401335-how-do-i-track-activities-in-the-audit-log

## Verification (adversarial pass)

Pass date: 27 December 2026. Method: each claim below was attacked with independent WebSearch queries restricted where possible to the vendor's or agency's own domain; primary sources preferred. Verdicts: confirmed / refuted / needs_nuance / unverified.

### Verdicts on the 14 decision-relevant claims

1. **Northspyre Deal launched 22 January 2026** — CONFIRMED. Business Wire release and Northspyre product/blog pages agree on the date and positioning (sourcing to close, pipeline plus pro forma). https://www.businesswire.com/news/home/20260122366462/en
2. **Northspyre is "Acquired" (Moraine CRE listing)** — REFUTED. PitchBook (2026 profile) describes Northspyre as privately held, venture-backed (CRV, Craft Ventures, Tamarisc); Tracxn lists no acquisition; last disclosed round is a $25M Series B (Feb 2022). Treat the Moraine CRE tag as a listing error. https://pitchbook.com/profiles/company/234573-67
3. **Northspyre "over $200 billion" vs "over $500 billion" in projects** — NEEDS_NUANCE. Both figures are vendor-reported and inconsistent: the Jan 2026 press boilerplate says $200B+, Northspyre's own 2025 year-in-review blog says $500B+, and Commercial Observer (Nov 2025) reports the figure "revised to $600 billion". Do not cite any single number as fact. https://www.northspyre.com/blog/northspyre-2025-year-in-review
4. **Dromo Professional $599/month, 250 imports, then $3/import** — CONFIRMED (vendor page). Professional is month-to-month, files up to 100k rows; Enterprise is custom with unlimited production imports. https://dromo.io/pricing
5. **Merge Unified Launch $650/month for up to 10 production linked accounts, $65 each additional, first 3 free** — CONFIRMED (vendor). A Merge blog post from late Dec 2026 restates exactly these terms; older Merge integration pages omit the 3-free tier, so the free tier is the newer term. Logs on Free/Launch are retained only 3 days. https://www.merge.dev/pricing/unified
6. **Nango $0.29/connection/month, $50 credits; Free tier 10 vs 1,000 connections** — NEEDS_NUANCE. The pricing page and several current Nango blog posts say Free = 10 connections and pay-as-you-go = $0.29/connection with a $50 monthly minimum that is returned as $50 of usage credit; the 1,000-connection figure appears only in an older changelog entry and should be treated as stale. https://nango.dev/pricing/
7. **Smartsheet Pro $9 and Business $19 per member/month billed annually** — CONFIRMED, with nuance. The pricing page shows Pro $12 monthly / $9 yearly and Business $24 monthly / $19 yearly; Business requires 3+ members; Pro has no Guests (only Members and Contributors, external users read-only, 10-editor cap), Business and Enterprise include unlimited free Guests. https://www.smartsheet.com/pricing ; https://help.smartsheet.com/articles/520100-user-types
8. **Salesforce API: 100,000 + 1,000/licence per 24 h (Enterprise/Professional), 5,000/licence (Unlimited/Performance), 15,000 (Developer); aggregate per org** — CONFIRMED on Salesforce's limits cheat sheet. Nuance: the daily limit is "soft" for paid production orgs with an overage allowance before the hard cap; Developer/trial/sandbox orgs get no overage. https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html
9. **HubSpot OAuth 100 requests/10 s (Free, Starter); marketplace apps 110/10 s per installing account; add-on does not raise marketplace limits** — CONFIRMED on HubSpot usage guidelines. Nuance: HubSpot raised public-app burst from 100 to 110 per 10 s (changelog); the marketplace certification page still cites 100, so expect inconsistency across HubSpot docs; CRM Search API is excluded from the 110 figure. https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines
10. **monday.com guest/viewer rules ("unlimited free viewers on Basic and higher", "4 single-board guests billed as 1 seat", viewers can't comment)** — NEEDS_NUANCE. monday's support docs say viewers are unlimited and free on every plan (not only Basic+); on Standard "up to three guests for free on the account level" and "every fourth guest will be considered a paid member" (Pro/Enterprise unlimited guests; no guests on Free/Basic); viewers cannot add or like updates. Replace the "4 guests = 1 seat" wording. https://support.monday.com/hc/en-us/articles/360002144900-User-types-explained
11. **Dealpath: "no public API reference surfaced"; packages Growth/Professional/Enterprise** — NEEDS_NUANCE. A public API reference does exist (Stoplight, dealpath.stoplight.io/docs/dealpath-api; base api.dealpath.com; bearer token provisioned by Dealpath; catalogs list ~36-90 endpoints over assets, deals, properties, funds, loans, leases). Commercially it is still gated: Dealpath's plans page lists only Professional and Enterprise (no "Growth"), puts "Open API", SSO and sandboxes on Enterprise, the TOS ties API scope to the Order Form, FAQ says plans typically include a minimum of five users, and MCP is "included at no additional cost" only for Enterprise clients. https://www.dealpath.com/plans/ ; https://apis.io/providers/dealpath/
12. **Flatfile renamed "Obvious" (listed as unverified)** — CONFIRMED with nuance. Flatfile's own support article (3 Dec 2025) says the company is now Obvious while the Flatfile product continues unchanged; Obvious is a separate AI "agent workspace" product, free during early access. The notes' older $6k-$50k/yr Flatfile pricing remains unverified. https://support.flatfile.com/articles/2415214901-about-the-flatfile-rebrand
13. **Buildout pricing ($120/user/mo TrustRadius; Showcase $199, Showcase+ $249; Rethink $129, Rethink+ $299)** — NEEDS_NUANCE. Aggregators (SaaSworthy, GetApp, Capterra) agree on Showcase $199 and Showcase+ $249 per broker/month but add a $275/month platform fee; Rethink CRM $129/user/mo; Buildout's own pricing page shows "Prospect by Buildout $149 per user/mo" and does not publish Showcase/Rethink figures; the TrustRadius $120 figure was not corroborated. https://www.buildout.com/pricing ; https://www.saasworthy.com/product/buildout/pricing
14. **ArcGIS Online GeoJSON must be under 100 MB to publish** — CONFIRMED (Esri docs, Online and Enterprise). Nuance: publishing from a URL may fail above 50 MB, adding a GeoJSON to a map without publishing is capped at 50 MB, and files over 10 MB must be published as a hosted layer. https://doc.arcgis.com/en/arcgis-online/manage-data/publish-features.htm

### Additional spot checks (all confirmed on primary sources)

- Procore WBS: up to ten custom segments plus the three defaults; Sub Job counts as one of 13 total when enabled; custom segments not supported with the ERP Integrations tool. https://support.procore.com/products/online/user-guide/company-level/admin/tutorials/about-work-breakdown-structure
- Procore "will never charge you for adding more users": vendor marketing is accurate as stated, but pricing is set by product and Annual Construction Volume (ACV), so it is not free of volume-based cost. https://www.procore.com/pricing
- RFC 9700 = BCP 240, published January 2025; public clients MUST use PKCE, S256 only. https://www.rfc-editor.org/info/rfc9700/
- Charlotte rezoning: "four to six months at a minimum", four meetings, Tier 1/2/3 with 10-acre threshold confirmed in the 2026-07-15 packet; note the notes cite a packet URL dated 07-01-2026 while the city's current files are dated 2026-04-09 and 2026-07-15; fee amounts (2026-07-15 packet: Conventional $8,140, Tier 1 $12,840, Tier 2 $18,865, Tier 3 $24,315) differ from the FY2026 schedule effective 1 July 2025. https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-2026-07-15.pdf
- ArcGIS StoryMaps requires Creator, Professional or Professional Plus user types to author; Viewer/Contributor/Mobile Worker can only view; the Storyteller user type was retired (not sold since 1 Dec 2022). https://doc.esri.com/en/arcgis-storymaps/latest/reference/licensing.html
- Dealpath SOC 2 Type 2: current TOS states SOC 2 Type 2 certification with annual third-party audit (the 2021 fast-facts sheet is superseded). https://www.dealpath.com/tos/
- Salesforce Bulk API 2.0: 150,000,000 records per rolling 24 h; 15,000 batches/day shared with classic Bulk API; query jobs do not consume batches. https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-bulkapi.html
- Smartsheet API: 300 requests/min per token; attachments and cell history carry a 10x multiplier (30/min). https://developers.smartsheet.com/api/smartsheet/guides/limitations
- monday.com API: 5M complexity per query; 10M/min personal tokens (1M trial/free); app tokens 5M read + 5M write per minute; agents get 20M/min. Daily call caps also apply (Free 200, Standard/Basic 1,000, Pro 10,000, Enterprise 25,000) and were not in the notes. https://developer.monday.com/api-reference/docs/rate-limits
- Asana: guests do not consume seats (help centre). https://help.asana.com/s/article/asana-subscriptions-and-pricing?language=en_US
- Adventures in CRE checklist: 105 tasks across 10 sections (the page itself inconsistently says "six sections" in one passage). https://www.adventuresincre.com/real-estate-development-due-diligence-checklist/
- Inside Self-Storage: 12-13 months groundbreaking to turnover for 3-4 storey; corroborated by a TractIQ/ARCO-Murray dataset (100+ projects, 2016-2026) with a median build of 11.6 months. https://www.insideselfstorage.com/self-storage-construction/self-storage-construction-benchmarks-and-targets-from-day-one-to-facility-completion

### Claims to treat with caution

- Vendor marketing presented as fact: Procore "never charge for adding users" (true, but priced on construction volume); Northspyre North Development case (25 days to 5, 80%, $1.5B pipeline); Flatfile/Zywave "engineer time freed by a third"; Dromo "success in minutes instead of weeks"; Dealpath "dynamically shift milestone date projections"; Altrio/DealRoom email-to-deal claims; Buildout surveys (64/100 tech score, "37% investing in CRM") are vendor-run and undated.
- Vendor-reported volume figures: Northspyre $200B / $500B / $600B are irreconcilable; cite none.
- Third-party-only figures: Workato $75/month and 50,000 credits (Skyvia); the $170k-to-$79.9k Workato anecdote; ImportKit EUR 149; Flatfile $6k-$50k/yr (2022); TrustRadius Buildout $120; Titleman.ai, Moraine CRE and CREFlow comparison pages (Moraine's "Acquired" tag is wrong).
- Review-site statistics (Capterra 4.5/22, G2 4.3/8 for Dealpath; G2 4.4/26 for Northspyre; mostly 2021-era reviews) are small samples and not evidence of product quality.
- Claims in the notes without a URL: the "Inference (not sourced)" data-model paragraph in Q2 and the "Inference" template paragraph in Q4 are explicitly labelled as the researcher's synthesis; the "roughly 70% of churn in the first 90 days" OnRamp figure is second-hand; the CARW survey percentages were never read.
- Conflicting vendor documentation: HubSpot 100 vs 110 per 10 s; Nango 10 vs 1,000 free connections; Smartsheet "Viewer" vs "Contributor" terminology; monday.com daily-call caps differ between its rate-limit and AI pages; Charlotte fee schedules differ between the FY2026 schedule and the July 2026 packet.
- Dealpath "no public API reference" (Q3 gap and Implication 3) is overstated: a Stoplight reference exists; the real constraint is commercial (Enterprise plan, Order Form scope, 5-user minimum).
- monday.com guest wording ("4 single-board guests billed as 1 seat") should be replaced with monday's own rule (3 free guests on Standard, 4th billed; unlimited free viewers on all plans).
- Smartsheet "viewers free on paid plans": on Pro, external collaborators are read-only and editors are capped at 10; Guests exist only on Business/Enterprise.
