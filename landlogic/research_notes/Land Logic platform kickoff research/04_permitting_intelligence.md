# 04. Permit Research Intelligence: entitlement and permitting feasibility research, data, AI approaches, vendors, accuracy and liability

Research date: 2026-12-27. Geography: United States, with North Carolina / Southeast examples. Method: web search only (WebFetch unavailable); vendor pages were pulled through domain-restricted searches, so vendor figures are the vendors' own claims unless otherwise noted. Anything I could not confirm is marked **unverified**.

## Summary

A "Permit Research Intelligence" tier is credible because the underlying work is still largely manual, slow and expensive: a single-site commercial zoning report from an established vendor costs roughly $700-$850 and takes two to three weeks (NV5), Charlotte's own rezoning packet says a rezoning takes "four to six months at a minimum", and the first comprehensive U.S. construction-timeline study (D'Amico, Soltas, Wang, Sept. 2026) finds the chance a standard multifamily project is approved within six months fell from 71% in 2000 to 44% in 2025. Structured inputs now exist to automate large parts of this: Zoneomics sells parcel-level zoning data and a natural-language zoning API with published prices (from $134/month); Shovels sells nationwide permit records (4,150+ jurisdictions, ~85% of population) and a beta "Decisions" dataset of zoning/planning board outcomes (600+ cities) with API access on a free tier; Accela, Tyler EnerGov and OpenGov all expose REST APIs, though each requires the agency to authorize access and none provides a cross-jurisdiction feed. Well-funded operators (Pulley $64M in Nov. 2026, PermitFlow $54M Dec. 2025, GreenLite $49.5M) pair AI research with licensed humans and sell permit outcomes, not software seats, which leaves room for a data-plus-workflow product aimed at site selection. Peer-reviewed and working-paper evidence puts LLM extraction of zoning rules at roughly 85-96% accuracy on well-defined questions but much lower (40-70%) on continuous values and multi-section reasoning, and the Urban Institute's Minneapolis test found retrieval, not generation, was the failure point; so the tier must be designed around citations, "last reviewed" dates, confidence flags and a human-verification path. The legal environment is moving in Land Logic's favor: Florida (2025-2026), Texas SB 840 (effective Sept. 1, 2025), Georgia SB 447 (effective July 1, 2026) and Tennessee PC 1044 (effective Jan. 1, 2027) all impose review deadlines or by-right approvals, while North Carolina's 2025 shot-clock bill (S205) stalled in the House and only narrower changes were enacted in S.L. 2025-94. Every vendor examined disclaims accuracy and liability; municipal zoning letters themselves are non-binding in NC, so the product's output must be framed as research that feeds a professional decision, never as a determination.

## Findings

### KQ1. How practitioners research a jurisdiction today, and how long it takes

**Takeaway.** Research is a chain of code lookups on third-party code hosts, GIS checks, staff conversations and a required pre-application meeting, followed (for transactions) by a paid zoning report; the report alone is a two- to three-week, $700-$850 item, and the whole feasibility-plus-pre-application phase is typically measured in months.

