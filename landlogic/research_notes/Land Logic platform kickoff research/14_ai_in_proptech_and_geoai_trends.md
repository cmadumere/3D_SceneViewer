# 14. AI in proptech, AEC and GeoAI: trends 2025-2026, adoption, funding, failures and buyer expectations

Research date: 27 December 2026. Sources are 2025-2026 unless marked older. Items marked **(unverified)** could not be confirmed against a primary source. Method note: WebFetch was unavailable for most hosts, so findings come from WebSearch result content (which returns page extracts); where a number came only from a secondary summary rather than the publisher's page, that is noted.

## Summary

Real estate and construction have moved from "AI curiosity" to near-universal piloting with thin, uneven payoff: JLL's 2026 investor survey finds 83% of investors have at least one AI activity scaled or embedded and 80% report tangible benefits, yet only 15% have built custom agentic workflows everywhere they deploy AI and 43% struggle to hit their goals; Deloitte's 2027 outlook (fielded mid-2026) says 92% of CRE executives are still piloting or researching and only 8% have integrated AI; Dealpath finds 90% of institutional investors say data is limiting AI's impact; and First American/DealGround finds 66% of CRE professionals use AI weekly or daily but only 5% trust it enough to inform deal decisions. Money is flowing hard into the exact slice Land Logic occupies: proptech VC rebounded to about $16.7B in 2025 (up ~68%), the AI share rose from ~20% to 30%+, and 2025-2026 saw rounds for AI-native site/land/permitting companies including Pulley ($64M across Series A and B, Nov 2026), PermitFlow ($54M Series B, Dec 2025), Build ($8.5M seed, Jun 2026), Aarden ($8M, 2026), Algoma ($2.3M seed, 2025), Syte (EUR 9M Series A, Sep 2026) and Cadastral ($9.5M). Esri has made AI a platform pillar (100+ pretrained models in Living Atlas, AI assistants mostly still in beta, MCP support generally available on ArcGIS Location Platform and Enterprise as of December 2026), and open geospatial foundations usable in production now exist (AlphaEarth Satellite Embedding dataset in Earth Engine, Clay and Prithvi-EO-2.0 under Apache-2.0 code licenses, Overture Maps with 2.5B buildings and 475M addresses under ODbL/CDLA-style terms). The failures (Zillow Offers, Sidewalk Labs' Quayside and the absorption of Delve into Google, Tract's 2025 collapse) and the trust surveys point to the same lesson: buyers want speed and integration, but they will not stake a deal on an output they cannot verify, so explainability, data lineage and human-in-the-loop controls are the product, not a feature.

## Findings

### Q1. What 2025-2026 industry surveys report on AI adoption, budgets and perceived value

**Takeaway:** Adoption is near-universal at the pilot level; scaled, measurable value is rare; data quality and governance, not model quality, are the most-cited bottlenecks; budgets are nonetheless rising.

Cited findings:

- JLL 2026 Global Real Estate Investor AI Survey (800+ investors, 12 countries): 83% have at least one AI activity scaled or fully embedded; 81% of deployments use enterprise LLMs; 80% report tangible benefits yet 43% struggle to achieve goals; only 15% have built custom agentic workflows in all areas where they deploy AI; 69% feel direct competitive pressure from AI; 88% have hired dedicated AI talent or an AI lead; 81% have engaged external advisors. JLL warns of "competitive convergence as firms use identical tools on identical data." — https://www.jll.com/en-ch/insights/global-real-estate-investor-ai-survey and https://www.jll.com/en-sa/newsroom/ai-blind-spot-cre-investors-top-priorities-arent-delivering-the-biggest-returns (secondary: ConnectCRE, 12 Nov 2026, https://www.connectcre.com/national_topper/ai-roi-november-12-2026/)
- JLL 2025 Global Real Estate Technology Survey (1,500+ senior investor and occupier decision-makers, 16 markets): 88% of investors have started piloting AI, pursuing an average of five use cases simultaneously; 92% of occupiers running corporate real estate AI pilots; only 5% achieved all program goals, 47% achieved two to three; 87% report technology budgets increased because of AI; strategic advisory on technology/AI is the number one CRE tech budget priority for the next two years. — https://www.jll.com/en-ch/newsroom/real-estates-ai-reality-check-companies-piloting-only-achieved-all-ai-goals and https://www.jll.com/en-ca/insights/global-real-estate-cre-technology-survey.html
- Deloitte 2026 Commercial Real Estate Outlook (850+ executives, published Sep 2025): 19% say their organizations are still in early stages of the AI journey; 27% experiencing challenges with AI implementation (technical issues, lack of expertise, resistance to change). — https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook/2026.html
- Deloitte 2027 Commercial Real Estate Outlook (950 executives, fielded June-July 2026): 92% are in the piloting or research phase, only 8% have integrated AI solutions; more than 90% plan to increase data and technology spending next year (up from 76%), 16% by more than 10%; 65% of publicly listed respondents have selective AI solutions in production vs 58% of institutional and private firms. — https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook.html and https://www.deloitte.com/global/en/insights/industry/financial-services/commercial-real-estate-dashboard.html
- Dealpath "2026 State of AI in CRE Investing: Adoption Without Impact" (Censuswide, 103 institutional investment/technology professionals, US and Canada, 2Q 2026): 100% actively using AI in the investment process (another Dealpath summary says 97%); only 51% say it saves time once verification work is counted; 83% rate their data AI-ready yet 90% say data is limiting AI's impact; fragmented data is the top reason AI falls short (43%), ahead of hallucinations; only 35% named deal speed among outcomes AI most improved. Vendor-published; treat recommendations as positioning. — https://irei.com/news/dealpaths-2026-state-of-ai-in-cre-investing-survey-reveals-near-universal-adoption-yet-limited-impact-to-date/ and https://www.connectcre.com/stories/institutional-investors-say-data-problem-hinders-ai-use-in-decision-making/ and https://commercialobserver.com/2026/11/ais-payoff-dealpath-sroka/
- Keyway / The Appraisal "2025 State of AI Adoption in Real Estate": nearly half of firms actively piloting AI, fewer than 10% deployed at scale; boards and investment committees pushing for clearer proof of ROI. — https://commercialobserver.com/2026/02/ai-execution-commercial-real-estate/ and https://www.bisnow.com/biswire/new-industry-survey-explores-what-it-takes-for-real-estate-firms-to-move-from-ai-pilots-to-enterprise-deployment-779
- PwC/ULI Emerging Trends in Real Estate 2026 (released late 2025): respondents named AI the top disruptor; larger institutions pursuing the most aggressive deployments; common use cases are lease review, underwriting, data management; constraints are data quality, cost, cybersecurity and workforce reskilling. The 2027 edition (27 Oct 2026) names "AI and the Human Premium" as one of eight trends and says impact "remains uneven amid data, governance, cost, talent, and organizational barriers." — https://urbanland.uli.org/capital-markets-and-finance/pwc-and-uli-report-reveals-the-2026-real-estate-trends-transforming-where-we-live-work-and-invest and https://www.pwc.com/us/en/about-us/newsroom/press-releases/emerging-trends-in-real-estate-2027.html
- Grant Thornton 2026 Construction and Real Estate AI Impact Survey: 79% of boards have approved AI investments; governance lagging investment (other figures not retrieved). — https://grantthornton.com/insights/survey-reports/real-estate/2026/construction-and-real-estate-insights-2026-ai-impact-survey
- Dodge Construction Network / CMiC "AI for Contractors" (235 US general and trade contractors, fielded Sep-Oct 2025, published Dec 2025): 87% believe AI will meaningfully transform their business; current adoption described as low; more than half taking steps to integrate (piloting, upskilling); more than 70% of current users find AI tools highly effective versus previous methods. Exact "currently using" percentage not retrieved. — https://www.businesswire.com/news/home/20251205015633/en/ and https://www.constructiondive.com/news/builders-ai-transform-businesses-survey/807555/ and https://cmicglobal.com/resources/ebooks/Dodge-Construction-Network-Industry-Research-Report-AI-for-Contractors
- Procore Future State of Construction Report (7 Apr 2025, 1,200+ decision-makers, several countries): 55% of construction leaders believe automation will disrupt the industry within five years. A later Procore/SiteNews Canadian survey: 87% of firms rely on general productivity AI, only 14% use tools purpose-built for construction workflows such as RFIs and scheduling. — https://www.procore.com/press/future-state-of-construction-report and https://www.procore.com/en-ca/ebooks/sitenews-2026-can-construction-survey
- Autodesk State of Design & Make 2025 (fieldwork May-Aug 2024, so partly older): cross-industry trust in AI 65%, an 11-point decline; AECO leaders saying AI will enhance their industry fell from 80% to 68%; 46% agree AI will destabilize their industry; architecture lowest at 57%. — https://adsknews.autodesk.com/en/news/2025-state-of-design-and-make/ and https://www.autodesk.com/design-make/research/state-of-design-and-make-2025/industry and https://www.autodesk.com/blogs/construction/state-of-design-make-spotlight-construction/
- McKinsey (older, 2023 base): gen AI could generate $110B-$180B or more in value for real estate; newer McKinsey agentic-AI work estimates $430B-$550B annual value across real estate globally (labor-productivity analysis, 48 countries); McKinsey notes many organizations "finding it difficult to implement and scale use cases." — https://www.mckinsey.com/industries/real-estate/our-insights/generative-ai-can-change-real-estate-but-the-industry-must-change-to-reap-the-benefits and https://www.mckinsey.com/industries/real-estate/our-insights/how-agentic-ai-can-reshape-real-estates-operating-model
- Altus Group (older, Q4 2023 CRE Industry Conditions & Sentiment Survey): ~72% viewed AI positively, ~37% skeptical/unproven; positivity fell with experience (60% for 20+ years vs nearly 80% under 15 years); brokerage and lending were the most skeptical roles; nearly 90% at firms with over $5B CRE exposure saw practical applications vs 50% at firms under $1B. No newer Altus AI-specific survey found. — https://www.altusgroup.com/insights/the-real-estate-ai-debate-risk-or-revolution/
- CBRE: no 2025 investor AI survey found. CBRE's NZ Office Occupier Sentiment Survey 2026 reports 98% of respondents using some AI but only 13% embedding it in core workflows (67 occupiers); CBRE European Office Occupier Sentiment Survey 2026 reports 61% expect AI to reshape space requirements within two years. — https://www.cbre.com.au/insights/books/new-zealand-office-occupier-survey-2026/ai-adoption-real-estate-impacts and https://www.cbre.co.uk/insights/reports/european-office-occupier-sentiment-survey-2026

Inferences:
- The dominant buyer problem is not "do we have AI" but "why isn't it paying off"; the stated culprit is fragmented, ungoverned data. A platform whose core is a structured, lineage-tracked project and parcel data model (with AI on top) addresses the cited bottleneck directly.
- JLL's "competitive convergence" warning (everyone using the same LLM on the same data) is an argument for proprietary workflow data (test-fits, permit histories, client portfolios) as the moat rather than the model.

Gaps:
- No CBRE investor-side AI survey for 2025-2026 located. No Altus AI survey newer than Q4 2023 located. Exact Dodge "currently using" percentage not retrieved.

### Q2. AI-native proptech and AEC companies raising notable rounds 2025-2026 and their theses

**Takeaway:** Capital returned to proptech in 2025, concentrated in AI-native companies; the land/site/permitting niche is now crowded with well-funded specialists whose theses converge on "one AI workflow from site sourcing through approval."

Cited findings (funding market):
- CRETI: proptech investment about $16.7B globally in 2025, a 67.9% increase from 2024; AI share grew from ~20% in 2024 to at least 30% in 2025 (Commercial Observer, Oct 2025 estimate: 30-50%). — https://commercialobserver.com/2026/01/proptech-funding-2025/ and https://commercialobserver.com/2025/10/venture-capital-proptech-2026/ and https://finance.yahoo.com/news/proptech-funding-rose-16-7b-141500074.html
- Bisnow / PitchBook: AI-native companies about $4.5B of 2025 proptech funding; AI companies grew their share of proptech VC 42% year over year vs 24% for SaaS peers. — https://www.bisnow.com/news/national/proptech/rapid-ai-advances-unsettle-cre-tech-sector-cause-vcs-to-regroup-133660
- Crunchbase counts 2025 real estate startup funding at about $10.2B (different methodology from CRETI). — https://news.crunchbase.com/real-estate-property-tech/rebound-ai-fintech-data-eoy-2025/
- Wells Fargo's John Huber projected 2025 PE/VC proptech funding at $16.5B vs $19.4B in 2024, a decline; definitions differ. — https://commercialobserver.com/2025/12/proptech-funding-2025-figures-trends/
- The Real Deal: proptech funding surged to $3B in Q1 2026. — https://therealdeal.com/data/national/2026/proptech-funding-surges-in-q1-to-3b/
- Secondary (unverified against CRETI): more than $11.2B of 2025 funding came from deals over $100M and 31 companies captured over 72% of investment. — https://www.theaiconsultingnetwork.com/blog/proptech-vc-16-billion-ai-funding-cre-investors-2026

Cited findings (companies, site selection / land / permitting / development):
- Pulley: $64M total across a $41M Series B (Jump Capital, Catalyst Investors) and $23M Series A (CRV, Susa Ventures), announced 18-19 Nov 2026; AI-native permitting service claims approvals "up to 70% faster"; expanding into site selection tools and AI drawing review for code compliance; ARR up ~5x year over year (base undisclosed); claims $21B+ in managed commercial projects and clients including Amazon, Meta, Starbucks, Equinix, JLL **(client list unverified against primary)**. — https://www.morningstar.com/news/business-wire/20261118446586/pulley-raises-64m-to-accelerate-every-phase-of-real-estate-development and https://www.citybiz.co/?p=936101
- PermitFlow: $54M Series B dated 2 Dec 2025 (ZoomInfo/BuiltIn); earlier $31M Series A led by Kleiner Perkins (2024). — https://builtin.com/articles/ai-construction-platform-permitflow-secures-54m-series-b-20251203 and https://www.businesswire.com/news/home/20251202551013/en
- GovWell: $25M Series A led by Insight Partners (May 2026) for government-side permitting and licensing. — https://www.axios.com/pro/enterprise-software-deals/2026/05/14/govwell-25m-government-permitting-tech
- Govstream.ai (Seattle area): $3.6M seed (Dec 2025) for AI-native city permitting. — https://geekwire.com/2025/seattle-area-startup-govstream-ai-raises-3-6m-to-improve-city-permitting-processes-using-ai
- Shovels: $5M seed (Jun 2025), building-permit data aggregator. — https://commercialobserver.com/2025/06/shovels-proptech-permits/
- GreenLite: $28.5M Series A led by Craft Ventures (date not shown in result; **unverified**). — https://techcrunch.com/?p=2668036
- Build (London/New York): $8.5M seed led by Index Ventures (30 Jun 2026); AI for infrastructure/data-centre development workflows: site sourcing, technical due diligence, power assessment, early-stage design. — https://siliconangle.com/2026/06/30/build-raises-8-5m-accelerate-industrial-infrastructure-development-project-work/ and https://aecmag.com/ai/build-raises-8-5m-seed-for-ai-driven-infrastructure-due-diligence-platform/
- Aarden (Seattle): $8M led by Overture Ventures (2026), total $12M; helps landowners evaluate uses and negotiate with data-center and clean-energy developers. — https://geekwire.com/2026/seattle-startup-aarden-raises-8m-to-help-landowners-navigate-the-ai-and-energy-building-boom
- Algoma: $2.3M seed (May 2025), "AI engine behind every real estate deal," site evaluation and feasibility for developers. — https://proptechconnect.com/algoma-raises-2-3m-seed-round-to-become-the-ai-engine-behind-every-real-estate-deal/
- Prophetic: seed led by Entrada Ventures (Apr 2025); AI determines lot and road layouts and calculates yields net of wetlands and floodplains. — https://pulse2.com/prophetic-seed-funding-raised-for-real-estate-development-opportunity-analysis/amp/
- Cadastral (New York): $9.5M for AI in commercial real estate. — https://dealroom.co/news/129332-cadastral-raises-9-5m-for-ai-in-commercial-real-estate/
- Syte (Germany): EUR 9M Series A (17 Sep 2026), early-stage planning analytics mapping 62M+ parcels in Germany. — https://tech.eu/2026/09/17/syte-raises-eur9m-to-automate-early-stage-real-estate-planning/
- Smart Bricks: $5M pre-seed led by a16z speedrun (10 Feb 2026), AI investment finder. — https://techcrunch.com/2026/02/10/proptech-startup-smart-bricks-raises-5-million-pre-seed-in-round-led-by-a16z/
- Acres: AI land search and zoning intelligence (product coverage, no round amount retrieved). — https://www.housingwire.com/articles/acres-ai-land-search-zoning-intelligence/
- TestFit (generative site planning, Dallas): $2M seed 2020, $20M Series A Jul 2022 (Parkway Venture Capital), total $22M; Prologis invested and deployed it (2023); 2025 shows only an undisclosed Trimble 0-60 accelerator entry (18 Aug 2025); no 2025-2026 equity round found. Site Solver, Site Intelligence and Pro Forma launched 2023. — https://www.cbinsights.com/company/testfit/financials and https://www.globest.com/2022/07/28/testfit-gets-20m-in-series-a-funding and https://architosh.com/2023/09/prologis-invests-in-testfit-deploys-ai-software

Cited findings (construction AI):
- Bedrock Robotics: emerged from stealth Jul 2025 with $80M seed+A; Bisnow reports a ~$270M raise from Alphabet and Nvidia; Crunchbase says it was 2026's largest recipient at $870M across two rounds. — https://www.bisnow.com/news/national/proptech/construction-ai-startup-bedrock-raises-270m-from-alphabet-nvidia-133068 and https://news.crunchbase.com/venture/sector-snapshot-2026-construction-robotics-funding-soars-bedrock/
- Trunk Tools: $40M Series B led by Insight Partners (24 Jul 2025), total ~$70M; AI over project documents for field teams. — https://siliconangle.com/2025/07/24/trunk-tools-raises-40m-revolutionize-construction-teams-interact-project-data/
- Buildots: $45M led by Qumra Capital (29 May 2025), total $166M; AI progress tracking. — https://techcrunch.com/2025/05/29/buildots-raises-45m-to-help-companies-track-construction-progress/
- Bisnow (2026): four newest proptech unicorns show AI's increasing role. — https://www.bisnow.com/news/national/proptech/the-4-newest-proptech-unicorns-show-ais-increasing-role-in-real-estate-133304

Inferences:
- The permitting wedge is the most heavily funded piece of Land Logic's arc (Pulley, PermitFlow, GovWell, Govstream, Shovels, GreenLite): expect them to move upstream into site selection (Pulley says so explicitly). Land Logic's differentiation must come from the portfolio/multi-client packaging workflow and the seamless hand-off across stages, not from permitting alone.
- Data-center and energy land demand is the hot sub-theme (Aarden, Build), which matters locally: Charlotte imposed a data-center moratorium in June 2026 (see Q7).

Gaps:
- No Deepblocks or Giraffe funding information found. No full-year 2025 construction-tech dollar total found.

### Q3. What Esri is doing in AI and how it affects partners building on ArcGIS

**Takeaway:** Esri has organized "GeoAI" into three pillars (AI assistants, AI tools and models, agentic AI), ships 100+ pretrained models, keeps most assistants in beta, and in late 2026 made MCP support generally available so external agents can call ArcGIS; partners can now build LLM agents that use ArcGIS as a tool, but Esri-hosted agentic features need connectivity and specific license tiers.

Cited findings:
- Three pillars: AI assistants (user experience), AI tools and models (GIS science), agentic AI (organization-wide impact). — https://www.esri.com/about/newsroom/arcwatch/how-geospatial-ai-is-transforming-common-gis-workflows and https://www.esri.com/about/newsroom/arcnews/the-next-era-of-ai-and-arcgis
- Assistants status: "a few of these assistants are generally available, many are still in beta or preview" (ArcNews Summer 2026); Item Details assistant is the only one in ArcGIS Enterprise 12.0; roadmap lists Business Analyst, Survey123, Translation, Documentation, StoryMaps, Arcade, Teams assistants in 2026 Q2 and later, and an ArcGIS Pro Assistant with ArcPy capability needing Pro 3.5+ (3.6+ for ArcPy), "subject to change"; admins get a role-based privilege to roll out assistants gradually and a setting to block beta features. — https://www.esri.com/about/newsroom/arcnews/ai-assistants-in-arcgis-provide-practical-help-and-give-useful-results and https://ngmdb.usgs.gov/Info/dmt/docs/DMT26_Tighe.pdf and https://www.esri.com/content/dam/esrisites/en-us/media/powerpoints/2026-ai-assistants-micro-region.pdf
- Feb 2026 update added Notebooks, Solutions and Item Details assistants in beta; Jun 2026 and Nov 2026 "what's new" posts continue the cadence. — https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-february-2026 and https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-june-2026 and https://www.esri.com/arcgis-blog/products/arcgis/geoai/whats-new-in-geospatial-ai-november-2026
- ArcGIS Pro assistant (beta): answers questions, performs actions, generates queries and ArcPy code; was private beta via Early Adopter Community; organization admin must enable AI assistants. — https://www.esri.com/arcgis-blog/products/arcgis-pro/announcements/try-the-arcgis-pro-assistant-3-7-beta-and-get-more-done-in-arcgis-pro and https://doc.esri.com/en/arcgis-pro-assistant/latest/index.html
- Pretrained models: "over 100 pretrained models" in Living Atlas as Deep Learning Packages (DLPKs) with documented inputs, outputs, training data and limitations; since Jul 2025 Living Atlas also distributes open-source foundation models (e.g., a Global Location Encoder on Sentinel-2 for location embeddings); requires ArcGIS Online or Enterprise license and a Professional or Professional Plus user type. — https://www.esri.com/en-us/geospatial-artificial-intelligence/deep-learning-models and https://www.esri.com/arcgis-blog/products/arcgis-pro/geoai/introducing-geospatial-foundation-models-in-arcgis and https://www.esri.com/arcgis-blog/products/arcgis/geoai/whats-new-in-ai-tools-and-models-in-arcgis-q2-2026
- Architecture guidance: pretrained models, org-trained models, AI-embedded geoprocessing and arcgis.learn run in cloud, hybrid, on-prem and disconnected environments and "do not depend on LLMs and the LLM gateway"; Esri plans self-hosted support for "a small, defined list of LLMs"; certain assistants only support the LLM gateway pattern; AI assistants and Esri-hosted agentic features are not available in fully disconnected environments. — https://architecture.arcgis.com/en/industry-and-tech-patterns/ai-lens/ai-tools-and-models.html and https://architecture.arcgis.com/en/industry-and-tech-patterns/ai-lens/integration-and-interoperability.html
- MCP: beta started 29 Jun 2026 on ArcGIS Location Platform; December 2026 announcement says MCP support is now generally available for ArcGIS Location Platform and ArcGIS Enterprise; MCP for ArcGIS Enterprise installs on the hosting server and supports API key, token and OAuth 2.0; Esri plans MCP across Enterprise, Online and Location Platform. — https://www.esri.com/about/newsroom/announcements/esri-brings-location-intelligence-to-ai-agents-with-mcp-support and https://www.esri.com/arcgis-blog/products/platform/developers/mcp-support-beta-and-arcgis-static-maps-service-in-arcgis-location-platform-release and https://www.esri.com/arcgis-blog/products/arcgis-enterprise/geoai/mcp-for-arcgis-enterprise-geo-enabling-external-ai-applications-with-arcgis-enterprise
- ArcGIS agentic developer toolkit: an Esri-hosted documentation MCP server plus agent skills for SDK/API docs, auth patterns, tutorials and samples; free to use. — https://www.esri.com/arcgis-blog/products/developers/developers/improving-ai-assisted-workflows-with-the-arcgis-agentic-developer-toolkit
- Esri-Microsoft collaboration to integrate Azure AI Foundry with ArcGIS. — https://www.esri.com/about/newsroom/announcements/esri-collaborates-with-microsoft-to-bring-arcgis-users-new-ai-enhancements
- Esri guidance to users: assistants are grounded in Esri documentation; "apply human judgment when interpreting and acting on the assistant's outputs." — https://www.esri.com/content/dam/esrisites/en-us/media/powerpoints/2026-ai-assistants-micro-region.pdf