Cited findings:
- Codes are published by a small set of hosts. American Legal Publishing says it "currently serves more than 3,000 municipal and county clients nationwide" (https://amlegal.com/american-legal-difference). A separate American Legal page refers to a Code Library "of more than 1900 municipalities" (page URL not captured; amlegal.com). CivicPlus, which owns Municode Codification, says it hosts "thousands" of municipal codes (https://www.civicplus.com/municode). eCode360 is the General Code / American Legal platform now under ICC (https://ecode360.com/help/BR0697/users). I found no authoritative current count for Municode or eCode360 (gap).
- None of the three code hosts publishes an official developer API. Community projects document an *unofficial* Municode API and warn the endpoints "may change" and that rate limiting may apply (https://glama.ai/mcp/servers/@Skatterbrainz/MunicipalMCP/blob/735079c2ca5be9c365c12f7cbd91e721b0819155/README.md); another project scrapes the Municode library (https://www.github.com/noclocks/municode-scraper). Zoneomics republishes municipal ordinance text on its own site (e.g., https://www.zoneomics.com/code/federal-way-WA/chapter_2).
- Charlotte requires a pre-submittal meeting before a rezoning is filed, booked through Accela Citizen Access (https://charlottenc.gov/Growth-and-Development/Planning-and-Development/Rezoning). The City's Land Development pre-submittal meetings for non-residential projects carry no fee (https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/pre-submittal).
- Charlotte's rezoning application packet (dated 07-01-2026) says the process "takes four to six months at a minimum" and that "after an application has been accepted there are four meetings during the rezoning process" (https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-07-01-2026.pdf).
- NV5 (a national zoning-report vendor) advises allowing "two or three weeks within your due diligence time frame for the standard zoning report" and says "a single-site project is likely to cost $700-$850 including municipality fees" (https://www.nv5.com/real-estate-transaction-services/commercial-zoning/zoning-faqs/).
- LightBox PZR, the best-known zoning report brand, markets a tiered Executive Summary Report / full PZR Report; the full PZR covers conformance status, historical document review and violation searches. No price list was found (https://lightboxre.com/product/pzr/).
- Zoneomics sells reports at Zoning Brief $79, Summary $390, Full $990, Certified Zoning Letter $149, with a preliminary report in 24 hours and a final report in 15 working days (https://www.zoneomics.com/pricing/reports).
- A land-use firm describes feasibility analysis as evaluating "whether a proposed development aligns with current zoning regulations, comprehensive plans, and regulatory requirements" and assessing "the likelihood of obtaining necessary approvals" (https://www.beankinney.com/practice-areas/land-use-zoning/feasibility-strategic-planning/). A LoopNet guide says entitlement ranges from weeks for simple projects to years for large mixed-use projects (https://www.loopnet.com/learn/guide-to-the-entitlement-process-for-land-development-projects/881984971). A practitioner forum post estimates "Due Diligence & Feasibility (1-2 months)" plus 1-2 months of pre-application meetings; anecdotal, not a standard (https://www.biggerpockets.com/forums/44/topics/1278075-the-subdivision-entitlement-process-from-raw-land-to-approved-residential-lots).
- The Terner Center found "there is no standard permitting timeline" in San Francisco, with projects ranging from under a year to fourteen years (https://ternercenter.berkeley.edu/research-and-policy/measuring-the-housing-permitting-process-in-san-francisco/). The Berkeley Law entitlement study (2019, older) found that within jurisdictions "timeframes did not always correlate with project size" (https://www.law.berkeley.edu/wp-content/uploads/2019/02/Examining-the-Local-Land-Use-Entitlement-Process-in-California.pdf).

Inferences:
- The pain is not finding the code; it is assembling code + map + overlay + process + calendar + staff interpretation into a decision, repeated for every site in a portfolio. That assembly step is what a Land Logic tier can compress.
- Because code hosts have no official APIs, any ingestion pipeline needs licensed data (Zoneomics-style) or a scraping layer with change detection and legal review of the hosts' terms.

Gaps:
- No source quantifies the average hours a developer or attorney spends per site on jurisdiction research; the "weeks to months" range above is the best available.

### KQ2. Municipal permitting systems and their APIs / open data

**Takeaway.** Accela, Tyler EnerGov (now "Enterprise Permitting & Licensing") and OpenGov all publish REST APIs, but access is agency-scoped and agency-authorized; there is no cross-jurisdiction permit API from any system vendor. Cloudpermit, Clariti and CentralSquare advertise APIs without public documentation. Open data portals (Socrata, ArcGIS Hub) are the practical read-only path, and third parties (Shovels) have already aggregated them.

Cited findings:
- Accela's Developer Portal is "a single, central location for all the tools and resources needed to develop solutions, apps for the Civic Platform" with a sandbox (https://developer.accela.com/docsv3/index.html). Record search is GET /v4/records; record creation triggers the business-rules event ApplicationSubmitAfter (https://developer.accela.com/docs/construct-api-records.html; https://developer.accela.com/docs/api_reference/v4.get.records.mine.html). Developers must "contact your Accela administrator to create an API application in the Accela Developer Portal and grant it the appropriate agency scopes" (https://developer.accela.com/docs/api_reference/shared-header.html). A third-party listing counts 86 endpoints and says Accela publishes no OpenAPI spec (unverified, https://jentic.com/apis/accela.com/accela-civic-platform-api).
- Tyler's EnerGov brochure says the product ships with "a full suite of REST APIs" for open-data use (https://www.tylertech.com/Portals/0/OpenContent/Files/1678/ENERGOV-Product-Brochure.pdf). A CivicPlus/SeeClickFix integration note lists a REST/JSON API requirement and warns that "the license for the third-party software's API utilized for this integration may require additional cost from that vendor" (https://www.civicplus.help/seeclickfix/docs/tyler-enterprise-permitting-and-licensing-integration).
- OpenGov's Permitting & Licensing API is REST, JSON:API-style, bearer-token, community-scoped (base api.plce.opengov.com, paths like /v2/{community}/records/{recordID}/attachments), with resources for records, inspections, fees and approvals (https://developer.opengov.com/catalog/plc-api). OpenGov's Open Data product exposes a CKAN Action API at /api/3/action/<action> (https://developer.opengov.com/catalog/opendata-public-api). Developer terms grant a "limited, revocable license for internal development" (https://developer.opengov.com/terms-of-use).
- Cloudpermit lists an "API Integration" option for pulling data from other systems (https://cloudpermit.com/integrations). Clariti markets permitting software and comparison sites list an API, but I found no public documentation (https://www.claritisoftware.com/solutions/community-development-software). CentralSquare describes Community Development as a cloud-based configurable solution with no API mention (https://www.centralsquare.com/resources/articles/streamlining-municipal-permitting-with-centralsquares-community-development-software).
- Charlotte uses Accela Citizen Access for rezoning filings; residential projects must have the LDIRL "approved in City Accela prior to the City Land Development release in Mecklenburg County's permitting system" (https://charlottenc.gov/Growth-and-Development/Planning-and-Development/Rezoning; https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Individual-Residential-Lot-Reviews?oc_lang=cs).
- Open data examples: Sacramento publishes separate "applied" and "issued" permit datasets (https://www.cityofsacramento.gov/community-development/building/permit-services/building-permits-data); Elk Grove exposes an ArcGIS MapServer layer with APPLIED_DATE and ISSUED_DATE fields (https://webmaps.elkgrove.gov/arcgis/rest/services/OPEN_DATA_PORTAL/Building_Permits/MapServer/layers); multi-city scrapers list Chicago, Los Angeles, San Francisco, Austin and Seattle as Socrata (SODA) sources and note that applied_date is present only where the city provides it (https://apify.com/civic-data-tools/building-permits).
- Shovels' documentation says there are "over 20,000 permit jurisdictions in the US" (https://docs.shovels.ai/docs/foundations-understanding-permits).

Inferences:
- For Land Logic's customers (buyers, not agencies) the agency-authorized write APIs are useful only in a later "submit and track" phase; for site evaluation, aggregated read-only permit history is the right input, and buying it is cheaper than scraping 20,000 jurisdictions.
- Charlotte's split (City zoning/land development in Accela; County building permits in a separate system) is typical and means a jurisdiction profile must model multiple agencies per site.

Gaps:
- No source gives the market share of Accela vs. Tyler vs. OpenGov among U.S. jurisdictions.

### KQ3. Datasets on permit cycle times and approval outcomes

**Takeaway.** Nationwide permit-record coverage now exists commercially (Shovels), and the first comprehensive academic timeline database appeared in 2026, but coverage is uneven, "applied" dates are missing in many jurisdictions, and structured records of *discretionary* (zoning board) outcomes are new and still in beta.

Cited findings:
- Shovels API covers "4,150+ jurisdictions across all 50 states" (https://www.shovels.ai/solutions/api), described as roughly 85% of the U.S. population (https://www.shovels.ai/data/permits). In November (2026) it added 364 "offline" jurisdictions in 38 states whose permits are not searchable online (https://www.shovels.ai/blog/offline-permit-data-364-jurisdictions/).
- Shovels' release notes record that DC was dropped and that VT, RI, MA, CT, DE, WI and NM lost more than 80% of permits when third-party data was removed (https://docs.shovels.ai/release-notes/release-notes). A coverage endpoint, GET /v2/meta/coverage, returns per-field fill rates per geography (https://www.shovels.ai/solutions/api).
- Shovels' Decisions dataset (zoning and planning decisions) launched with 600+ cities and nearly 200,000 decision records, about half of its permit-coverage footprint (https://www.shovels.ai/blog/decisions-api-launch/). Documented fields include decision date, description, source URL, asset class, category/subcategory, applicant, owner, representative, developer, zoning_previous, zoning_new, allowed_uses, project_value, lot_size (https://docs.shovels.ai/api-reference/decisions/get-decisions-by-id). Shovels says every record is currently a final decision and that statuses (proposed, discussed, approved, disapproved, postponed) are planned (https://www.shovels.ai/blog/decisions-shovels-online/). Decisions endpoints are in beta at one credit per query (https://docs.shovels.ai/docs/knowledge-base/getting-started/pricing-structure).
- Academic: D'Amico, Soltas and Wang, "Where Is Housing Slow to Build, and Is It Getting Slower?" (Sept. 2026) built the first comprehensive U.S. database of construction timelines; a standardized 20-unit multifamily project had a 71% chance of approval within six months in 2000 versus 44% in 2025; permitting durations "more than doubled between 2000 and 2023"; each extra year of multifamily permitting time was associated with roughly 39% higher rents (https://www.chicagobooth.edu/review/slow-permit-slow-build; https://www.planetizen.com/news/2026/10/138534-novel-study-finds-extreme-state-state-disparity-housing-construction-timelines).
- Energy siting: Berkeley Lab (Oct. 2026) found local permitting authorities decide almost twice as fast as state ones, near 200 days, across 29 states and 400+ counties (https://emp.lbl.gov/publications/permit-outcomes-and-timelines).
- Cost of delay: NAHB's June 2026 study puts regulatory cost at $131,734 per new single-family home (26.4% of a $499,500 average price), up more than 40% from $93,870 in 2021; 94.2% of developers said regulation typically causes delays (https://www.nahb.org/news-and-economics/press-releases/2026/06/regulatory-costs-jump-40-in-five-years-add-131734-to-new-home-prices). The NAHB/NMHC multifamily study puts regulation at 40.6% of development cost and says NIMBY opposition adds 5.6% to cost and 7.4 months of delay (older, 2017-2022 survey basis; https://www.nmhc.org/globalassets/research--insight/research-reports/cost-of-regulations/nmhc_cost-of-regulations-flyer.pdf).
- Local dashboards: Mecklenburg County LUESA states performance *goals* (Small Commercial review "within five days from the date of plan acceptance"; Express OnSchedule permits "within two business days in most cases") rather than publishing measured averages (https://code.mecknc.gov/service/small-commercial-plan-review-services; https://code.mecknc.gov/plan-review/commercial/express-onschedule). Third parties estimate roughly 10 business days for projects under 10,000 sf and about 15 days for larger jobs per review cycle (unverified; https://permitplace.com/city/charlotte-nc-building-permits/; https://permitflow.com/blog/mecklenburg-county-building-permit).

Inferences:
- Shovels + open data give issuance-based cycle times; true "entitlement duration" (pre-application to approval) is not in any purchasable dataset and would have to be derived from board agendas and Decisions-type records, which is itself a defensible data moat.
- Coverage holes (New England, DC, small Southeastern towns) mean the product must show coverage confidence per jurisdiction rather than imply uniform data.

Gaps:
- No public dataset of measured plan-review turnaround for Charlotte/Mecklenburg was found; it would require a records request or scraping Accela records.

### KQ4. Vendors applying AI to zoning and permitting research

**Takeaway.** The field splits into (a) zoning-data platforms (Zoneomics, Gridics, Deepblocks, Cotality, UrbanFootprint), (b) AI-plus-expert permit services (Pulley, PermitFlow, GreenLite), (c) government-side compliance engines (Symbium, Gridics) and (d) 2026 seed-stage land-analysis entrants (Arosa AI, Aarden). Published prices exist only for Zoneomics, Deepblocks, Shovels and Symbium; accuracy claims are vendor-reported and unverified.

Cited findings (vendor by vendor):
- **Zoneomics.** API tiers: Starter $134/month (10,000 tiling calls, 100 point calls), Builder $284/month (25,000 tiles, 250 point calls, 1,000 Zone Permits credits), Growth $549/month (75,000 tiles, 600 point calls, 3,000 permit credits, Premium and FLUM schemas, 100 Bassett AI queries); 20% discount for annual billing (https://www.zoneomics.com/pricing/zoning-data-apis). SaaS plan has an API add-on at $0.49 per point call after 100 free (https://www.zoneomics.com/pricing). An "Essentials $888/year" plan appears on a pricing page (https://www.zoneomics.com/pricing/pro). 2025 recap: about 20,000 municipalities covered, 8 million zoning tiles delivered, 1 million bulk API calls, 600,000 properties via the Zoning API, and launch of its own "Bassett" AI zoning model (https://www.zoneomics.com/blog/2025-recap-zoneomics-advancing-zoning-intelligence). Bassett.ai adds an /Ask API for natural-language zoning queries (https://www.zoneomics.com/blog/zoneomics-launches-bassett.ai-the-ai-operating-system-for-zoning-intelligence). December 2025 release added parcel boundaries and conditional control values to the v2 zoneDetail API (https://www.zoneomics.com/blog/december-2025-release-whats-new-at-zoneomics-more-control-smarter-data-and-seamless-workflows). A reseller (pvcase) says Zoneomics covers "over 9200 jurisdictions with ~90% coverage for all jurisdictions over 20k population" and lists a "last reviewed" date per jurisdiction; this conflicts with Zoneomics' own 20,000 figure (https://help.pvcase.com/hc/en-us/articles/47022823288467-Questions-about-Zoneomics-data). TestFit integrates Zoneomics zoning data (https://www.testfit.io/integrations-zoneomics). Zoneomics data is licensed "for internal business and research use only" with no redistribution without written authorization (https://www.zoneomics.com/terms-of-use). No independent accuracy reviews were found.
- **Gridics.** Miami-based; patented zoning engine combines "measurable zoning regulations as outlined in the code with GIS parcel analysis to calculate over 30 data points about every parcel"; products MuniMap, CodeHUB, ZoneCheck; municipal customers include Miami, Fort Lauderdale, Miami Beach, Hollywood, Cupertino (https://gridics.com/; https://gridics.com/news/gridics-expands-municipal-zoning-platform-launch-codehub/). A Gridics case study cites $60,000 per year for Miami's license (page URL not captured; unverified). Vendor-reported Miami results: 60% drop in front-counter calls. Most adoption news is 2018-2023 (https://gridics.com/news/gridics-expands-3d-zoning-development-analysis-software-new-york-city/).
- **Deepblocks.** Feasibility plans $99.99/month (Focus), $299.99/month (Growth), $499.99/month (Portfolio); the homepage says 1/4/12 cities while the DEV page says ~2/~14/~25 cities; new cities go live in "0 to 3 business days" (DEV page) or "5-7 business days" (homepage); where ordinance zoning is missing the user enters setbacks, heights and FAR manually (https://deepblocks.com/pricing; https://deepblocks.com/dev).
- **Symbium.** Government-side "computational law" (Complaw) engine from Stanford's AI Lab, "partnered with 270+ cities", mostly California and Colorado, mainly solar/ADU/instant permits; claims checks run "with 100% accuracy" (vendor claim, unverified) (https://symbium.com/; https://help.symbium.com/hc/en-us/articles/45996786269460-Where-is-Symbium-available). Pricing page lists Standard at $50 per plan check with pilot pricing (https://symbium.com/pricing/).
- **Pulley (withpulley.com).** Raised $64M (a $41M Series B led by Jump Capital plus a $23M Series A), announced Nov. 2026; combines AI agents with 75+ licensed experts; reports 65% fewer review comments versus 2025 and 5x ARR growth (vendor-reported) (https://www.withpulley.com/resources/pulley-next-chapter). Pathfinder product: jurisdiction-specific diligence covering zoning, allowable uses, required permits, codes, fees and review timelines "in one business day" (https://www.withpulley.com/product/pathfinder). Comparison pages claim 19,000+ jurisdictions and cite 96% on one page and 98% "diligence accuracy" on another (https://llms.withpulley.com/pulley-vs-permitflow; https://llms.withpulley.com/pulley-vs-greenlite). FAQ: "entitlements generally fall outside of our core services" (https://www.withpulley.com/). Earlier: $4.4M seed, June 2022 (https://techcrunch.com/2022/06/02/pulley-raises-4-4m-seed-to-shorten-the-construction-permitting-process-from-months-to-days-with-its-software). No Pathfinder price found.
- **PermitFlow.** $54M Series B led by Accel, announced Dec. 2, 2025, with Kleiner Perkins, Felicis, Initialized, Altos; funds AI agents for permitting, inspections and license management (https://www.businesswire.com/news/home/20251202551013/en; https://www.permitflow.com/blog/permitflow-series-b). Quote-based pricing; a Capterra sidebar figure of $1,500 per user per month is not confirmed as PermitFlow's own (https://www.softwareadvice.com/product/517103-PermitFlow/).
- **GreenLite.** $49.5M Series B (Insight Partners) for "privatization of construction permitting" with AI plan review plus licensed reviewers; pricing not public (https://www.insightpartners.com/ideas/greenlite-raises-49-5m-series-b-to-advance-the-privatization-of-construction-permitting-with-ai-powered-solutions/).
- **UrbanFootprint / Cove / Cotality.** UrbanFootprint bundles zoning data for major cities (Los Angeles, Chicago, Philadelphia) and lets users upload shapefiles for others; pricing is by private offer (https://urbanfootprint.com/blog/sustainable-cities/map-and-analyze-zoning-codes/; https://aws.amazon.com/marketplace/pp/prodview-nkk4f3esq5f26). Cove sells a "Premium Zoning Analysis Report" with no public price (https://cove.tools/products/zoning-analysis-report-ai). Cotality (ex-CoreLogic) sells zoning data for feasibility (https://www.cotality.com/products/zoning-data).
- **2026 entrants.** Arosa AI (NYC) raised $500k seed (Oct. 2026) for zoning data analysis that "reads official zoning sources, models concepts, and runs numbers" (https://raising.fi/news/arosa-ai-seed-october-2026). Aarden (Seattle) raised $8M (Nov. 17, 2026) led by Overture to evaluate land against 200+ attributes including zoning for data centers, solar, wind and housing (https://pomegra.io/startups/aarden-raises-8m-to-map-land-for-the-ai-and-energy-buildout-2026-11-18). Both are secondary-source reports.
- Google Earth added nationwide zoning intelligence powered by Zoneomics with Gemini-based questions, and Prophetic used Zoneomics data for D.R. Horton zoning analysis (vendor recap, https://www.zoneomics.com/blog/2025-recap-zoneomics-advancing-zoning-intelligence).

Inferences:
- No vendor sells "entitlement path intelligence" (which board, which hearings, how long, how often approved) to site selectors; Pulley explicitly excludes entitlements and the data vendors stop at the zoning text. That is the open position.
- Zoneomics is a plausible data supplier, not a competitor, for Land Logic; its license prohibits redistribution, so a derived-insights model (not raw data resale) is required.

Gaps:
- No independent accuracy benchmark or user-review evidence exists for any vendor's zoning output.

### KQ5. Technical approaches to structuring zoning ordinances and their error rates

**Takeaway.** LLM pipelines reach 85-96% on binary/categorical zoning questions and correlation around 0.87-0.90 on dimensional values, but accuracy drops to 40-70% on continuous answers in multi-city tests, and poor retrieval across code sections is the dominant failure; the National Zoning Atlas's human-coded methodology remains the reference standard.

Cited findings:
- NREL (Buster et al., 2024) used a GPT-4 decision-tree pipeline for wind siting ordinances and reached roughly 85-90% accuracy; the model sometimes "invented regulations", mitigated by stricter prompting, short chunks and an n-gram similarity check; main residual errors were missed ordinances and pulling rules for the wrong turbine size (https://nrel.gov/docs/fy25osti/88544.pdf; https://arxiv.org/pdf/2403.12924).
- NBER working paper on municipal housing regulation: 96% accuracy on binary questions and 0.87 correlation on continuous measures versus human-coded Pioneer Institute data; a later paper with GPT-4 Turbo reports 0.9 correlation on minimum lot size (https://conference.nber.org/conf_papers/f233049.pdf; https://conference.nber.org/conf_papers/f205452/f205452.pdf).
- MIT thesis on California housing regulations: multi-stage LLM framework at 85-95% accuracy in identifying and standardizing requirements (https://dspace.mit.edu/handle/1721.1/164571).
- A Canadian six-city framework combining BM25 and embedding retrieval reported 72-92% accuracy on binary questions and 40-70% on continuous questions, ahead of GPT-4o and LLaMA 3.2 baselines (https://www.eurekalert.org/news-releases/1098960).
- Esri Canada's by-law QA experiment with encoder models reached about 70% and concluded fine-tuning was needed (blog, not peer-reviewed; https://resources.esri.ca/news-and-updates/part-2-can-ai-extract-planning-data-from-zoning-by-laws-accurately).
- Urban Institute tested AI tools on Minneapolis's zoning code: tools "often provided unhelpful answers because of the RAG framework's poor information retrieval", worst for questions spanning separate code sections; uploading the whole code did not help; prompting the model to say "I don't know" was a useful safeguard; the authors argue the documents themselves need restructuring (https://www.urban.org/urban-wire/how-can-local-governments-use-ai-answer-community-members-questions-about-zoning-and).
- Field failures: NYC's MyCity chatbot told businesses they could use black garbage bags and need not compost, contradicting city rules, and the mayor acknowledged answers were "wrong in some areas" (https://fortune.com/2024/04/04/new-york-city-ai-chatbot-telling-businesses-to-break-law/). Kingsland, Georgia adopted a largely ChatGPT-drafted data-center ordinance referencing a heavy industrial district that does not exist in its code (https://techradar.com/pro/reword-this-without-sound-ing-like-we-broke-the-law-georgia-city-manager-reportedly-drafted-a-data-center-ordinance-with-a-zoning-district-that-doesnt-exist-using-chatgpt).
- National Zoning Atlas: target of ~30,000 U.S. zoning codes; "How to Make a Zoning Atlas 2.0" (April 2024) is the human-coded standardization methodology; roughly 36 states mapped at least in part as of Aug. 2024 (https://zoningatlas.org/about; https://www.zoningatlas.org/how; https://www.route-fifty.com/management/2024/08/see-how-your-state-uses-zoning-codes-control-land-use/398787/). Mercatus publishes an NZA data dictionary (https://www.mercatus.org/sites/default/files/2024-09/zoning_atlas_data_dictionary_1.pdf).
- Gridics' approach is rule-encoding rather than LLM extraction: "measurable zoning regulations as outlined in the code" combined with GIS parcel analysis (https://gridics.com/news/gridics-expands-municipal-zoning-platform-launch-codehub/).

Inferences:
- A hybrid is indicated: LLM extraction into a typed schema (district, use table entries, dimensional standards, overlays, conditional-use triggers) with per-field confidence and source citation, then human QA on low-confidence fields, mirroring NZA's human-coded standard. Pure chat-over-PDF will fail on exactly the cross-section questions (overlay + base district + parking) that site evaluation needs.
- Because the best-documented accuracy is on binary questions, the product should prefer binary/categorical outputs ("use permitted by right: yes / conditional / no, see 12.3.4") with the numeric standards shown as quoted text plus a link, not as silent computed values.

Gaps:
- No peer-reviewed head-to-head benchmark across models for U.S. zoning extraction was found; most evidence is working papers, theses and blogs.

### KQ6. State permitting reforms 2025-2026 (NC and Southeast)

**Takeaway.** The Southeast moved toward statutory review deadlines in 2025-2026: Florida (HB 267 effective Jan. 1, 2025; SB 1080 effective Oct. 1, 2025; HB 803 and HB 927 effective July 1, 2026), Georgia SB 447 (effective July 1, 2026), Tennessee PC 1044 (effective Jan. 1, 2027), and Texas SB 840 by-right multifamily (effective Sept. 1, 2025). North Carolina's broad shot-clock bill (S205 / formerly H765) did not pass in 2025; enacted 2025 changes were narrower.

Cited findings:
- **North Carolina.** UNC School of Government PZLB No. 36 (Feb. 2026) covers 2025 legislation; its headline is the late-2024 law that "greatly constrain[ed] local government authority for down-zonings" and the 2025 response (https://www.sog.unc.edu/publications/bulletins/2025-north-carolina-legislation-related-planning-and-development; https://www.sog.unc.edu/sites/default/files/reports/PZLB%2036_0.pdf). S.L. 2025-94 (Regulatory Reform Act of 2025, H926) provides that if a special use permit expires without vesting the current zoning applies, bars minimum square-footage requirements for structures under the NC Residential Code, and prohibits waiting periods for refiling certain development and zoning applications (https://ncleg.gov/EnactedLegislation/SessionLaws/HTML/2025-2026/SL2025-94.html; https://www.ncleg.gov/Legislation/SummariesPublication/Summary/2025/15/H926-SMTQ-100(sl)-v-5). H765 ("Save the American Dream Act") proposed plan-review shot clocks and automatic approval if deadlines were missed; NCLM reported in June 2025 that its provisions moved into S205 and called the shot clocks "arbitrary" (https://www.wfae.org/2025-06-17/house-bill-could-create-automatic-approval-of-development-if-officials-dont-meet-deadlines; https://www.nclm.org/media/0xxlnxth/legislative-bulletin-june-20-2025-dynamics-365.pdf). S205's last recorded action is "Re-ref Com On Rules, Calendar, and Operations of the House" on June 11, 2025; no session law was found (https://www.ncleg.gov/BillLookup/2025/S205). NCLM also referenced a 2024 twenty-day residential plan-review clock (session law not confirmed; same NCLM bulletin). Status of S205 in the 2026 short session: **unverified**.
- **Florida.** HB 267 set hard approve/deny deadlines with per-day penalties effective Jan. 1, 2025 (vendor summary; https://www.govpilot.com/blog/miss-a-permit-deadline.-lose-the-fee). SB 1080 (2025) requires counties and municipalities to state in writing the minimum information needed for zoning, rezoning and subdivision applications and revises processing timeframes, effective Oct. 1, 2025 (https://flsenate.gov/Session/Bill/2025/1080/BillText/er/HTML). HB 803 (2026), signed May 6, 2026, effective July 1, 2026, cuts the private-provider review window to 10 business days (from 20) and 5 business days for single-trade one- and two-family work (law-firm summary; https://beckerlawyers.com/what-florida-hb-803-2026-means-for-municipalities-counties-and-developers-in-florida/). HB 927 (Ch. 2026-64, effective July 1, 2026) lets residential applicants certify by affidavit and requires local governments to accept it, and creates a right to use a qualified contractor for up to 75% of permits before final plat where no expedited program exists (https://laws.flrules.org/2026/64; https://www.carltonfields.com/insights/publications/new-qualified-contractor-law-takes-effect-in-july).
- **Georgia.** SB 447 signed May 11, 2026, effective July 1, 2026; summaries describe 45 days for initial review, 20 days for second review, 14 days for later resubmissions, fee refunds for missed deadlines, and limits on new comments at resubmission (https://www.thompsonhine.com/insights/georgias-senate-bill-447-new-permitting-rules-for-real-estate-developers/; https://www.accela.com/?p=16430; https://natlawreview.com/article/2026-georgia-construction-legislation-contractor-licensing-permit-review-and-public). The trade group behind it says Georgia permitting fell "from about a year to 10 weeks" (claim, https://www.housingwire.com/articles/georgia-permit-shot-clock/). Automatic approval under SB 447 is asserted by one vendor but not confirmed in statute text (unverified).
- **Tennessee.** Public Chapter 1044 (2026) imposes development-review deadlines on all cities, counties and planning commissions from Jan. 1, 2027; "miss a deadline, and the law triggers automatic approval of the application as submitted" (https://www.ips.tennessee.edu/article/new-clp-policy-guide-public-chapter-1044-new-development-review-deadlines-start-jan-1-2027; https://www.mtas.tennessee.edu/system/files/mrln/books/main/PC_1044_FAQ.pdf). Local officials warned of approvals that do not meet ordinances (https://fox17.com/news/growing-nashville/tennessee-fast-track-development-bill-raises-concerns-over-automatic-approvals).
- **Texas.** SB 840 effective Sept. 1, 2025 allows multifamily and mixed-use by right wherever office, commercial, retail, warehouse or mixed-use is allowed, in cities over 150,000 in counties over 300,000; cities cannot set density below the greater of 36 units/acre or their highest allowed density; conversions cannot be required to do a traffic impact analysis; approvals are administrative (https://www.haynesboone.com/news/alerts/texas-senate-bill-840-by-right-multifamily-development-now-in-effect; https://www.foley.com/insights/publications/2025/11/client-briefing-texas-senate-bill-840-and-texas-senate-bill-2477-89th-legislatu/). A 2026 report counted 8,764 units proposed or approved across 19 cities in about nine months (https://www.kxan.com/wp-content/uploads/sites/40/2026/07/SB-840-Report-Final-TA-AEI-TFRS.pdf). Pew summarized the 2025 Texas package (https://www.pew.org/fr/research-and-analysis/articles/2025/07/10/new-texas-laws-put-state-on-path-to-improved-housing-affordability).
- **South Carolina.** No 2025-2026 permitting-deadline law was found (gap).

Inferences:
- Statutory clocks make "expected review duration" partially computable from law rather than only from history, and they create a new data need: per-state rule tables with effective dates, thresholds (city size, project type) and remedies (refund vs. deemed approval).
- NC's failure to pass S205 means Charlotte-area timelines remain governed by local practice; the product's NC value is in process knowledge, not statutory math.

Gaps:
- Final 2026 status of NC S205 and the exact NC 2024 residential plan-review clock citation.

### KQ7. What a jurisdiction profile should contain and how it stays current

**Takeaway.** The sources describe the components (approval path, boards, meeting cadence, pre-application requirements, fees, required studies, portal/system, contacts, statutory clocks) and show that currency depends on tracking ordinance amendments, packet revisions and board decisions; Zoneomics' per-jurisdiction "last reviewed" date and Shovels' Decisions feed are the two existing currency mechanisms.

Cited findings:
- Approval path and boards: Charlotte's packet lists four meetings after acceptance and a required community meeting early in the process; incomplete filings are held to "the next application deadline" (https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-07-01-2026.pdf). The packet itself was revised at least twice in 2026 (04-09 and 07-01 versions), showing how often process documents change (https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-2026-04-09.pdf).
- Pre-application: required in Charlotte for rezonings; free for land development pre-submittals (https://charlottenc.gov/Growth-and-Development/Planning-and-Development/Rezoning; https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/pre-submittal).
- Fees: Charlotte publishes a planning user-fee schedule (https://ww.charmeck.org/Planning/UserFees.pdf). Pathfinder reports "required permits, applicable codes, estimated fees, review timelines, and potential dependencies" and estimates approval timing from "historical data and current review volumes" (https://www.withpulley.com/product/pathfinder; https://llms.withpulley.com/permitting-timeline-by-project-type).
- Systems: a profile must record which portal each agency uses (Charlotte: City Accela; Mecklenburg County: separate permitting system) (https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Individual-Residential-Lot-Reviews?oc_lang=cs).
- Review programs: LUESA's Small Commercial (<=10,000 sf, B/M/S occupancies, 5-day goal) and Express OnSchedule (2-business-day issuance in most cases) are examples of optional fast paths a profile should list (https://code.mecknc.gov/service/small-commercial-plan-review-services; https://code.mecknc.gov/plan-review/commercial/express-onschedule).
- Statutory clocks by state (Florida HB 267/803/927, Georgia SB 447, Tennessee PC 1044, Texas SB 840) must be modeled with thresholds and effective dates (see KQ6 sources).
- Currency mechanisms: Zoneomics "updates their data continually" and lists the last reviewed date for each jurisdiction (https://help.pvcase.com/hc/en-us/articles/47022823288467-Questions-about-Zoneomics-data). Shovels Decisions records carry decision date, source URL, zoning_previous and zoning_new, which can flag rezonings (https://docs.shovels.ai/api-reference/decisions/get-decisions-by-id). Deepblocks activates a newly requested city in 0-3 (or 5-7) business days, implying on-demand ingestion rather than pre-built national coverage (https://deepblocks.com/dev; https://deepblocks.com/pricing).
- Limits of staff answers: Lynnwood, WA notes "more complex questions cannot be answered through the zoning verification letter" and a pre-development meeting may be needed (https://www.lynnwoodwa.gov/files/sharedassets/public/development-and-business-services/planning-amp-zoning/applications-and-checklists/zoning-verification-guide.pdf); Colorado Springs says its zoning letters "are not meant to interpret the development code or perform calculations" (https://coloradosprings.gov/zoning-letters).

Inferences:
- A workable profile schema: (1) jurisdiction and agencies; (2) code source, version/last-amended, and ingestion date; (3) district/overlay rule set with citations; (4) approval paths by action type (by-right, administrative, conditional, rezoning) with board sequence and meeting calendar; (5) statutory clocks and remedies; (6) required submittals/studies (TIA, stormwater, tree) with triggers; (7) fee schedule link and extracted fees; (8) observed durations from permit and decision history; (9) contacts and portal; (10) change log and confidence per field.
- Currency is a workflow problem as much as a data problem: watch ordinance-amendment agendas and packet URLs for diffs, and surface "last verified" prominently.

Gaps:
- No source describes a vendor's internal change-detection process for ordinance amendments.

### KQ8. Liability and disclaimer practices

**Takeaway.** Every vendor examined disclaims accuracy and shifts verification onto the user; municipalities disclaim liability on their own zoning letters; in North Carolina informal staff letters are not binding; and the UNC School of Government flags that a government's own AI answers can be turned against it in enforcement. The product should be positioned as research with citations, not as a determination.

Cited findings:
- Zoneomics Terms of Use: information is for general purposes with no warranty of accuracy or completeness; reliance is at the user's own risk; users "must set up their own checkpoints for accuracy of data input and output"; API data is for internal business and research use only (https://www.zoneomics.com/terms-of-use).
- Symbium's Terms of Service (effective Feb. 16, 2025) make users solely responsible for the accuracy and legality of submitted content and address local-law compliance for non-U.S. access; the marketing claim of "100% accuracy" is not qualified in the terms found (https://symbium.com/legal; https://symbium.com/).
- OpenGov developer terms grant a limited revocable license and bar combinations that would force disclosure of its materials (https://developer.opengov.com/terms-of-use).
- Municipal zoning letters: Collier County, FL disclaims liability for damages arising from use of its verification letter (https://cvportal.colliercountyfl.gov/CityViewWeb/Planning/GetFile/13797684); Colorado Springs states its letters do not interpret the code or perform calculations (https://coloradosprings.gov/zoning-letters).
- UNC School of Government (David Owens): in NC, an advisory letter from a zoning official is not legally binding; only a formal interpretation tied to a required approval has substantial consequence (https://canons.sog.unc.edu/2011/02/is-this-letter-worth-the-paper-its-printed-on/). (2011, older, but still the standard NC reference.)
- Reliance letters rest on equitable estoppel and are "the foundation for further diligence, not ... conclusive"; a New York court held a developer could not justifiably rely on zoning representations it could have checked with ordinary diligence (https://bergersingerman.com/news-insights/land-use-reliance-letters-can-you-truly-rely-on-them). "Scant relief is available to the recipient of an inaccurate zoning letter" (https://chambers.com/articles/zoning-trust-but-verify-authenticate-insure).
- UNC SOG (Kristi Nickodem, May 2024) on government AI chatbots: RAG designs "have a far better chance of producing accurate answers", and a resident who follows a wrong answer could cite the government's own bot against later enforcement (https://canons.sog.unc.edu/blog/2024/05/01/unpacking-the-potential-risks-of-generative-ai-chatbots-on-local-government-websites/).
- Pulley and GreenLite mitigate accuracy risk structurally by having licensed professionals own filings while AI does research (https://www.withpulley.com/; https://www.insightpartners.com/ideas/greenlite-raises-49-5m-series-b-to-advance-the-privatization-of-construction-permitting-with-ai-powered-solutions/).

Inferences:
- Industry norm is "informational, verify independently, no warranty"; Land Logic should match it in terms, and exceed it in product (citations, last-verified dates, confidence flags, one-click request for a certified letter or professional review).
- Because the first prospect resells Land Logic outputs to Food Lion, banks and storage buyers, downstream-reliance language and a clear "prepared for / not for lender reliance" marking will matter more than for a single-user tool.

Gaps:
- No source addresses "not legal advice" wording specific to private AI zoning reports; no case law on AI-generated zoning guidance was found.

## Numbers and prices

| Item | Value | As-of date | URL |
|---|---|---|---|
| Zoneomics API Starter | $134/month, 10,000 tiling calls, 100 point calls | Dec. 2026 (page live) | https://www.zoneomics.com/pricing/zoning-data-apis |
| Zoneomics API Builder | $284/month, 25,000 tiles, 250 point calls, 1,000 permit credits | Dec. 2026 | https://www.zoneomics.com/pricing/zoning-data-apis |
| Zoneomics API Growth | $549/month, 75,000 tiles, 600 point calls, 3,000 permit credits, 100 Bassett queries | Dec. 2026 | https://www.zoneomics.com/pricing/zoning-data-apis |
| Zoneomics SaaS API add-on | $0.49 per point call after 100 free | Dec. 2026 | https://www.zoneomics.com/pricing |
| Zoneomics Essentials plan | $888/year | Dec. 2026 | https://www.zoneomics.com/pricing/pro |
| Zoneomics reports | Brief $79; Summary $390; Full $990; Certified Zoning Letter $149; prelim 24 hrs, final 15 working days | Dec. 2026 | https://www.zoneomics.com/pricing/reports |
| Zoneomics coverage (own claim) | ~20,000 municipalities; 8M tiles; 1M bulk API calls; 600,000 properties via API in 2025 | 2025 recap | https://www.zoneomics.com/blog/2025-recap-zoneomics-advancing-zoning-intelligence |
| Zoneomics coverage (reseller) | 9,200+ jurisdictions, ~90% of jurisdictions >20k pop. | pvcase help article (undated) | https://help.pvcase.com/hc/en-us/articles/47022823288467-Questions-about-Zoneomics-data |
| Shovels Free | $0/month, 500 credits, 1-year history, 10 results/query, API included | Dec. 2026 | https://www.shovels.ai/pricing |
| Shovels Basic | $599/month, 25,000 credits | Dec. 2026 | https://www.shovels.ai/pricing |
| Shovels Pro | $999/month, 50,000 credits | Dec. 2026 | https://www.shovels.ai/pricing |
| Shovels coverage | 4,150+ jurisdictions, all 50 states, ~85% of population | Dec. 2026 | https://www.shovels.ai/solutions/api ; https://www.shovels.ai/data/permits |
| Shovels offline jurisdictions added | 364 jurisdictions in 38 states | Nov. (2026) | https://www.shovels.ai/blog/offline-permit-data-364-jurisdictions/ |
| Shovels Decisions | 600+ cities, ~200,000 records at launch; beta, 1 credit/query | launch post (~mid-2026) | https://www.shovels.ai/blog/decisions-api-launch/ |
| U.S. permit jurisdictions | "over 20,000" | Shovels docs | https://docs.shovels.ai/docs/foundations-understanding-permits |
| Deepblocks plans | $99.99 / $299.99 / $499.99 per month (1/4/12 cities on homepage; ~2/~14/~25 on DEV page) | Dec. 2026 | https://deepblocks.com/pricing ; https://deepblocks.com/dev |
| Symbium Standard | $50 per plan check | Dec. 2026 | https://symbium.com/pricing/ |
| Symbium footprint | 270+ cities | Dec. 2026 | https://symbium.com/ |
| Gridics Miami license | $60,000/year (case study; page URL not captured; unverified) | undated | https://gridics.com/ |
| Pulley funding | $64M ($41M Series B + $23M Series A) | Nov. 2026 | https://www.withpulley.com/resources/pulley-next-chapter |
| Pulley Pathfinder turnaround | ~1 business day; 19,000+ jurisdictions (claim) | Dec. 2026 | https://www.withpulley.com/product/pathfinder ; https://llms.withpulley.com/pulley-vs-permitflow |
| PermitFlow Series B | $54M led by Accel | Dec. 2, 2025 | https://www.businesswire.com/news/home/20251202551013/en |
| GreenLite Series B | $49.5M | 2025-2026 (Insight post) | https://www.insightpartners.com/ideas/greenlite-raises-49-5m-series-b-to-advance-the-privatization-of-construction-permitting-with-ai-powered-solutions/ |
| Arosa AI seed | $500k led by Taryag Capital | Oct. 2026 | https://raising.fi/news/arosa-ai-seed-october-2026 |
| Aarden round | $8M led by Overture; $12M total | Nov. 17, 2026 | https://pomegra.io/startups/aarden-raises-8m-to-map-land-for-the-ai-and-energy-buildout-2026-11-18 |
| NV5 standard zoning report | $700-$850 single site incl. municipal fees; allow 2-3 weeks | page live Dec. 2026 | https://www.nv5.com/real-estate-transaction-services/commercial-zoning/zoning-faqs/ |
| Charlotte rezoning duration | "four to six months at a minimum"; 4 meetings after acceptance | packet dated 07-01-2026 | https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-07-01-2026.pdf |
| Mecklenburg LUESA Small Commercial goal | review within 5 days of plan acceptance (<=10,000 sf) | page live Dec. 2026 | https://code.mecknc.gov/service/small-commercial-plan-review-services |
| Mecklenburg Express OnSchedule | permits within 2 business days in most cases | page live Dec. 2026 | https://code.mecknc.gov/plan-review/commercial/express-onschedule |
| Multifamily approval within 6 months | 71% (2000) to 44% (2025) | Sept. 2026 paper | https://www.chicagobooth.edu/review/slow-permit-slow-build |
| Rent effect of permitting delay | ~39% higher rents per extra year of multifamily permitting time | Sept. 2026 paper | https://www.chicagobooth.edu/review/slow-permit-slow-build |
| NAHB regulatory cost per new home | $131,734 (26.4% of $499,500); up >40% from $93,870 in 2021; 94.2% report delays | June 2026 | https://www.nahb.org/news-and-economics/press-releases/2026/06/regulatory-costs-jump-40-in-five-years-add-131734-to-new-home-prices |
| NMHC/NAHB multifamily regulation share | 40.6% of development cost; NIMBY adds 5.6% cost and 7.4 months | older (2017-2022 basis) | https://www.nmhc.org/globalassets/research--insight/research-reports/cost-of-regulations/nmhc_cost-of-regulations-flyer.pdf |
| Local vs. state energy permitting | local ~200 days, about twice as fast as state | Oct. 2026 | https://emp.lbl.gov/publications/permit-outcomes-and-timelines |
| LLM extraction accuracy (NREL) | ~85-90%; hallucinated rules mitigated | 2024 | https://nrel.gov/docs/fy25osti/88544.pdf |
| LLM extraction accuracy (NBER) | 96% binary; 0.87 correlation continuous; 0.9 on min lot size | working papers | https://conference.nber.org/conf_papers/f233049.pdf ; https://conference.nber.org/conf_papers/f205452/f205452.pdf |
| Multi-city RAG framework (Canada) | 72-92% binary; 40-70% continuous | 2025 release | https://www.eurekalert.org/news-releases/1098960 |
| Texas SB 840 | effective Sept. 1, 2025; cities >150,000 in counties >300,000; min 36 units/acre floor | 2025 | https://www.haynesboone.com/news/alerts/texas-senate-bill-840-by-right-multifamily-development-now-in-effect |
| Texas SB 840 early output | 8,764 units proposed/approved, 19 cities, ~9 months | July 2026 report | https://www.kxan.com/wp-content/uploads/sites/40/2026/07/SB-840-Report-Final-TA-AEI-TFRS.pdf |
| Georgia SB 447 | signed May 11, 2026; effective July 1, 2026; 45/20/14-day reviews; fee refunds | 2026 | https://www.thompsonhine.com/insights/georgias-senate-bill-447-new-permitting-rules-for-real-estate-developers/ ; https://www.accela.com/?p=16430 |
| Tennessee PC 1044 | effective Jan. 1, 2027; automatic approval on missed deadline | 2026 | https://www.ips.tennessee.edu/article/new-clp-policy-guide-public-chapter-1044-new-development-review-deadlines-start-jan-1-2027 |
| Florida HB 803 | signed May 6, 2026; effective July 1, 2026; 10-business-day private-provider clock (from 20); 5 days single-trade | 2026 | https://beckerlawyers.com/what-florida-hb-803-2026-means-for-municipalities-counties-and-developers-in-florida/ |
| Florida HB 927 (Ch. 2026-64) | effective July 1, 2026; affidavit certification; qualified contractor up to 75% of permits | 2026 | https://laws.flrules.org/2026/64 |
| Florida SB 1080 | effective Oct. 1, 2025; written minimum-information requirements for zoning applications | 2025 | https://flsenate.gov/Session/Bill/2025/1080/BillText/er/HTML |
| NC S205 status | last action June 11, 2025, re-referred to House Rules; no session law found | checked Dec. 2026 | https://www.ncleg.gov/BillLookup/2025/S205 |
| National Zoning Atlas scope | ~30,000 codes targeted; ~36 states at least partly mapped | Aug. 2024 | https://zoningatlas.org/about ; https://www.route-fifty.com/management/2024/08/see-how-your-state-uses-zoning-codes-control-land-use/398787/ |
| American Legal Publishing clients | "more than 3,000" | page live Dec. 2026 | https://amlegal.com/american-legal-difference |

## Implications for Land Logic

1. **Position the tier as "entitlement path intelligence", not another zoning lookup.** Zoneomics, Cotality and Deepblocks already sell the zoning text and envelope; Pulley sells permit outcomes and explicitly excludes entitlements. The unoccupied slot is: for this parcel and this use, which approval path applies (by-right / administrative / conditional / rezoning), which boards, how many meetings, how long it has historically taken in that jurisdiction, what studies and fees, and what statutory clock applies. That is what the Food Lion / bank / storage packager needs to price risk per site.
2. **Buy the base data, build the derived layer.** License Zoneomics (API from $134/month; Growth tier $549/month includes FLUM and the Bassett /Ask endpoint) and Shovels (free tier for prototyping; Basic $599/month) rather than scraping Municode/ALP/eCode360, which have no official APIs and whose unofficial endpoints "may change". Respect Zoneomics' internal-use-only license: sell insights and documents, never raw redistributed data.
3. **Design for ~85-96% extraction accuracy, not 100%.** Output binary/categorical determinations with citations ("Permitted with conditions, UDO 12.3.4, last verified 2026-11-02"), quote dimensional standards as text with links, flag low-confidence fields, and route them to a human QA queue. Chunk and index the code by section with cross-references (overlay, parking, use table) because the Urban Institute found cross-section retrieval was the failure mode.
4. **Make "last verified" and coverage confidence first-class UI.** Zoneomics exposes a per-jurisdiction last-reviewed date; Shovels exposes per-field fill rates via /v2/meta/coverage. Show both. Older users will trust a dated, cited answer more than a confident one.
5. **Model state statutory clocks as data.** Florida, Georgia, Tennessee and Texas now define review windows, remedies and thresholds in statute; NC does not (S205 stalled). A small rules table keyed by state, project type, size thresholds and effective dates lets the product compute a "floor" timeline and explain why Charlotte differs from Atlanta.
6. **Start with Charlotte/Mecklenburg as the reference jurisdiction profile.** The data to build it is public: rezoning packet (4-6 months minimum, four meetings, required pre-submittal), LUESA review programs (5-day small commercial goal, 2-day Express), fee schedule, Accela Citizen Access for the City and a separate County system. Use it to define the profile schema before scaling.
7. **Use Shovels Decisions (and board agendas) to build the historical approval-rate layer.** Fields already include zoning_previous/zoning_new and applicant; statuses are on Shovels' roadmap. This layer is the moat and is what no competitor currently sells to site selectors.
8. **Adopt industry-standard liability language and exceed it in product.** Terms: informational, no warranty, user verifies. Product: every claim cited, a "request certified zoning letter / professional review" action (Zoneomics $149 certified letter, NV5-class report $700-$850 as the benchmark the tier undercuts), and a reseller mode that marks outputs "prepared for [client], not for lender reliance" since Segment 1 customers repackage results for Food Lion, banks and storage buyers.
9. **Tier the feature by depth, not by jurisdiction count.** Base seat: zoning lookup with citations. Permit Research Intelligence tier: approval path, boards/calendar, historical durations, fees, studies, statutory clocks, change alerts; priced to sit between a Zoneomics Full report ($990) per site and a Pathfinder-style one-day expert report, and well below a 2-3-week $700-$850 report per site for a portfolio of 10-50 parcels.
10. **Plan for human-in-the-loop as a product feature, not a cost.** Pulley and GreenLite raised $64M and $49.5M on AI-plus-licensed-professional models; a reviewed-by-planner badge on a jurisdiction profile is a sellable upgrade for Segment 2 and 3 buyers who will ask about accuracy in security/vendor reviews.

## Open questions

- What is the final status of NC S205 (shot clocks, conditional-zoning limits) after the 2026 short session, and which 2024 session law created the 20-day residential plan-review clock NCLM referenced?
- What does Pulley charge for a Pathfinder report, and what is its real accuracy outside its own marketing (96% vs. 98% on two pages)?
- Which figure is right for Zoneomics coverage, 9,200 (reseller) or 20,000 (Zoneomics), and what share of North Carolina municipalities is covered with current ordinance text?
- Can measured plan-review and rezoning durations for Charlotte/Mecklenburg be obtained from Accela records or a public-records request to build a calibrated baseline?
- Does Georgia SB 447 include deemed approval or only fee refunds? The statute text needs to be read.
- Is South Carolina moving on permitting deadlines in 2026-2027?
- What are the market shares of Accela, Tyler and OpenGov among Southeast jurisdictions, and what does Tyler charge for API licensing?
- Has any court addressed reliance on AI-generated zoning guidance, and would NC's non-binding treatment of staff letters extend to vendor reports used in transactions?
- What are the terms of use of Municode/CivicPlus, American Legal and eCode360 for automated retrieval of ordinance text?
- What is the per-field error profile (use table vs. setbacks vs. overlays vs. parking) of a modern LLM extraction pipeline on NC UDO-style codes, which would set the QA budget?

## Sources

Vendor pages and documentation
- https://www.zoneomics.com/pricing/zoning-data-apis
- https://www.zoneomics.com/pricing
- https://www.zoneomics.com/pricing/pro
- https://www.zoneomics.com/pricing/reports
- https://www.zoneomics.com/terms-of-use
- https://www.zoneomics.com/api-documentation
- https://www.zoneomics.com/blog/2025-recap-zoneomics-advancing-zoning-intelligence
- https://www.zoneomics.com/blog/zoneomics-launches-bassett.ai-the-ai-operating-system-for-zoning-intelligence
- https://www.zoneomics.com/blog/december-2025-release-whats-new-at-zoneomics-more-control-smarter-data-and-seamless-workflows
- https://www.zoneomics.com/code/federal-way-WA/chapter_2
- https://help.pvcase.com/hc/en-us/articles/47022823288467-Questions-about-Zoneomics-data
- https://www.testfit.io/integrations-zoneomics
- https://symbium.com/
- https://symbium.com/pricing/
- https://symbium.com/legal
- https://help.symbium.com/hc/en-us/articles/45996786269460-Where-is-Symbium-available
- https://www.shovels.ai/solutions/api
- https://www.shovels.ai/data/permits
- https://www.shovels.ai/pricing
- https://www.shovels.ai/blog/offline-permit-data-364-jurisdictions/
- https://www.shovels.ai/blog/decisions-api-launch/
- https://www.shovels.ai/blog/decisions-shovels-online/
- https://docs.shovels.ai/release-notes/release-notes
- https://docs.shovels.ai/docs/foundations-understanding-permits
- https://docs.shovels.ai/docs/knowledge-base/getting-started/pricing-structure
- https://docs.shovels.ai/api-reference/decisions/get-decisions-by-id
- https://www.withpulley.com/
- https://www.withpulley.com/resources/pulley-next-chapter
- https://www.withpulley.com/product/pathfinder
- https://llms.withpulley.com/pulley-vs-permitflow
- https://llms.withpulley.com/pulley-vs-greenlite
- https://llms.withpulley.com/permitting-timeline-by-project-type
- https://techcrunch.com/2022/06/02/pulley-raises-4-4m-seed-to-shorten-the-construction-permitting-process-from-months-to-days-with-its-software
- https://www.businesswire.com/news/home/20251202551013/en
- https://www.permitflow.com/blog/permitflow-series-b
- https://www.softwareadvice.com/product/517103-PermitFlow/
- https://permitflow.com/blog/mecklenburg-county-building-permit
- https://www.insightpartners.com/ideas/greenlite-raises-49-5m-series-b-to-advance-the-privatization-of-construction-permitting-with-ai-powered-solutions/
- https://gridics.com/
- https://gridics.com/news/gridics-expands-municipal-zoning-platform-launch-codehub/
- https://gridics.com/news/gridics-expands-3d-zoning-development-analysis-software-new-york-city/
- https://deepblocks.com/pricing
- https://deepblocks.com/dev
- https://urbanfootprint.com/blog/sustainable-cities/map-and-analyze-zoning-codes/
- https://aws.amazon.com/marketplace/pp/prodview-nkk4f3esq5f26
- https://cove.tools/products/zoning-analysis-report-ai
- https://www.cotality.com/products/zoning-data
- https://raising.fi/news/arosa-ai-seed-october-2026
- https://pomegra.io/startups/aarden-raises-8m-to-map-land-for-the-ai-and-energy-buildout-2026-11-18
- https://lightboxre.com/product/pzr/
- https://www.nv5.com/real-estate-transaction-services/commercial-zoning/zoning-faqs/
- https://permitplace.com/city/charlotte-nc-building-permits/

Permitting systems, code hosts and open data
- https://developer.accela.com/docsv3/index.html
- https://developer.accela.com/docs/construct-api-records.html
- https://developer.accela.com/docs/api_reference/v4.get.records.mine.html
- https://developer.accela.com/docs/api_reference/shared-header.html
- https://jentic.com/apis/accela.com/accela-civic-platform-api
- https://www.tylertech.com/Portals/0/OpenContent/Files/1678/ENERGOV-Product-Brochure.pdf
- https://www.civicplus.help/seeclickfix/docs/tyler-enterprise-permitting-and-licensing-integration
- https://developer.opengov.com/catalog/plc-api
- https://developer.opengov.com/catalog/opendata-public-api
- https://developer.opengov.com/terms-of-use
- https://cloudpermit.com/integrations
- https://www.claritisoftware.com/solutions/community-development-software
- https://www.centralsquare.com/resources/articles/streamlining-municipal-permitting-with-centralsquares-community-development-software
- https://amlegal.com/american-legal-difference
- https://www.civicplus.com/municode
- https://ecode360.com/help/BR0697/users
- https://www.github.com/noclocks/municode-scraper
- https://glama.ai/mcp/servers/@Skatterbrainz/MunicipalMCP/blob/735079c2ca5be9c365c12f7cbd91e721b0819155/README.md
- https://www.cityofsacramento.gov/community-development/building/permit-services/building-permits-data
- https://webmaps.elkgrove.gov/arcgis/rest/services/OPEN_DATA_PORTAL/Building_Permits/MapServer/layers
- https://apify.com/civic-data-tools/building-permits

Timelines, costs and academic research
- https://www.chicagobooth.edu/review/slow-permit-slow-build
- https://www.planetizen.com/news/2026/10/138534-novel-study-finds-extreme-state-state-disparity-housing-construction-timelines
- https://ternercenter.berkeley.edu/research-and-policy/measuring-the-housing-permitting-process-in-san-francisco/
- https://www.law.berkeley.edu/wp-content/uploads/2019/02/Examining-the-Local-Land-Use-Entitlement-Process-in-California.pdf
- https://www.pew.org/da/research-and-analysis/issue-briefs/2024/08/reforms-spur-faster-housing-approvals-in-california
- https://emp.lbl.gov/publications/permit-outcomes-and-timelines
- https://www.nahb.org/news-and-economics/press-releases/2026/06/regulatory-costs-jump-40-in-five-years-add-131734-to-new-home-prices
- https://www.nmhc.org/globalassets/research--insight/research-reports/cost-of-regulations/nmhc_cost-of-regulations-flyer.pdf
- https://www.beankinney.com/practice-areas/land-use-zoning/feasibility-strategic-planning/
- https://www.loopnet.com/learn/guide-to-the-entitlement-process-for-land-development-projects/881984971
- https://www.biggerpockets.com/forums/44/topics/1278075-the-subdivision-entitlement-process-from-raw-land-to-approved-residential-lots

AI extraction and RAG evidence
- https://nrel.gov/docs/fy25osti/88544.pdf
- https://arxiv.org/pdf/2403.12924
- https://conference.nber.org/conf_papers/f233049.pdf
- https://conference.nber.org/conf_papers/f205452/f205452.pdf
- https://dspace.mit.edu/handle/1721.1/164571
- https://www.eurekalert.org/news-releases/1098960
- https://resources.esri.ca/news-and-updates/part-2-can-ai-extract-planning-data-from-zoning-by-laws-accurately
- https://www.urban.org/urban-wire/how-can-local-governments-use-ai-answer-community-members-questions-about-zoning-and
- https://canons.sog.unc.edu/blog/2024/05/01/unpacking-the-potential-risks-of-generative-ai-chatbots-on-local-government-websites/
- https://fortune.com/2024/04/04/new-york-city-ai-chatbot-telling-businesses-to-break-law/
- https://techradar.com/pro/reword-this-without-sound-ing-like-we-broke-the-law-georgia-city-manager-reportedly-drafted-a-data-center-ordinance-with-a-zoning-district-that-doesnt-exist-using-chatgpt
- https://zoningatlas.org/about
- https://www.zoningatlas.org/how
- https://www.route-fifty.com/management/2024/08/see-how-your-state-uses-zoning-codes-control-land-use/398787/
- https://www.mercatus.org/sites/default/files/2024-09/zoning_atlas_data_dictionary_1.pdf

Legislation and legal
- https://www.sog.unc.edu/publications/bulletins/2025-north-carolina-legislation-related-planning-and-development
- https://www.sog.unc.edu/sites/default/files/reports/PZLB%2036_0.pdf
- https://ncleg.gov/EnactedLegislation/SessionLaws/HTML/2025-2026/SL2025-94.html
- https://www.ncleg.gov/Legislation/SummariesPublication/Summary/2025/15/H926-SMTQ-100(sl)-v-5
- https://www.ncleg.gov/BillLookup/2025/S205
- https://www.nclm.org/media/0xxlnxth/legislative-bulletin-june-20-2025-dynamics-365.pdf
- https://www.wfae.org/2025-06-17/house-bill-could-create-automatic-approval-of-development-if-officials-dont-meet-deadlines
- https://www.govpilot.com/blog/miss-a-permit-deadline.-lose-the-fee
- https://flsenate.gov/Session/Bill/2025/1080/BillText/er/HTML
- https://beckerlawyers.com/what-florida-hb-803-2026-means-for-municipalities-counties-and-developers-in-florida/
- https://laws.flrules.org/2026/64
- https://www.carltonfields.com/insights/publications/new-qualified-contractor-law-takes-effect-in-july
- https://www.thompsonhine.com/insights/georgias-senate-bill-447-new-permitting-rules-for-real-estate-developers/
- https://www.accela.com/?p=16430
- https://natlawreview.com/article/2026-georgia-construction-legislation-contractor-licensing-permit-review-and-public
- https://www.housingwire.com/articles/georgia-permit-shot-clock/
- https://www.ips.tennessee.edu/article/new-clp-policy-guide-public-chapter-1044-new-development-review-deadlines-start-jan-1-2027
- https://www.mtas.tennessee.edu/system/files/mrln/books/main/PC_1044_FAQ.pdf
- https://fox17.com/news/growing-nashville/tennessee-fast-track-development-bill-raises-concerns-over-automatic-approvals
- https://www.haynesboone.com/news/alerts/texas-senate-bill-840-by-right-multifamily-development-now-in-effect
- https://www.foley.com/insights/publications/2025/11/client-briefing-texas-senate-bill-840-and-texas-senate-bill-2477-89th-legislatu/
- https://www.kxan.com/wp-content/uploads/sites/40/2026/07/SB-840-Report-Final-TA-AEI-TFRS.pdf
- https://www.pew.org/fr/research-and-analysis/articles/2025/07/10/new-texas-laws-put-state-on-path-to-improved-housing-affordability
- https://canons.sog.unc.edu/2011/02/is-this-letter-worth-the-paper-its-printed-on/
- https://bergersingerman.com/news-insights/land-use-reliance-letters-can-you-truly-rely-on-them
- https://chambers.com/articles/zoning-trust-but-verify-authenticate-insure
- https://cvportal.colliercountyfl.gov/CityViewWeb/Planning/GetFile/13797684
- https://coloradosprings.gov/zoning-letters
- https://www.lynnwoodwa.gov/files/sharedassets/public/development-and-business-services/planning-amp-zoning/applications-and-checklists/zoning-verification-guide.pdf

Charlotte / Mecklenburg
- https://charlottenc.gov/Growth-and-Development/Planning-and-Development/Rezoning
- https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-07-01-2026.pdf
- https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-2026-04-09.pdf
- https://ww.charmeck.org/Planning/UserFees.pdf
- https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/pre-submittal
- https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Individual-Residential-Lot-Reviews?oc_lang=cs
- https://code.mecknc.gov/service/small-commercial-plan-review-services
- https://code.mecknc.gov/plan-review/commercial/express-onschedule

## Verification (adversarial pass)

Pass date: 2026-12-27. Method: independent WebSearch (standard and extended), domain-restricted to primary sources where possible (vendor pricing pages, enrolled bill text, state legislative offices, university policy centers). WebFetch unavailable. Verdicts: confirmed / refuted / needs_nuance / unverified.

| # | Claim in notes | Verdict | Correction or nuance | Source relied on |
|---|---|---|---|---|
| 1 | Zoneomics API: Starter $134/mo (10,000 tiles, 100 point calls), Builder $284/mo, Growth $549/mo (adds Premium schema, Bassett); 20% off annual | confirmed | Matches vendor pricing page; overage rates also published ($1.75/$1.50/$1.20 per point call by tier; $1.00 per Bassett query on Growth). | https://www.zoneomics.com/pricing/zoning-data-apis |
| 2 | Zoneomics reports: Brief $79, Summary $390, Full $990, Certified Zoning Letter $149; prelim 24 hrs, final 15 working days | needs_nuance | All figures appear on /pricing/reports, but a separate Zoning Due Diligence page sells the Full report at $870 pay-as-you-go or $594/mo (annual) for 12 reports/yr, and says zoning verification letters are charged separately; the 15-working-day figure applies to the Full report only. | https://www.zoneomics.com/pricing/reports ; https://www.zoneomics.com/pricing/zoning-due-diligence |
| 3 | Shovels: Free $0 (500 credits), Basic $599/mo (25,000), Pro $999/mo (50,000); 4,150+ jurisdictions, ~85% of population | needs_nuance | Prices confirmed. Jurisdiction count is inconsistent on Shovels' own site: documentation says ~2,000 jurisdictions (~85% of population, 10-30 added monthly), the API page says 2,750+, marketing pages say 4,150+. Also: self-serve Free/Basic/Pro plans carry no resale or redistribution rights, which matters for a reseller product. | https://www.shovels.ai/pricing ; https://docs.shovels.ai/docs/knowledge-base/data/geographic/coverage-areas |
| 4 | Shovels Decisions: 600+ cities, ~200,000 records, beta, 1 credit/query, statuses planned | confirmed | Beta launched June 2, 2026; records are built from posted agendas/minutes (so there is a lag until minutes post); Shovels says pricing will change when beta ends. | https://www.shovels.ai/blog/decisions-api-launch/ ; https://docs.shovels.ai/docs/knowledge-base/api/decisions/decisions-availability |
| 5 | Pulley raised $64M ($41M Series B led by Jump Capital + $23M Series A), Nov. 2026; 75+ licensed experts; 19,000+ jurisdictions; 96%/98% accuracy | needs_nuance | Funding confirmed by multiple outlets (announced Nov. 20, 2026; Series A led by CRV and Susa Ventures). Capability figures are vendor marketing and inconsistent: accuracy appears as 95%, 96% and 98% on different Pulley pages; jurisdiction count appears as ~2,000 (filed in), 19,000+ and 20,000+; "75+ licensed experts" was not found (Pulley pages cite 50+ licensed design pros and 300+ former building officials). No independent verification exists. | https://www.descubre.vc/en/news/pulley-raises-64m-across-series-a-and-b-to-speed-construction-permitting-with-ai-2026-11-20 ; https://www.withpulley.com/product/pathfinder |
| 6 | PermitFlow $54M Series B led by Accel, Dec. 2, 2025 | confirmed | Business Wire release dated Dec. 2, 2025; participants Kleiner Perkins, Felicis, Initialized, Altos, Y Combinator. One secondary outlet misdates the round to March 2026; ignore it. | https://www.businesswire.com/news/home/20251202551013/en |
| 7 | GreenLite $49.5M Series B led by Insight Partners | needs_nuance | Confirmed, but the notes leave the date as "2025-2026"; the round was announced Sept. 15, 2025 (Energize Capital, Craft, LiveOak, Chicago Ventures also participated). | https://www.insightpartners.com/ideas/greenlite-raises-49-5m-series-b-to-advance-the-privatization-of-construction-permitting-with-ai-powered-solutions/ |
| 8 | D'Amico, Soltas, Wang (Sept. 2026): 20-unit multifamily approval within six months fell from 71% (2000) to 44% (2025); ~39% higher rents per extra year of permitting | confirmed | Chicago Booth Review states both figures. Nuance: the rent figure is a cross-city correlation across 60 cities, not a causal estimate, and the authors say the most recent (2025) estimates are less certain. | https://www.chicagobooth.edu/review/slow-permit-slow-build ; https://ideas.repec.org/p/pri/cepsud/357.html |
| 9 | NAHB June 2026: regulation = $131,734 (26.4% of $499,500), up >40% from $93,870 (2021); 94.2% report delays | confirmed | Figures match NAHB's release and Eye on Housing. Nuance: survey-based (only 54 complete land-development responses, 337 builders), and NAHB says part of the increase is general inflation. | https://www.nahb.org/news-and-economics/press-releases/2026/06/regulatory-costs-jump-40-in-five-years-add-131734-to-new-home-prices ; https://eyeonhousing.org/2026/06/home-building-regulatory-cost-burdens-increased-40-from-2021-to-2026 |
| 10 | Texas SB 840 effective Sept. 1, 2025; applies to cities >150,000 in counties >300,000; density floor = greater of highest allowed or 36 units/acre | confirmed | Enrolled text (new Local Gov't Code Sec. 218.002) carries the 150,000/300,000 applicability test and the 36-units/acre floor; bill history shows effective 9/1/25. Also: height floor of 45 ft and max 1 parking space/unit. | https://capitol.texas.gov/tlodocs/89R/billtext/html/SB00840F.HTM |
| 11 | Georgia SB 447 signed May 11, 2026, effective July 1, 2026; 45/20/14-day reviews; fee refunds; automatic approval unverified | needs_nuance | Enacted as Act 513, effective July 1, 2026; 45/20/14-day structure and fee refunds confirmed in summaries. Nuance: the 45-day initial period pre-existed; per Nelson Mullins a land-disturbance permit is deemed complete but NOT automatically approved (remedy = fee refund plus mandamus with docket priority), whereas a private-provider inspection IS deemed approved if the locality fails to give timely deficiency notice. Enacted text not read directly. | https://www.nelsonmullins.com/insights/alerts/additional_nelson_mullins_alerts/all/2026-georgia-construction-legislation-contractor-licensing-permit-review-and-public-roofing-1 ; https://www.legis.ga.gov/api/document/docs/default-source/legislative-counsel-document-library/sumdoc2026-edit.pdf?sfvrsn=6257533e_2 |
| 12 | Tennessee PC 1044 effective Jan. 1, 2027; missed deadline = automatic approval as submitted | confirmed | UT Center for Local Planning / MTAS guides: staff comments within 30 business days, approval or forwarding to decision body within 60 business days, max two deficiency notices, 120-business-day surety release; missing deadlines triggers automatic approval. Statute text itself not read. | https://www.ips.tennessee.edu/sites/default/files/2026-06/Policy%20Guide%2C%20Public%20Chapter%201044%2C%20Development%20Review%20FINAL.pdf ; https://www.mtas.tennessee.edu/system/files/mrln/books/main/PC_1044_FAQ.pdf |
| 13 | Florida HB 803 signed May 6, 2026, effective July 1, 2026; private-provider review clock 10 business days (from 20); 5 days single-trade 1-2 family | confirmed | Legislature lists Governor approval 5/7/2026 (Becker says May 6) and Chapter 2026-63; July 1 effective date and 10/5-day clocks confirmed. Also adds a $7,500 residential permit exemption and 50% fee cut for full private-provider use. | https://www.flsenate.gov/Session/Bill/2026/803 ; https://beckerlawyers.com/what-florida-hb-803-2026-means-for-municipalities-counties-and-developers-in-florida/ |
| 14 | North Carolina: S205 stalled (last action June 11, 2025); only narrow 2025 changes (S.L. 2025-94); "NC does not" define review windows in statute | needs_nuance | Materially out of date on 2026. S.L. 2025-94 content is confirmed. But the 2026 budget (SB 257, S.L. 2026-41, signed July 7, 2026) broadened "development permit" to include legislative and quasi-judicial approvals (rezonings, conditional zoning), extended permit choice to rezonings, and lengthened the G.S. 160D-1403.1 limitations period from 1 to 3 years (effective July 1, 2026). The permit shot clock with automatic approval was dropped from the budget and from SB 445 (Regulatory Reform Act of 2026) per NCLM, which says it "remains eligible" for the Nov. 2026 session; CREDA Charlotte's recap claims a shot clock passed, which conflicts with NCLM. Treat "no NC shot clock" as correct but re-check after the Nov. 2026 session, and update the NC section for S.L. 2026-41. | https://www.nclm.org/media/umvhpl1m/2026_ga_eos_bulletin-2026-0902.pdf ; https://www.poynerspruill.com/thought-leadership/north-carolinas-2026-budget-bill-makes-sweeping-changes-to-land-use-and-zoning-law-what-local-governments-need-to-know/ ; https://www.ncleg.gov/BillLookup/2025/S257 |

Additional checks (not in the 14 above):
- NV5 standard zoning report $700-$850 incl. municipal fees, 2-3 weeks: confirmed on NV5's FAQ and Standard Zoning Report pages (https://www.nv5.com/real-estate-transaction-services/commercial-zoning/zoning-faqs/). NV5 also quotes 10-15 business days to finalize on another page.
- Deepblocks $99.99 / $299.99 / $499.99 per month with conflicting city counts (1/4/12 vs ~2/~14/~25): confirmed, including the discrepancy (https://deepblocks.com/ ; https://deepblocks.com/dev).
- Symbium $50 per plan check: confirmed on https://symbium.com/pricing/ . "270+ cities": unverified; the help-center availability list is mostly California and Colorado and the number was not surfaced by search.
- NBER "96% binary, 0.87 correlation, 0.9 on minimum lot size": needs_nuance. The paper is Bartik, Gupta and Milo, "The Costs of Housing Regulation: Evidence from Generative Regulatory Measurement" (latest version April 2026); 96% binary accuracy and 0.9 correlation on minimum lot size confirmed; the 0.87 figure was not found in the search excerpts; validation is against Pioneer Institute Massachusetts data only (https://conference.nber.org/conf_papers/f233049.pdf).
- Charlotte rezoning "four to six months at a minimum" (packet dated 07-01-2026): unverified. Older packets (2022-2024) say the timeframe "is dependent upon the complexity of the rezoning petition" and the phrase was not found; 2026 petition pages show public hearing to Council decision of roughly 5 weeks to 2 months, excluding the filing-to-hearing interval (https://www.charlottenc.gov/Growth-and-Development/Planning-and-Development/Rezoning/2026/2026-011).
- Zoneomics coverage "~20,000 municipalities" vs reseller "9,200": needs_nuance. A later Zoneomics post (CREXI partnership) claims 25,000+ jurisdictions, ~90.77M parcels and ~93% of U.S. population; all figures are self-reported and none is independently verified (https://www.zoneomics.com/blog/crexi-introduces-ai-powered-zoning-intelligence-with-zoneomics).
- S.L. 2025-94 (special use permit expiry, no minimum square footage under NC Residential Code, no refiling waiting periods): confirmed, effective Oct. 6, 2025 (https://www.ncleg.gov/Legislation/SummariesPublication/Summary/2025/15/H926-SMTQ-100(sl)-v-5).

### Claims to treat with caution

Claims with no URL or an uncaptured URL:
- Gridics "$60,000 per year" Miami license and "60% drop in front-counter calls" (page URL not captured; vendor case study).
- American Legal Publishing "Code Library of more than 1900 municipalities" (URL not captured) alongside the "more than 3,000 clients" figure; the two numbers are not reconciled.
- jentic.com "86 endpoints, no OpenAPI spec" for Accela (third-party listing, marked unverified in notes).
- NCLM reference to a 2024 twenty-day residential plan-review clock (no session law cited).
- Third-party Charlotte plan-review estimates (permitplace.com, permitflow.com): vendor SEO pages, not measured data.

Vendor marketing presented as or near fact:
- Pulley: 96%/98%/95% "diligence accuracy", 19,000+/20,000+ jurisdictions, "65% fewer review comments", "5x ARR growth". All self-reported; internal inconsistencies across Pulley's own pages.
- Symbium: checks run "with 100% accuracy"; "270+ cities" (unverified).
- Zoneomics: 20,000 vs 25,000 jurisdictions; 8M tiles; 600,000 properties; Bassett AI capabilities. No independent accuracy review exists.
- Shovels: "4,150+ jurisdictions" (own docs say ~2,000); "85% of population" is consistent across pages but self-reported.
- GreenLite: "accelerating permit timelines by 75%" (press release).
- Georgia trade group: permitting fell "from about a year to 10 weeks" (advocacy claim via HousingWire).
- Pulley/PermitFlow/GreenLite funding figures are confirmed, but their product-performance claims are not.

Other cautions for the report writer:
- NC section needs a 2026 update: S.L. 2026-41 (budget) made significant land-use changes (development-permit definition, permit choice for rezonings, 3-year limitations period) even though the shot clock was dropped; CREDA's claim that a shot clock passed conflicts with NCLM and should not be repeated without the enacted text.
- Georgia SB 447 remedy is fee refund plus mandamus for land-disturbance permits, deemed approval only for private-provider inspections; do not describe SB 447 as a general deemed-approval law.
- Shovels self-serve plans prohibit resale/redistribution; Zoneomics API data is internal-use only. Any reseller mode for Segment 1 customers needs negotiated licences from both.
- Zoneomics Full report price depends on which page/channel ($990 vs $870 vs subscription); quote a range.
- The 20-unit multifamily timeline study is a correlation across 60 cities; the "39% higher rents" figure should not be stated causally.
- Charlotte "4-6 months at a minimum" could not be independently found; cite the packet by date and treat as the City's own guidance, pending a direct read of the PDF.