Inferences:
- For a team with an ArcGIS JS background, the cleanest path is: Land Logic's own agent (any LLM) calling ArcGIS Location Platform / Enterprise through MCP for basemaps, geocoding, routing and hosted layers, while keeping Land Logic's domain workflow and data model outside Esri. This avoids dependence on Esri's beta assistants and their license-tier gating.
- Esri's own assistants target GIS analysts, not real estate executives; the "natural language for older real estate professionals" layer is not something Esri ships today.

Gaps:
- No independent data on Esri partner-program AI adoption or how assistants affect partner-built products. ArcGIS Location Platform MCP pricing not retrieved.

### Q4. Geospatial foundation models and open data usable in production, and costs

**Takeaway:** Production-ready building blocks now exist: AlphaEarth annual 10 m embeddings in Earth Engine (commercial via Earth Engine plans), Clay and Prithvi-EO-2.0 open weights (Apache-2.0 code; check Clay weight license), Overture Maps (2.5B buildings, 475M addresses, monthly releases, ODbL buildings theme) and Microsoft footprints (ODbL). Most research GeoFMs, however, remain hard to operationalize.

Cited findings:
- AlphaEarth Foundations (Google DeepMind, 30 Jul 2025): fuses optical, radar, lidar, climate and other public sources at 10x10 m for land and coastal waters; 64-dimensional annual embeddings; 24% lower error than tested models on average, strong when labels are scarce; released as the Satellite Embedding dataset in Google Earth Engine, 1.4 trillion+ embedding footprints per year; partners include MapBiomas and Global Ecosystems Atlas; part of Google Earth AI. — https://deepmind.google/blog/alphaearth-foundations-helps-map-our-planet-in-unprecedented-detail/
- Google Earth AI: Geospatial Reasoning agent described as "experimental"; Earth AI models and datasets integrated with BigQuery and Gemini Enterprise Agent Platform; WeatherNext 3 available for enterprise use; Imagery Insights datasets sold as annual subscriptions with monthly billing through a Google Maps Platform subscription for use in BigQuery (no list price published); availability/terms may differ in the EEA. — https://research.google/blog/putting-earth-ai-to-work-geospatial-agents-for-our-planets-biggest-challenges/ and https://blog.google/technology/research/new-updates-and-more-access-to-google-earth-ai/ and https://cloud.google.com/blog/products/data-analytics/google-earth-ai-models-and-datasets-in-bigquery and https://mapsplatform.google.com/maps-products/geospatial-analytics/
- Google Earth Engine pricing: Limited plan usage-only (no platform fee, no SLA); Basic $500/month; Professional $2,000/month; Premium on request; compute $0.40 per EECU-hour for the first 10,000 hours, $0.28 for 10,000-500,000, $0.16 above; noncommercial use free for qualifying users; switching a project to commercial is permanent; Earth Engine usage in BigQuery is billed in BigQuery slot hours instead. The pricing page's age is uncertain (search metadata suggests it may be several years old) so verify before budgeting. — https://cloud.google.com/earth-engine/pricing and https://developers.google.com/earth-engine/guides/noncommercial_tiers
- BigQuery: on-demand $6.25 per TiB scanned (first 1 TiB/month free); storage $0.02 per GiB (first 10 GiB free). — https://cloud.google.com/bigquery/pricing
- Clay Foundation Model: ViT masked autoencoder over Sentinel-2, Sentinel-1 and DEM producing embeddings for any place and time; GitHub code Apache-2.0; Hugging Face card lists weights under OpenRAIL-M (license ambiguity to resolve before commercial use); embeddings published on Source Cooperative under ODC-BY; a 2026 review of 89 GeoFMs placed Clay at the highest interaction-paradigm coverage among open models. — https://clay-foundation.github.io/model and https://huggingface.co/made-with-clay/Clay and https://source.coop/clay/clay-model-v0-embeddings/ and https://arxiv.org/pdf/2608.03804
- Prithvi-EO-2.0 (IBM, NASA, Jülich): 300M and 600M parameter variants plus temporal-location (TL) versions; Hugging Face model cards list apache-2.0; available via TerraTorch and GitHub; technical report arXiv 2412.02732. — https://huggingface.co/ibm-nasa-geospatial/Prithvi-EO-2.0-600M and https://research.ibm.com/blog/prithvi2-geospatial and https://arxiv.org/abs/2412.02732
- Usability of GeoFMs: "How Usable Are Geospatial Foundation Models? A Systematic Evaluation of 89 Models" (arXiv 2608.03804; models released Oct 2025-Jan 2026): 26 of 89 have no weights (Level 0), 19 need complicated environment setup (Level 1); prompt-based exploration and human-in-the-loop retraining each appear in only three models; very few offer a GUI or API. Figures from a blog summary of the paper; **verify against the PDF**. — https://arxiv.org/pdf/2608.03804 and https://geo.malagis.com/how-usable-are-geospatial-foundation-models.html ; a companion NeurIPS 2026 paper is titled "No One Knows the State-of-the-Art in Geospatial Foundation Models." — https://arxiv.org/pdf/2605.12678
- Overture Maps: 2026-11-18.0 release on schema v2.0.0; totals 2.5 billion buildings, 475 million addresses, ~90 million places, 94 million km of roads; buildings grew 10.3M in Nov 2026 led by a refreshed Esri Community Maps extract (+5.3M); addresses theme still alpha as of Aug 2026 (455M records in Oct 2025, moving toward GA; US NAD refreshed to v22 Apr 2026); September 2026 major schema release removed the deprecated `categories` property in places; no parcels theme found. Foundation reached 50 members; Overture data feeds NVIDIA's GeoNeMo agentic AI toolkit. — https://docs.overturemaps.org/release/latest and https://docs.overturemaps.org/blog/2026/08/19/release-notes/ and https://docs.overturemaps.org/blog/2026/04/15/release-notes/ and https://docs.overturemaps.org/blog/2025/10/22/release-notes/ and https://www.linuxfoundation.org/press/overture-maps-foundation-reaches-50-members-as-industry-converges-on-open-data-to-ground-ai and https://www.linuxfoundation.org/press/overture-maps-foundation-brings-planetary-scale-trusted-geospatial-data-to-new-nvidia-geonemo-agentic-ai-toolkit
- Licensing: Overture buildings theme is ODbL (includes OSM); Microsoft Global ML Building Footprints are ODbL-1.0 (Planetary Computer); Overture's Sep 2025 release added a per-source `license` property for Microsoft and OSM features; Overture buildings combine Microsoft, OSM, Esri and Google footprints. ODbL carries share-alike obligations on derived databases. — https://docs.overturemaps.org/guides/buildings and https://planetarycomputer.microsoft.com/api/stac/v1/collections/ms-buildings and https://github.com/microsoft/globalmlbuildingfootprints and https://docs.overturemaps.org/blog/2025/09/24/release-notes/ and https://overturemaps.org/case-study/2026/powering-microsoft-maps-with-overture-faster-releases-better-data/
- Esri Living Atlas foundation models (see Q3) offer a Global Location Encoder DLPK for embeddings inside ArcGIS. — https://www.esri.com/arcgis-blog/products/arcgis-pro/geoai/introducing-geospatial-foundation-models-in-arcgis
- SatlasPretrain: **not researched in this pass**; it predates 2025 (AI2, 2023) and no 2025-2026 updates surfaced in the searches run.

Inferences:
- For parcel-level land analysis, embeddings (AlphaEarth via Earth Engine, Clay/Prithvi self-hosted) are best used for similarity search ("find sites like this one") and change detection, not as a replacement for authoritative parcel, zoning and utility data, which none of these open sources provide (Overture has no parcels theme).
- ODbL share-alike on buildings data needs a legal read before Land Logic mixes it into a proprietary, resold dataset; keep open-licensed layers in separately licensed stores.

Gaps:
- No published price for the Satellite Embedding dataset beyond general Earth Engine rates; no list price for Imagery Insights subscriptions; Clay weight license ambiguity unresolved.

### Q5. State of LLM-driven GIS and what practitioners say about accuracy

**Takeaway:** Text-to-map and agentic GIS are shipping (Felt AI with MCP, Esri assistants in beta, QGIS AI-agent plugins), but there is no independent accuracy data for the commercial products; academic benchmarks show frontier models solve multistep GIS tasks inconsistently and commonly misread spatial relationships.

Cited findings:
- Felt AI: build maps and spatial applications from prompts; QGIS plugin integration; MCP included on Business tier and up; AI credits per plan (Team 250/mo, Business 1,000/mo, Enterprise 2,500/mo); 50 extra credits $5/month. No independent accuracy data found. — https://felt.com/blog/felt-ai-build-spatial-applications-with-just-a-prompt and https://felt.com/pricing and https://felt.com/ai-information
- QGIS: "GeoGPT AI Agent" plugin listed as an autonomous agent "powered by Anthropic Claude, with 1308+ tools"; other LLM plugins tagged openai/geoprompt exist (GeoPrompt Urban Scenario Visualizer, GeoEDGE AI, QGPT Agent). Listings give no accuracy figures. — https://plugins.qgis.org/plugins/qgis_ai_agent/ and https://plugins.qgis.org/plugins/tags/openai/ and https://plugins.qgis.org/plugins/GeoPrompt_Urban_Scenario_Visualizer/
- GeoBenchX (arXiv 2503.18129, v2 revised Oct 2025): tool-calling agent with 23 geospatial functions across four difficulty tiers plus intentionally unsolvable tasks; v2 found o4-mini and Claude 3.5 Sonnet best overall, with GPT-4.1, GPT-4o and Gemini 2.5 Pro Preview close behind and better at identifying unsolvable tasks; common errors: "misunderstanding geometrical relationships, relying on outdated knowledge, and inefficient data manipulation." — https://arxiv.org/abs/2503.18129
- Esri's own guidance that assistant outputs require human judgment (see Q3); an Esri Community practitioner reports using AI for SQL generation and checking output against table structure, finding it most useful for multi-join or date-arithmetic queries. — https://community.esri.com/discussion/1685489/from-prompt-to-product-how-i-use-ai-tools-to-supercharge-my-gis-workflow
- Academic LLM-GIS work in 2025 (e.g., Pierdicca et al., "On the Use of LLMs in GIS-based" tasks; an OST student project on a GenAI QGIS plugin) exists but offers no product-level accuracy for Felt or Esri. — https://iris.univpm.it/retrieve/faf85345-a6d9-463f-a954-0ec22917dc5e/Pierdicca_On-Use-LLMs-GIS-Based_2025.pdf
- Google Earth web added experimental Gemini-powered geospatial search and analysis for eligible users (third-party write-up). — https://dev.to/alifar/google-earth-adds-gemini-powered-geospatial-search-and-map-analysis-on-the-web-957
- Practitioner guide comparing Giraffe, Felt, CARTO, Aino and ArcGIS GeoAI for architects/planners (2026) describes Felt as an in-map assistant that runs analysis; no measured accuracy. — https://www.studiomatrx.org/guides/ai-gis-mapping-tools-architects

Inferences:
- Natural-language GIS works best when the LLM orchestrates deterministic tools (buffers, overlays, SQL) rather than reasoning about geometry itself; GeoBenchX failure modes argue for a constrained tool-calling architecture with typed geospatial functions and a "cannot answer" path.
- Credit-metered AI (Felt) is an emerging norm for pricing LLM features in GIS SaaS.

Gaps:
- No r/gis or GIS StackExchange threads surfaced in results; no independent evaluation of Felt AI, ArcGIS assistants or GeoGPT accuracy exists in the sources found.

### Q6. AI real estate products that failed, pivoted or shut down, and lessons

**Takeaway:** The documented failures were not caused by weak models alone: Zillow Offers combined model error with human overrides and market timing; Sidewalk Labs lost public trust and folded Delve into Google; Tract died of premature scaling and an unready market. Lesson: pair models with governance, honest uncertainty, and a business model that is not levered to model accuracy.

Cited findings:
- Zillow Offers (2021; older): CEO blamed the AI's inability to predict home prices; analyses say executives raised algorithm estimates to boost conversion; a secondary source cites a federal court describing Zillow deliberately pushing offers above algorithmic prices **(verify against filing)**; Stanford GSB: iBuyers must move fast while pricing accurately, intermediation is profitable only for the most liquid, easiest-to-value homes, algorithms struggle with condition and neighborhood factors; losses crystallized when the market turned in Q3 2021. — https://www.gsb.stanford.edu/insights/flip-flop-why-zillows-algorithmic-home-buying-venture-imploded and https://housingwire.com/articles/5-takeaways-from-zillows-nightmare and https://incidentdatabase.ai/reports/8268/ and https://aisel.aisnet.org/jise/vol35/iss1/7
- Sidewalk Labs (older, 2020-2021): Toronto Quayside shut May 2020, citing financial viability "amid economic uncertainty"; Bloomberg noted ambitions had been scaled back before the pandemic; commentary cites public trust and governance disputes ("who actually has power here in this public-private partnership") and tone-deafness to Canadian political context. Delve (AI + GIS development optimization tool, launched after a generative-design prototype) did not shut down: Sidewalk announced Pebble, Mesa, Delve and Affordable Electrification "will join Google." — https://techcrunch.com/2020/05/07/sidewalk-labs-shuts-down-toronto-project/ and https://www.marketplace.org/episode/2024/12/04/why-googles-smart-city-failed/ and https://techcrunch.com/?p=2248867 and https://urbanland.uli.org/economy-markets-trends/ul-interview-test-driving-delve-a-tool-for-designing-better-more-sustainable-cities?p=51
- Tract (London AI planning/land startup): shut April 2025 after raising GBP 744,000 pre-seed (Apr 2024); founders' postmortem cites "vanity and stupidity," poor financial management, premature scaling, overspending on contractors and a US trip, remote work, and a market not ready to pay; advice: move to the US market, keep asking what you learned from customers. UK proptech investment fell to GBP 174M across 98 deals in 2024 (Beauhurst). — https://www.uktech.news/proptech/vanity-and-stupidity-ai-proptech-startup-tract-shuts-for-business-20250404 and https://sifted.eu/articles/ai-proptech-startup-tract-blog and https://businesscloud.co.uk/news/tract-co-founder-release-postmortem-after-startup-collapses/
- Broader 2025 shutdowns were debt/market-driven rather than AI-driven: EasyKnock insolvent, Divvy Homes sold to Maymont Homes (Jan 2025); Veev near closure after failing to raise (older). — https://techcrunch.com/2025/01/18/once-high-flying-proptech-startups-divvy-homes-easyknock-are-the-latest-to-struggle and https://www.bisnow.com/news/national/proptech/proptech-startup-veev-on-edge-of-closure-after-failing-to-acquire-funding-121831
- VC view (2026): rapid AI advances unsettle CRE tech incumbents; "the real reshuffle is still ahead." — https://www.bisnow.com/news/national/proptech/rapid-ai-advances-unsettle-cre-tech-sector-cause-vcs-to-regroup-133660

Inferences:
- Do not tie Land Logic's revenue to the accuracy of its own predictions (no principal risk, no success fees on AI estimates); sell workflow, evidence and time saved.
- Public-sector-facing features (permitting) need governance transparency to avoid the Sidewalk trust failure.

Gaps:
- Opendoor's 2025 performance not researched. No documented failure of a site-selection AI product in the US found.

### Q7. What buyers and brokers expect from AI tools, and what makes them distrust them

**Takeaway:** Buyers expect speed and productivity (research, comps, document review, presentations) and now take AI use for granted; they withhold trust for decisions because of accuracy, hallucinations, lack of explainability, unclear tool choice, and ungoverned data. Trust falls with seniority and with exposure to errors.

Cited findings:
- First American Data & Analytics / DealGround "CRE Industry Pulse Check" (255 CRE professionals across brokerage, lending, development, asset management; fielded 31 Mar-8 Apr 2026; released 12 May 2026): 66% use AI weekly or daily; 5% trust it enough to inform deal decisions; 34% do not know which tools to use; 32% cite accuracy concerns; top uses are market research/comparables (20%), lease abstracting/document review (15.3%), marketing/presentation support (13.7%); underwriting adoption limited; "AI adoption in CRE is no longer the question — trust is." — https://www.firstam.com/news/2026/fa-dna-dealground-ai-adoption-20260512.html and https://www.mpamag.com/us/specialty/commercial/cre-brokers-use-ai-daily-but-rarely-trust-it-for-deals/574929
- GlobeSt (May 2026): only 2% of California CRE professionals have full trust in AI to make decisions. — https://www.globest.com/amp/2026/05/20/only-2-of-california-cre-pros-have-full-trust-in-ai-to-make-decisions/
- RPR / NAR members (225 respondents): 82% use AI in their business, 92% using or planning; top concern is accuracy of outputs (63%), then compliance/legal (49%) and misreading market data (47%). — https://blog.narrpr.com/tips/real-estate-agents-use-ai and https://www.nar.realtor/magazine/real-estate-news/technology/youve-tried-ai-but-can-you-trust-it
- Inman (2026): agents keep "healthy skepticism" about accuracy but few see it as blocking use; Inman/Lofty AI survey Oct 2026 and brokerage adoption coverage May 2026. — https://www.inman.com/2026/05/18/real-estate-brokerage-ai-adoption/ and https://www.inman.com/2026/10/19/inman-lofty-ai-survey/
- Keyway / The Appraisal commentary (Feb 2026, reported by secondary source): 44% of investment committees do not trust AI-generated analysis; top concern unreliable outputs and hallucinations (41%); core problem framed as explainability, since professional outputs must be defensible **(figures from secondary summary; verify with Keyway)**. — https://commercialobserver.com/2026/02/ai-execution-commercial-real-estate/
- Cotality: trust among prospective US buyers in AI home-search tools fell from 30% in 2025 to 16%. — https://www.cotality.com/nz/insights/analysis/trust-but-verify-ai
- Dealpath 2026: 51% say AI saves time only after accounting for verification; fragmented data (43%) tops the list of why AI falls short; CEO prescription is centralizing, structuring and governing deal data. — https://irei.com/news/dealpaths-2026-state-of-ai-in-cre-investing-survey-reveals-near-universal-adoption-yet-limited-impact-to-date/
- JLL 2026: 81% of deployments use enterprise LLMs; investors aim for outperformance but realize efficiency gains; JLL recommends evaluating AI through a "value retention lens." — https://www.jll.com/en-ch/insights/global-real-estate-investor-ai-survey
- Autodesk (fieldwork 2024): trust in AI fell 11-14 points across design and construction populations. — https://adsknews.autodesk.com/en/news/2025-state-of-design-and-make/
- Altus (older, Q4 2023): skepticism concentrated in brokerage and lending and among 20+ year veterans. — https://www.altusgroup.com/insights/the-real-estate-ai-debate-risk-or-revolution/
- Local context, Charlotte: City Council voted 8 Jun 2026 to pause new data-center applications for 150 days, then extended the moratorium 11 months (ending no later than 18 Oct 2027); before the pause data centers were allowed by right in eight zoning districts; staff reviewing zoning and performance standards and cost-sharing for energy and water; UNC School of Government notes NC localities must treat unlisted uses as the closest similar use. — https://charlottenc.gov/City-News/Data-Centers-Moratorium-FAQs and https://www.axios.com/local/charlotte/2026/06/09/charlotte-data-center-moratorium-150-days and https://www.wfae.org/energy-environment/2026-10-27/charlotte-extends-its-data-center-moratorium-for-11-more-months and https://www.sog.unc.edu/blogs/coates-canons/data-centers-and-zoning-north-carolina

Inferences:
- The buyer wants three things at once: speed (research and documents), a defensible trail (sources, assumptions, confidence), and a path into the tools they already use (exports, presentations). Features that show their work (citations to parcel records, ordinance sections, imagery dates) convert "productivity AI" into "decision AI."
- The 34% "don't know which tools to use" figure is an opening for an opinionated, guided, natural-language front door aimed at non-technical senior professionals.

Gaps:
- No survey isolating explainability as a measured requirement among brokers; the explainability point rests on Keyway commentary and vendor framing.

## Numbers and prices

| Item | Value | As-of date | URL |
|---|---|---|---|
| JLL investor AI survey sample | 800+ investors, 12 countries | 2026 | https://www.jll.com/en-ch/insights/global-real-estate-investor-ai-survey |
| Investors with at least one AI activity scaled/embedded (JLL) | 83% | 2026 | https://www.jll.com/en-ch/insights/global-real-estate-investor-ai-survey |
| Investors with custom agentic workflows in all deployed areas (JLL) | 15% | 2026 | https://www.jll.com/en-ch/insights/global-real-estate-investor-ai-survey |
| Investors reporting tangible AI benefits / struggling to reach goals (JLL) | 80% / 43% | 2026 | https://www.jll.com/en-sa/newsroom/ai-blind-spot-cre-investors-top-priorities-arent-delivering-the-biggest-returns |
| Investors piloting AI (JLL Tech Survey) | 88%, avg 5 use cases | 2025 | https://www.jll.com/en-ch/newsroom/real-estates-ai-reality-check-companies-piloting-only-achieved-all-ai-goals |
| Achieved all AI program goals (JLL) | 5% | 2025 | https://www.jll.com/en-ch/newsroom/real-estates-ai-reality-check-companies-piloting-only-achieved-all-ai-goals |
| Tech budgets increased because of AI (JLL) | 87% | 2025 | https://www.jll.com/en-ca/insights/global-real-estate-cre-technology-survey.html |
| CRE execs piloting/researching vs integrated AI (Deloitte 2027 outlook) | 92% / 8% | fielded Jun-Jul 2026 | https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook.html |
| Execs planning to increase data/tech spend (Deloitte) | >90% (from 76%) | 2026 | https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook.html |
| Deloitte 2026 outlook sample | 850+ executives | Sep 2025 | https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook/2026.html |
| Dealpath: say data is limiting AI impact | 90% (n=103) | 2Q 2026 | https://irei.com/news/dealpaths-2026-state-of-ai-in-cre-investing-survey-reveals-near-universal-adoption-yet-limited-impact-to-date/ |
| Dealpath: fragmented data top reason AI falls short | 43% | 2Q 2026 | https://www.connectcre.com/stories/institutional-investors-say-data-problem-hinders-ai-use-in-decision-making/ |
| First American/DealGround: weekly-or-daily AI use / trust for deal decisions | 66% / 5% (n=255) | fielded 31 Mar-8 Apr 2026 | https://www.firstam.com/news/2026/fa-dna-dealground-ai-adoption-20260512.html |
| First American/DealGround: don't know which tools to use | 34% | 2026 | https://www.firstam.com/news/2026/fa-dna-dealground-ai-adoption-20260512.html |
| RPR/NAR agents: use AI / top concern accuracy | 82% / 63% (n=225) | 2025 | https://blog.narrpr.com/tips/real-estate-agents-use-ai |
| Cotality: buyer trust in AI home-search tools | 30% (2025) to 16% | 2026 | https://www.cotality.com/nz/insights/analysis/trust-but-verify-ai |
| Dodge/CMiC: contractors believing AI will meaningfully transform business | 87% (n=235) | Dec 2025 | https://www.businesswire.com/news/home/20251205015633/en/ |
| Procore: leaders expecting automation to disrupt within 5 years | 55% (n=1,200+) | 7 Apr 2025 | https://www.procore.com/press/future-state-of-construction-report |
| Autodesk: AECO leaders saying AI will enhance industry | 68% (from 80%) | 2025 report, 2024 fieldwork | https://www.autodesk.com/design-make/research/state-of-design-and-make-2025/industry |
| Grant Thornton: CRE boards approved AI investments | 79% | 2026 | https://grantthornton.com/insights/survey-reports/real-estate/2026/construction-and-real-estate-insights-2026-ai-impact-survey |
| McKinsey gen AI value for real estate (older) | $110B-$180B+ | 2023 | https://www.mckinsey.com/industries/real-estate/our-insights/generative-ai-can-change-real-estate-but-the-industry-must-change-to-reap-the-benefits |
| McKinsey agentic AI value across real estate | $430B-$550B annual | 2025-2026 | https://www.mckinsey.com/industries/real-estate/our-insights/how-agentic-ai-can-reshape-real-estates-operating-model |
| Proptech VC 2025 (CRETI) | ~$16.7B, +67.9% YoY | Jan 2026 | https://commercialobserver.com/2026/01/proptech-funding-2025/ |
| AI share of proptech VC (CRETI) | ~20% (2024) to 30%+ (2025) | Jan 2026 | https://commercialobserver.com/2026/01/proptech-funding-2025/ |
| AI-native proptech funding (Bisnow/PitchBook) | ~$4.5B; share growth 42% vs 24% SaaS | 2025 | https://www.bisnow.com/news/national/proptech/rapid-ai-advances-unsettle-cre-tech-sector-cause-vcs-to-regroup-133660 |
| Proptech funding Q1 2026 | $3B | 2026 | https://therealdeal.com/data/national/2026/proptech-funding-surges-in-q1-to-3b/ |
| Pulley total raised (Series A $23M + Series B $41M) | $64M | 18-19 Nov 2026 | https://www.morningstar.com/news/business-wire/20261118446586/pulley-raises-64m-to-accelerate-every-phase-of-real-estate-development |
| PermitFlow Series B | $54M | 2 Dec 2025 | https://builtin.com/articles/ai-construction-platform-permitflow-secures-54m-series-b-20251203 |
| GovWell Series A | $25M | May 2026 | https://www.axios.com/pro/enterprise-software-deals/2026/05/14/govwell-25m-government-permitting-tech |
| Govstream.ai seed | $3.6M | Dec 2025 | https://geekwire.com/2025/seattle-area-startup-govstream-ai-raises-3-6m-to-improve-city-permitting-processes-using-ai |
| Shovels seed | $5M | Jun 2025 | https://commercialobserver.com/2025/06/shovels-proptech-permits/ |
| Build seed | $8.5M | 30 Jun 2026 | https://siliconangle.com/2026/06/30/build-raises-8-5m-accelerate-industrial-infrastructure-development-project-work/ |
| Aarden round / total | $8M / $12M | 2026 | https://geekwire.com/2026/seattle-startup-aarden-raises-8m-to-help-landowners-navigate-the-ai-and-energy-building-boom |
| Algoma seed | $2.3M | May 2025 | https://proptechconnect.com/algoma-raises-2-3m-seed-round-to-become-the-ai-engine-behind-every-real-estate-deal/ |
| Syte Series A | EUR 9M; 62M+ parcels mapped | 17 Sep 2026 | https://tech.eu/2026/09/17/syte-raises-eur9m-to-automate-early-stage-real-estate-planning/ |
| Cadastral raise | $9.5M | 2025-2026 | https://dealroom.co/news/129332-cadastral-raises-9-5m-for-ai-in-commercial-real-estate/ |
| Smart Bricks pre-seed | $5M | 10 Feb 2026 | https://techcrunch.com/2026/02/10/proptech-startup-smart-bricks-raises-5-million-pre-seed-in-round-led-by-a16z/ |
| TestFit total raised | $22M ($2M seed 2020, $20M Series A Jul 2022) | 2022 (older) | https://www.cbinsights.com/company/testfit/financials |
| Trunk Tools Series B / total | $40M / ~$70M | 24 Jul 2025 | https://siliconangle.com/2025/07/24/trunk-tools-raises-40m-revolutionize-construction-teams-interact-project-data/ |
| Buildots round / total | $45M / $166M | 29 May 2025 | https://techcrunch.com/2025/05/29/buildots-raises-45m-to-help-companies-track-construction-progress/ |
| Bedrock Robotics 2026 funding | $870M across two rounds | 2026 | https://news.crunchbase.com/venture/sector-snapshot-2026-construction-robotics-funding-soars-bedrock/ |
| Tract pre-seed / shutdown | GBP 744,000 (Apr 2024) / shut Apr 2025 | Apr 2025 | https://www.uktech.news/proptech/vanity-and-stupidity-ai-proptech-startup-tract-shuts-for-business-20250404 |
| Esri pretrained models in Living Atlas | over 100 | 2026 | https://www.esri.com/en-us/geospatial-artificial-intelligence/deep-learning-models |
| Esri MCP support status | GA on ArcGIS Location Platform and Enterprise (beta began 29 Jun 2026) | Dec 2026 | https://www.esri.com/about/newsroom/announcements/esri-brings-location-intelligence-to-ai-agents-with-mcp-support |
| ArcGIS user type required for pretrained models | Professional or Professional Plus | 2026 | https://www.esri.com/en-us/geospatial-artificial-intelligence/deep-learning-models |
| AlphaEarth embeddings | 10x10 m, 64-dim, 1.4 trillion+ footprints/year, 24% lower error | 30 Jul 2025 | https://deepmind.google/blog/alphaearth-foundations-helps-map-our-planet-in-unprecedented-detail/ |
| Earth Engine plans | Limited usage-only; Basic $500/mo; Professional $2,000/mo; Premium on request | page date uncertain; verify | https://cloud.google.com/earth-engine/pricing |
| Earth Engine compute | $0.40/EECU-hr first 10,000; $0.28 to 500,000; $0.16 above | page date uncertain; verify | https://cloud.google.com/earth-engine/pricing |
| BigQuery on-demand / storage | $6.25 per TiB (1 TiB free/mo) / $0.02 per GiB (10 GiB free) | 2026 | https://cloud.google.com/bigquery/pricing |
| Prithvi-EO-2.0 variants / license | 300M and 600M (+TL) / apache-2.0 | 2025 | https://huggingface.co/ibm-nasa-geospatial/Prithvi-EO-2.0-600M |
| Clay licenses | code Apache-2.0; HF weights OpenRAIL-M; embeddings ODC-BY | 2025 | https://huggingface.co/made-with-clay/Clay |
| GeoFM usability review | 89 models; 26 Level 0 (no weights), 19 Level 1 | models Oct 2025-Jan 2026 | https://arxiv.org/pdf/2608.03804 |
| Overture totals | 2.5B buildings, 475M addresses, ~90M places, 94M km roads | Nov 2026 release | https://docs.overturemaps.org/release/latest |
| Overture addresses | 455M records, theme alpha | Oct 2025 (alpha still Aug 2026) | https://docs.overturemaps.org/blog/2025/10/22/release-notes/ |
| Overture members | 50 | 2026 | https://www.linuxfoundation.org/press/overture-maps-foundation-reaches-50-members-as-industry-converges-on-open-data-to-ground-ai |
| Microsoft building footprints license | ODbL-1.0 | 2025 | https://planetarycomputer.microsoft.com/api/stac/v1/collections/ms-buildings |
| Felt plans | Free $0 (3 seats, no AI); Team $199/mo yearly ($249 monthly), 250 AI credits; Business $599/mo yearly ($749 monthly), 1,000 credits, MCP; Enterprise from $1,250/mo yearly, 2,500 credits; extra seat $49/mo annual or $59 monthly; 50 AI credits $5/mo | Dec 2026 | https://felt.com/pricing |
| GeoGPT AI Agent QGIS plugin | "1308+ tools," Claude-powered | 2026 | https://plugins.qgis.org/plugins/qgis_ai_agent/ |
| Charlotte data-center moratorium | 150 days from 8 Jun 2026, extended 11 months to no later than 18 Oct 2027 | Oct 2026 | https://charlottenc.gov/City-News/Data-Centers-Moratorium-FAQs |

## Implications for Land Logic

1. Lead with the data layer, not the chatbot. Every 2026 survey names fragmented, ungoverned data as the reason AI underdelivers (Dealpath 90%/43%; PwC/ULI; JLL). The project-management and onboarding system the founder wants is the strategic core: a governed parcel-project-portfolio data model with lineage, into which clients import their existing spreadsheets, CRM exports and GIS layers. The AI sits on top and cites it.
2. Make trust the product spec. Only 5% of CRE professionals trust AI for deal decisions (First American/DealGround) and accuracy is the top concern for 63% of agents (RPR). Every AI output in Land Logic should carry: source citations (parcel record, ordinance section, imagery date), explicit assumptions, a confidence or "insufficient data" state, and a one-click human override that is logged. This is also what large-enterprise security reviews will ask for.
3. Design the natural-language layer as tool orchestration, not free reasoning. GeoBenchX shows frontier LLMs misread geometric relationships and rely on stale knowledge. Architecture: an agent that calls typed, deterministic geospatial functions (buffer, overlay, zoning lookup, yield calc, test-fit engine) and refuses when a task is unsolvable; the LLM narrates and plans, deterministic code computes.
4. Build on ArcGIS through MCP and APIs, not on Esri's assistants. Esri's assistants are mostly beta, gated to Professional/Professional Plus user types and not for disconnected deployments, while MCP for Location Platform and Enterprise is now GA. Land Logic can use ArcGIS for basemaps, geocoding, routing and clients' own hosted layers (important for Segment 2 and 3 customers who already run ArcGIS Enterprise) while keeping the domain model portable. Keep the AI stack LLM-agnostic to meet enterprise procurement preferences (81% of JLL respondents' deployments use enterprise LLMs).
5. Use open geospatial foundations where they fit and budget for them: Overture (buildings, addresses, places, roads) and Microsoft footprints for context layers, with a legal review of ODbL share-alike before blending into proprietary resold data; AlphaEarth embeddings via Earth Engine (Basic $500/mo or Professional $2,000/mo, verify current page) for "find similar sites" and change detection; Clay or Prithvi-EO-2.0 self-hosted if cloud spend or data residency demands it. None supply parcels, zoning, utilities or permit history, so those authoritative feeds (county GIS, NC OneMap, municipal permit portals) remain the hard, differentiating integration work.
6. Expect the permitting wedge to be contested and move upstream. Pulley ($64M), PermitFlow ($54M Series B) and GovWell ($25M) are well capitalized and Pulley is explicitly adding site selection and code-compliance drawing review. Land Logic's tiered "permit research intelligence" should be positioned as research and intelligence for site decisions (what is allowed, how long it took comparable projects, what conditions were imposed) and should be able to hand off to or integrate with expediting services rather than compete head-on on application processing.
7. The first prospect's workflow (packaging land for a grocer, banks, self-storage) is the proof case for "portfolio from scratch." The output surfaces buyers say they value (market research and comps 20%, document review 15.3%, presentation support 13.7%) map directly onto a client-ready site package: site brief, constraints map, test-fit, permit path, comparable transactions, exportable to PowerPoint/PDF/ArcGIS.
8. Price AI like the market does. Felt meters AI by credits per seat tier and charges for MCP on higher tiers; Land Logic's seat-plus-tiered-features model is consistent with this. Consider metering heavy AI jobs (test-fit automation runs, imagery analyses) by credits inside tiers to control inference cost.
9. Plan for enterprise security review from day one. Segment 3 will demand it; JLL's finding that 88% of investors have hired AI leads and 81% engaged advisors means those buyers will arrive with checklists (model provider, data residency, audit logs, self-hosted LLM options). Esri's own architecture guide distinguishes cloud, hybrid, on-prem and disconnected patterns; mirror that in the PaaS option.
10. Learn from the failures: no principal risk or revenue tied to prediction accuracy (Zillow); transparent governance with public bodies (Sidewalk); disciplined spend and in-person customer learning before scaling (Tract). Measure "time to defensible site package" as the north-star metric rather than model accuracy alone.
11. Local market tailwind and complication: Charlotte's data-center moratorium (through at most 18 Oct 2027) and NC zoning rules show how fast the permitting landscape shifts; a permit-intelligence feature that tracks moratoria, by-right districts and pending ordinance changes in Southeast jurisdictions is immediately useful to the first prospect's bank and storage clients.

## Open questions

- Exact current percentage of US contractors using AI tools in the Dodge/CMiC report; Procore's 2025-2026 US-specific AI adoption figures.
- CBRE and Altus 2025-2026 investor-side AI survey data (none found).
- Current Earth Engine commercial price list and whether the Satellite Embedding dataset has separate commercial terms; list price for Google Maps Platform Imagery Insights subscriptions.
- Clay model weight license (Apache-2.0 vs OpenRAIL-M) for commercial use.
- ArcGIS Location Platform MCP pricing and quota; whether MCP for ArcGIS Online is GA yet.
- Independent accuracy evaluations of Felt AI, ArcGIS assistants and QGIS AI agents (none exist in sources found).
- Deepblocks, Giraffe and TestFit 2025-2026 funding and product direction; whether TestFit is being acquired or partnered via Trimble.
- Keyway's primary report figures on investment-committee trust (44%/41%) and Grant Thornton's governance figures.
- Opendoor's 2025-2026 state and any US site-selection AI shutdowns.
- Whether Overture plans a parcels theme; status of addresses theme GA.
- North Carolina and Mecklenburg County AI permitting pilots (none found; only the data-center moratorium surfaced).

## Sources

1. https://www.jll.com/en-ch/insights/global-real-estate-investor-ai-survey
2. https://www.jll.com/en-sa/newsroom/ai-blind-spot-cre-investors-top-priorities-arent-delivering-the-biggest-returns
3. https://www.connectcre.com/national_topper/ai-roi-november-12-2026/
4. https://www.jll.com/en-ch/newsroom/real-estates-ai-reality-check-companies-piloting-only-achieved-all-ai-goals
5. https://www.jll.com/en-ca/insights/global-real-estate-cre-technology-survey.html
6. https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook/2026.html
7. https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook.html
8. https://www.deloitte.com/global/en/insights/industry/financial-services/commercial-real-estate-dashboard.html
9. https://irei.com/news/dealpaths-2026-state-of-ai-in-cre-investing-survey-reveals-near-universal-adoption-yet-limited-impact-to-date/
10. https://www.connectcre.com/stories/institutional-investors-say-data-problem-hinders-ai-use-in-decision-making/
11. https://commercialobserver.com/2026/11/ais-payoff-dealpath-sroka/
12. https://commercialobserver.com/2026/02/ai-execution-commercial-real-estate/
13. https://www.bisnow.com/biswire/new-industry-survey-explores-what-it-takes-for-real-estate-firms-to-move-from-ai-pilots-to-enterprise-deployment-779
14. https://urbanland.uli.org/capital-markets-and-finance/pwc-and-uli-report-reveals-the-2026-real-estate-trends-transforming-where-we-live-work-and-invest
15. https://www.pwc.com/us/en/about-us/newsroom/press-releases/emerging-trends-in-real-estate-2027.html
16. https://grantthornton.com/insights/survey-reports/real-estate/2026/construction-and-real-estate-insights-2026-ai-impact-survey
17. https://www.businesswire.com/news/home/20251205015633/en/
18. https://www.constructiondive.com/news/builders-ai-transform-businesses-survey/807555/
19. https://cmicglobal.com/resources/ebooks/Dodge-Construction-Network-Industry-Research-Report-AI-for-Contractors
20. https://www.procore.com/press/future-state-of-construction-report
21. https://www.procore.com/en-ca/ebooks/sitenews-2026-can-construction-survey
22. https://adsknews.autodesk.com/en/news/2025-state-of-design-and-make/
23. https://www.autodesk.com/design-make/research/state-of-design-and-make-2025/industry
24. https://www.autodesk.com/blogs/construction/state-of-design-make-spotlight-construction/
25. https://www.mckinsey.com/industries/real-estate/our-insights/generative-ai-can-change-real-estate-but-the-industry-must-change-to-reap-the-benefits
26. https://www.mckinsey.com/industries/real-estate/our-insights/how-agentic-ai-can-reshape-real-estates-operating-model
27. https://www.altusgroup.com/insights/the-real-estate-ai-debate-risk-or-revolution/
28. https://www.cbre.com.au/insights/books/new-zealand-office-occupier-survey-2026/ai-adoption-real-estate-impacts
29. https://www.cbre.co.uk/insights/reports/european-office-occupier-sentiment-survey-2026
30. https://commercialobserver.com/2026/01/proptech-funding-2025/
31. https://commercialobserver.com/2025/10/venture-capital-proptech-2026/
32. https://finance.yahoo.com/news/proptech-funding-rose-16-7b-141500074.html
33. https://www.bisnow.com/news/national/proptech/rapid-ai-advances-unsettle-cre-tech-sector-cause-vcs-to-regroup-133660
34. https://news.crunchbase.com/real-estate-property-tech/rebound-ai-fintech-data-eoy-2025/
35. https://commercialobserver.com/2025/12/proptech-funding-2025-figures-trends/
36. https://therealdeal.com/data/national/2026/proptech-funding-surges-in-q1-to-3b/
37. https://www.theaiconsultingnetwork.com/blog/proptech-vc-16-billion-ai-funding-cre-investors-2026
38. https://www.morningstar.com/news/business-wire/20261118446586/pulley-raises-64m-to-accelerate-every-phase-of-real-estate-development
39. https://www.citybiz.co/?p=936101
40. https://builtin.com/articles/ai-construction-platform-permitflow-secures-54m-series-b-20251203
41. https://www.businesswire.com/news/home/20251202551013/en
42. https://www.axios.com/pro/enterprise-software-deals/2026/05/14/govwell-25m-government-permitting-tech
43. https://geekwire.com/2025/seattle-area-startup-govstream-ai-raises-3-6m-to-improve-city-permitting-processes-using-ai
44. https://commercialobserver.com/2025/06/shovels-proptech-permits/
45. https://techcrunch.com/?p=2668036
46. https://siliconangle.com/2026/06/30/build-raises-8-5m-accelerate-industrial-infrastructure-development-project-work/
47. https://aecmag.com/ai/build-raises-8-5m-seed-for-ai-driven-infrastructure-due-diligence-platform/
48. https://geekwire.com/2026/seattle-startup-aarden-raises-8m-to-help-landowners-navigate-the-ai-and-energy-building-boom
49. https://proptechconnect.com/algoma-raises-2-3m-seed-round-to-become-the-ai-engine-behind-every-real-estate-deal/
50. https://pulse2.com/prophetic-seed-funding-raised-for-real-estate-development-opportunity-analysis/amp/
51. https://dealroom.co/news/129332-cadastral-raises-9-5m-for-ai-in-commercial-real-estate/
52. https://tech.eu/2026/09/17/syte-raises-eur9m-to-automate-early-stage-real-estate-planning/
53. https://techcrunch.com/2026/02/10/proptech-startup-smart-bricks-raises-5-million-pre-seed-in-round-led-by-a16z/
54. https://www.housingwire.com/articles/acres-ai-land-search-zoning-intelligence/
55. https://www.cbinsights.com/company/testfit/financials
56. https://www.globest.com/2022/07/28/testfit-gets-20m-in-series-a-funding
57. https://architosh.com/2023/09/prologis-invests-in-testfit-deploys-ai-software
58. https://www.bisnow.com/news/national/proptech/construction-ai-startup-bedrock-raises-270m-from-alphabet-nvidia-133068
59. https://news.crunchbase.com/venture/sector-snapshot-2026-construction-robotics-funding-soars-bedrock/
60. https://siliconangle.com/2025/07/24/trunk-tools-raises-40m-revolutionize-construction-teams-interact-project-data/
61. https://techcrunch.com/2025/05/29/buildots-raises-45m-to-help-companies-track-construction-progress/
62. https://www.bisnow.com/news/national/proptech/the-4-newest-proptech-unicorns-show-ais-increasing-role-in-real-estate-133304
63. https://www.esri.com/about/newsroom/arcwatch/how-geospatial-ai-is-transforming-common-gis-workflows
64. https://www.esri.com/about/newsroom/arcnews/the-next-era-of-ai-and-arcgis
65. https://www.esri.com/about/newsroom/arcnews/ai-assistants-in-arcgis-provide-practical-help-and-give-useful-results
66. https://ngmdb.usgs.gov/Info/dmt/docs/DMT26_Tighe.pdf
67. https://www.esri.com/content/dam/esrisites/en-us/media/powerpoints/2026-ai-assistants-micro-region.pdf
68. https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-february-2026
69. https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-june-2026
70. https://www.esri.com/arcgis-blog/products/arcgis/geoai/whats-new-in-geospatial-ai-november-2026
71. https://www.esri.com/arcgis-blog/products/arcgis-pro/announcements/try-the-arcgis-pro-assistant-3-7-beta-and-get-more-done-in-arcgis-pro
72. https://doc.esri.com/en/arcgis-pro-assistant/latest/index.html
73. https://www.esri.com/en-us/geospatial-artificial-intelligence/deep-learning-models
74. https://www.esri.com/arcgis-blog/products/arcgis-pro/geoai/introducing-geospatial-foundation-models-in-arcgis
75. https://www.esri.com/arcgis-blog/products/arcgis/geoai/whats-new-in-ai-tools-and-models-in-arcgis-q2-2026
76. https://architecture.arcgis.com/en/industry-and-tech-patterns/ai-lens/ai-tools-and-models.html
77. https://architecture.arcgis.com/en/industry-and-tech-patterns/ai-lens/integration-and-interoperability.html
78. https://www.esri.com/about/newsroom/announcements/esri-brings-location-intelligence-to-ai-agents-with-mcp-support
79. https://www.esri.com/arcgis-blog/products/platform/developers/mcp-support-beta-and-arcgis-static-maps-service-in-arcgis-location-platform-release
80. https://www.esri.com/arcgis-blog/products/arcgis-enterprise/geoai/mcp-for-arcgis-enterprise-geo-enabling-external-ai-applications-with-arcgis-enterprise
81. https://www.esri.com/arcgis-blog/products/developers/developers/improving-ai-assisted-workflows-with-the-arcgis-agentic-developer-toolkit
82. https://www.esri.com/about/newsroom/announcements/esri-collaborates-with-microsoft-to-bring-arcgis-users-new-ai-enhancements
83. https://deepmind.google/blog/alphaearth-foundations-helps-map-our-planet-in-unprecedented-detail/
84. https://research.google/blog/putting-earth-ai-to-work-geospatial-agents-for-our-planets-biggest-challenges/
85. https://blog.google/technology/research/new-updates-and-more-access-to-google-earth-ai/
86. https://cloud.google.com/blog/products/data-analytics/google-earth-ai-models-and-datasets-in-bigquery
87. https://mapsplatform.google.com/maps-products/geospatial-analytics/
88. https://cloud.google.com/earth-engine/pricing
89. https://developers.google.com/earth-engine/guides/noncommercial_tiers
90. https://cloud.google.com/bigquery/pricing
91. https://clay-foundation.github.io/model
92. https://huggingface.co/made-with-clay/Clay
93. https://source.coop/clay/clay-model-v0-embeddings/
94. https://arxiv.org/pdf/2608.03804
95. https://geo.malagis.com/how-usable-are-geospatial-foundation-models.html
96. https://arxiv.org/pdf/2605.12678
97. https://huggingface.co/ibm-nasa-geospatial/Prithvi-EO-2.0-600M
98. https://research.ibm.com/blog/prithvi2-geospatial
99. https://arxiv.org/abs/2412.02732
100. https://docs.overturemaps.org/release/latest
101. https://docs.overturemaps.org/blog/2026/08/19/release-notes/
102. https://docs.overturemaps.org/blog/2026/04/15/release-notes/
103. https://docs.overturemaps.org/blog/2025/10/22/release-notes/
104. https://docs.overturemaps.org/blog/2025/09/24/release-notes/
105. https://docs.overturemaps.org/guides/buildings
106. https://www.linuxfoundation.org/press/overture-maps-foundation-reaches-50-members-as-industry-converges-on-open-data-to-ground-ai
107. https://www.linuxfoundation.org/press/overture-maps-foundation-brings-planetary-scale-trusted-geospatial-data-to-new-nvidia-geonemo-agentic-ai-toolkit
108. https://overturemaps.org/case-study/2026/powering-microsoft-maps-with-overture-faster-releases-better-data/
109. https://planetarycomputer.microsoft.com/api/stac/v1/collections/ms-buildings
110. https://github.com/microsoft/globalmlbuildingfootprints
111. https://felt.com/pricing
112. https://felt.com/blog/felt-ai-build-spatial-applications-with-just-a-prompt
113. https://felt.com/ai-information
114. https://plugins.qgis.org/plugins/qgis_ai_agent/
115. https://plugins.qgis.org/plugins/tags/openai/
116. https://plugins.qgis.org/plugins/GeoPrompt_Urban_Scenario_Visualizer/
117. https://arxiv.org/abs/2503.18129
118. https://community.esri.com/discussion/1685489/from-prompt-to-product-how-i-use-ai-tools-to-supercharge-my-gis-workflow
119. https://iris.univpm.it/retrieve/faf85345-a6d9-463f-a954-0ec22917dc5e/Pierdicca_On-Use-LLMs-GIS-Based_2025.pdf
120. https://dev.to/alifar/google-earth-adds-gemini-powered-geospatial-search-and-map-analysis-on-the-web-957
121. https://www.studiomatrx.org/guides/ai-gis-mapping-tools-architects
122. https://www.gsb.stanford.edu/insights/flip-flop-why-zillows-algorithmic-home-buying-venture-imploded
123. https://housingwire.com/articles/5-takeaways-from-zillows-nightmare
124. https://incidentdatabase.ai/reports/8268/
125. https://aisel.aisnet.org/jise/vol35/iss1/7
126. https://techcrunch.com/2020/05/07/sidewalk-labs-shuts-down-toronto-project/
127. https://www.marketplace.org/episode/2024/12/04/why-googles-smart-city-failed/
128. https://techcrunch.com/?p=2248867
129. https://urbanland.uli.org/economy-markets-trends/ul-interview-test-driving-delve-a-tool-for-designing-better-more-sustainable-cities?p=51
130. https://www.uktech.news/proptech/vanity-and-stupidity-ai-proptech-startup-tract-shuts-for-business-20250404
131. https://sifted.eu/articles/ai-proptech-startup-tract-blog
132. https://businesscloud.co.uk/news/tract-co-founder-release-postmortem-after-startup-collapses/
133. https://techcrunch.com/2025/01/18/once-high-flying-proptech-startups-divvy-homes-easyknock-are-the-latest-to-struggle
134. https://www.bisnow.com/news/national/proptech/proptech-startup-veev-on-edge-of-closure-after-failing-to-acquire-funding-121831
135. https://www.firstam.com/news/2026/fa-dna-dealground-ai-adoption-20260512.html
136. https://www.mpamag.com/us/specialty/commercial/cre-brokers-use-ai-daily-but-rarely-trust-it-for-deals/574929
137. https://www.globest.com/amp/2026/05/20/only-2-of-california-cre-pros-have-full-trust-in-ai-to-make-decisions/
138. https://blog.narrpr.com/tips/real-estate-agents-use-ai
139. https://www.nar.realtor/magazine/real-estate-news/technology/youve-tried-ai-but-can-you-trust-it
140. https://www.inman.com/2026/05/18/real-estate-brokerage-ai-adoption/
141. https://www.inman.com/2026/10/19/inman-lofty-ai-survey/
142. https://www.cotality.com/nz/insights/analysis/trust-but-verify-ai
143. https://charlottenc.gov/City-News/Data-Centers-Moratorium-FAQs
144. https://www.axios.com/local/charlotte/2026/06/09/charlotte-data-center-moratorium-150-days
145. https://www.wfae.org/energy-environment/2026-10-27/charlotte-extends-its-data-center-moratorium-for-11-more-months
146. https://www.sog.unc.edu/blogs/coates-canons/data-centers-and-zoning-north-carolina

## Verification (adversarial pass)

Pass date: 27 December 2026. Method: independent WebSearch against primary sources (vendor, government, publisher and repository pages), plus direct retrieval of license files from GitHub. Each claim below was selected because it bears on a Land Logic decision (pricing, licensing, competitor status, platform capability, or a statistic likely to be quoted to the team). Default verdict when no independent support was found is "unverified".

| # | Claim in notes | Verdict | Correction / nuance | Source checked |
|---|---|---|---|---|
| 1 | JLL 2026 investor AI survey: 800+ investors, 12 countries; 83% have at least one AI activity "scaled or fully embedded"; 15% have custom agentic workflows everywhere they deploy AI | needs_nuance | Sample and 15% figure confirmed, but JLL's body text and Nov 2026 press release define the 83% as "at least one activity area past the pilot stage"; only 40% have every activity scaling or fully embedded. Quote 83% as "past pilot in at least one area". | https://www.jll.com/en-us/insights/global-real-estate-investor-ai-survey |
| 2 | Deloitte 2027 CRE Outlook: 950 executives, fielded Jun-Jul 2026; 92% piloting/researching, 8% integrated; >90% plan to raise data/tech spend (from 76%) | confirmed | Matches Deloitte's page; note the sample is CRE owner/investor organizations in 13 countries, so the 8% is that respondent pool, not the whole market. | https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook.html |
| 3 | First American / DealGround Pulse Check: n=255, fielded 31 Mar-8 Apr 2026; 66% use AI weekly or daily; 5% trust it for deal decisions; 34% don't know which tools to use | confirmed | All figures match the 12 May 2026 press release and report page; the 34% and 32% figures apply to the sub-group of less-extensive users, not all respondents. | https://www.firstam.com/news/2026/fa-dna-dealground-ai-adoption-20260512.html |
| 4 | Dealpath 2026 survey: Censuswide, n=103, US and Canada, 2Q 2026; 83% rate data AI-ready yet 90% say data limits AI; 43% cite fragmented data | confirmed | Matches Dealpath's own report page and the Business Wire release (8 Jul 2026); adoption is reported as 100% on Dealpath's page and 97% in Commercial Observer. Vendor-commissioned survey; keep the "positioning" caveat. | https://www.dealpath.com/?p=41974 |
| 5 | CRETI: 2025 proptech VC about $16.7B, +67.9% YoY; AI share from ~20% to 30%+ | needs_nuance | Total and growth rate confirmed via Bisnow and Commercial Observer citing CRETI; the AI share is not a single number (CRETI/CO say "at least 30%", CO elsewhere says 30-50%, Bisnow/PitchBook put AI-native at ~$4.5B, about 27%). Cite as "roughly 30%, estimates to 50%". | https://www.bisnow.com/news/national/proptech/the-4-newest-proptech-unicorns-show-ais-increasing-role-in-real-estate-133304 |
| 6 | Pulley: $64M total ($41M Series B led by Jump Capital with Catalyst; $23M Series A led by CRV and Susa), Nov 2026; ARR up 5x; $21B+ projects; clients Amazon, Meta, Starbucks, Equinix, JLL | confirmed | Round structure, date (18-20 Nov 2026), ARR multiple and client names appear in the Business Wire release carried by Morningstar and in Pulley's own JLL case studies; the $21B, "70% faster" and client list remain company-reported marketing claims. | https://www.morningstar.com/news/business-wire/20261118446586/pulley-raises-64m-to-accelerate-every-phase-of-real-estate-development |
| 7 | PermitFlow: $54M Series B, 2 Dec 2025; earlier $31M Series A led by Kleiner Perkins | confirmed | Business Wire release dated 2 Dec 2025 confirms $54M; the Series B was led by Accel (Kleiner Perkins participated), and total raised is ~$90-91M. Add the lead investor. | https://www.businesswire.com/news/home/20251202551013/en |
| 8 | Esri MCP support GA on ArcGIS Location Platform and ArcGIS Enterprise (beta began 29 Jun 2026; GA announced Dec 2026) | confirmed | Esri newsroom release dated 17 Dec 2026 confirms GA for both; GA shipped with the November 2026 Location Platform release; no additional MCP fee, standard service consumption charges apply (this answers the "MCP pricing not retrieved" gap). MCP for ArcGIS Online is not yet GA. | https://www.esri.com/about/newsroom/announcements/esri-brings-location-intelligence-to-ai-agents-with-mcp-support |
| 9 | Esri pretrained models require an ArcGIS Online/Enterprise license and a Professional or Professional Plus user type | needs_nuance | Esri's marketing page says Professional/Professional Plus, but the ArcGIS Pro deep-learning documentation says Living Atlas pretrained models are available to Viewer user type or above, and the newer "Introduction to ArcGIS AI models" page says anyone with an ArcGIS account. The higher tier appears to apply to running the models in ArcGIS Pro (Image Analyst), not to accessing them. Do not treat the Professional gating as a hard platform constraint without checking the specific tool. | https://doc.arcgis.com/en/pretrained-models/latest/get-started/intro.htm |
| 10 | AlphaEarth: 10 m, 64-dim annual embeddings, 1.4 trillion+ footprints/year, 24% lower error; released as Satellite Embedding dataset in Earth Engine | confirmed | Earth Engine catalog confirms 10 m, 64-dim, years 2017-2024 (2025 added later); DeepMind blog says 24% (paper arXiv 2507.22291 says ~23.9%, averaged across evaluations vs the next-best method). Additional fact the notes miss: the dataset is licensed CC-BY 4.0 with required attribution, which is favourable for commercial use. | https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_SATELLITE_EMBEDDING_V1_ANNUAL |
| 11 | Earth Engine pricing: Limited usage-only; Basic $500/mo; Professional $2,000/mo; Premium on request; $0.40/EECU-hr first 10,000, $0.28 to 500,000, $0.16 above | confirmed | Google Cloud pricing and product pages agree on Basic $500 and Professional $2,000; the tiered EECU rates match. Secondary sources disagree on the included online EECU-hour credits (10 vs 33 for Basic), so re-read the live page before budgeting. Earth Engine is in Google's "Earth AI" line, so commercial use of the embeddings requires a paid plan. | https://cloud.google.com/earth-engine/pricing |
| 12 | Clay: code Apache-2.0; Hugging Face weights OpenRAIL-M (ambiguity flagged) | needs_nuance | Ambiguity confirmed and sharpened: the Clay GitHub README states "Clay Model is licensed under the Apache ... This applies to the source code as well as the trained model weights", while the Hugging Face model card and the Clay specification page say weights are OpenRAIL-M (use restrictions in section 5). Treat as unresolved; obtain written clarification from the Clay Foundation before commercial deployment. | https://raw.githubusercontent.com/Clay-foundation/model/main/README.md and https://huggingface.co/made-with-clay/Clay |
| 13 | Microsoft Global ML Building Footprints are licensed ODbL-1.0 | refuted | The upstream LICENSE file in microsoft/GlobalMLBuildingFootprints now reads "licensed by Microsoft under CDLA Permissive 2.0" (changed Mar 2026); the README repeats CDLA Permissive 2.0. The Planetary Computer STAC entry still says ODbL-1.0 but is a stale 2023 processing. ODbL still applies when the Microsoft footprints are consumed through the Overture buildings theme (which also contains OSM). This weakens the ODbL share-alike concern for direct Microsoft downloads and strengthens the case for sourcing footprints directly from Microsoft rather than via Overture when blending into proprietary data. | https://github.com/microsoft/GlobalMLBuildingFootprints/blob/main/LICENSE |
| 14 | Overture Nov 2026 release: 2.5B buildings, 475M addresses, ~90M places, 94M km roads; addresses theme alpha | confirmed | Confirmed, but superseded: the 2026-12-16.0 release now lists 2,545,042,161 buildings, 99,022,406 places (+9.66% after a Foursquare quality-scorecard change) and 94.1M km roads; the 475M address figure comes from the November announcement (the December notes give no address count). Addresses remain alpha. | https://docs.overturemaps.org/blog/2026/12/16/release-notes/ |
| 15 | Felt pricing: Team $199/mo yearly ($249 monthly), 250 AI credits; Business $599/mo ($749), 1,000 credits, MCP; Enterprise from $1,250/mo, 2,500 credits; 50 AI credits $5/mo | confirmed | Matches Felt's pricing page and help centre; MCP is on Business and Enterprise only, Enterprise is billed yearly only, and AI requests stop (no overage charges) when credits run out. | https://felt.com/pricing |
| 16 | Charlotte: 150-day data-center moratorium from 8 Jun 2026, extended 11 months to no later than 18 Oct 2027 | confirmed | City FAQ confirms 8 Jun 2026 start (original end 5 Nov 2026) and the 26 Oct 2026 unanimous council vote extending to no later than 18 Oct 2027; already-approved projects may proceed. | https://charlottenc.gov/City-News/Data-Centers-Moratorium-FAQs |
| 17 | Keyway / The Appraisal: 44% of investment committees do not trust AI analysis; 41% cite unreliable outputs/hallucinations | unverified | No primary or secondary source surfaced containing the 44% or 41% figures; Keyway's own coverage says ">150 US professionals surveyed", "nearly half piloting, <10% at scale" and that committees want ROI proof. Keep flagged as unverified until the Keyway PDF is read. | https://www.bisnow.com/biswire/new-industry-survey-explores-what-it-takes-for-real-estate-firms-to-move-from-ai-pilots-to-enterprise-deployment-779 |
| 18 | Tract (London): shut Apr 2025 after GBP 744,000 pre-seed (Apr 2024); postmortem themes | confirmed | Sifted (3 Apr 2025), UKTN and BusinessCloud confirm the amount, timing, backers (Ada Ventures, Concept Ventures) and postmortem content. | https://businesscloud.co.uk/news/tract-co-founder-release-postmortem-after-startup-collapses/ |
| 19 | GeoBenchX v2: o4-mini and Claude 3.5 Sonnet best; GPT-4.1, GPT-4o, Gemini 2.5 Pro Preview close behind; 23 tools; common errors about geometric relationships and outdated knowledge | confirmed | arXiv 2503.18129v2 (Oct 2025; GeoGenAgent '25) matches; note v1 (Mar 2025) ranked Sonnet 3.5 and GPT-4o top and did not test o4-mini. All models tested are now superseded, so use the failure modes, not the rankings. | https://arxiv.org/abs/2503.18129 |
| 20 | RPR/NAR: 225 agents; 82% use AI; accuracy top concern at 63% | confirmed | Matches RPR's blog; do not conflate with NAR's June 2026 Technology Report, where a different 63% refers to the learning curve. | https://blog.narrpr.com/tips/real-estate-agents-use-ai |

### Claims to treat with caution

- **Vendor marketing presented as fact.** Pulley's "approvals up to 70% faster", "$21B+ managed projects" and "11,750 weeks saved"; PermitFlow's ~$500M valuation (single source, Foundamental); Dealpath's recommendations and its 100% vs 97% adoption figure (vendor-commissioned survey); Felt's AI capabilities (no independent accuracy data); Esri's "100+ pretrained models" and assistant claims (Esri pages). Report them as company statements.
- **JLL 83%.** Use "past the pilot stage in at least one area", not "scaled or fully embedded"; only 40% have every activity scaling or embedded.
- **CRETI AI share.** Not a single number; present as a range (about 30%, estimates to 50%; PitchBook-based AI-native dollar count implies ~27%).
- **Microsoft footprints license.** The notes' ODbL statement is out of date for direct downloads (now CDLA Permissive 2.0); ODbL applies only via Overture's buildings theme. Update the Q4 licensing paragraph and Implication 5 accordingly.
- **Clay weights license.** Official sources contradict each other (Apache per GitHub README vs OpenRAIL-M per Hugging Face card and spec page). Unresolved.
- **Esri user-type gating.** The "Professional or Professional Plus required" statement comes from a marketing page and conflicts with two Esri documentation pages; it likely applies to running models in ArcGIS Pro rather than to access. Implication 4 overstates the gating.
- **Earth Engine included credits.** Plan fees are confirmed, but included EECU-hour credits differ across sources; confirm on the live page. The notes' "page age uncertain" caveat can be softened: plan fees were re-confirmed on the current pricing and product pages.
- **Overture totals.** Already superseded by the 2026-12-16.0 release (places jumped to 99M); cite the release number with any figure.
- **Keyway 44%/41%.** Unverified; only secondary commentary. Do not quote as survey statistics.
- **Claims carrying no URL in the notes.** "Prophetic: seed led by Entrada Ventures (Apr 2025)" relies on a pulse2 AMP page with no amount; "Cadastral $9.5M" relies on a Dealroom news stub with no date; "GreenLite $28.5M Series A" has a TechCrunch URL without a date and is already marked unverified; "Bisnow: four newest proptech unicorns" is cited for a general statement only; Sidewalk Labs "Delve joined Google" rests on a TechCrunch ?p= stub; the Zillow "federal court" characterization is from a secondary source and marked verify. None of these were checked in this pass; treat as unverified.
- **Figures from secondary summaries.** The GeoFM usability counts (26 Level 0, 19 Level 1) come from a blog summary; the "more than $11.2B from $100M+ deals" figure is from a consultancy blog; Dodge/CMiC "currently using" percentage was never retrieved. Keep the notes' own flags.
- **Not re-checked in this pass (accept with the notes' original caveats):** JLL 2025 Tech Survey figures, Deloitte 2026 outlook figures, Procore, Autodesk, McKinsey value estimates, Altus 2023, CBRE occupier surveys, Grant Thornton 79%, Cotality 30%-to-16%, GlobeSt California 2%, Inman items, Bedrock/Trunk Tools/Buildots rounds, GovWell/Govstream/Shovels/Build/Aarden/Algoma/Syte/Smart Bricks rounds, TestFit history, Zillow and Sidewalk narratives, Prithvi-EO-2.0 license, Google Earth AI/Imagery Insights terms, BigQuery prices, QGIS plugin claims, Esri assistant roadmap details.
