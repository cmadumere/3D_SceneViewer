# 08 — Pricing and packaging benchmarks: seat tiers, add-on modules and AI usage credits (proptech, AEC, B2B SaaS)

Research date: 2026-12-27 (all web lookups made on this date via search-engine page extracts; WebFetch was unavailable). Unless a source carries its own date, "as-of" below means the date the page was retrieved, and the page's publication date is unverified. Items marked **[unverified]** come from third-party aggregators or secondary coverage that could not be checked against the primary page.

## Summary

Land Logic's closest peers split into two pricing camps. Self-serve feasibility and land-data tools (TestFit Parking Solver $195/mo per user, Deepblocks $99.99–$499.99/mo by city count, Giraffe $45/mo individual, Zoneomics $92–$279/mo, Crexi Intelligence Select $269–$299/mo, Land id $7–$80/mo, Autodesk Forma Site Design $85/mo or $700/yr) anchor a sub-$300/month entry point that a two- or three-person brokerage can expense without procurement. Enterprise peers abandon seats for other value metrics or quote-only org licenses: TestFit Site Solver is $15,000/yr per org with unlimited users, Procore prices on annual construction volume with unlimited users (third-party estimates $10K–$80K+/yr), Dealpath requires a five-user minimum and quotes, CoStar public contracts run about $478–$691 per user per month, and Placer.ai public contracts run roughly $12K–$125K/yr. Horizontal SaaS (monday.com $9/$12/$19 per seat, Smartsheet $9/$19 per member, Salesforce Sales Cloud $195/$395/$550 per user) shows the good-better-best ladder that older real estate buyers already understand. On AI, 2025–2026 studies (Growth Unhinged, High Alpha, Metronome, Orb, Bessemer) converge on hybrid pricing (a seat or platform fee plus usage/credits) as the dominant and best-retaining model, with credits the fastest-growing mechanism (PricingSaaS counted companies offering credits rising from 35 to 79 during 2025; monday.com now mandates a minimum AI credit bucket at $0.01/credit; Notion includes 1,500 Standard plus 500 Select credits per member on Business; Salesforce sells Flex Credits at $500 per 100,000 with one agent action at 20 credits). Outcome-based pricing (Intercom Fin $0.99 per resolution) is real but confined to unambiguous, measurable outcomes and still rare (High Alpha: 5% of AI-monetizing companies). Dedicated/single-tenant deployments carry a widely reported but poorly sourced premium of roughly 40% to 2–5x, usually with a seat or ARR floor, and SOC 2 requests tend to appear around $20K–$50K ACV. For Land Logic the evidence supports: a platform-fee-plus-seats structure with three tiers, two or three true modules (Permit Intelligence, Test-fit Automation, Data Rooms/Exports) that each pass the "would buy it alone" test, metered pass-through for parcels/demographics/AI (Regrid 10–15 cents per record; Esri GeoEnrichment 10 credits per 1,000 attributes), free viewer/guest seats to defuse per-seat resistance in brokerages, and a quoted Enterprise/Dedicated tier with a clear ARR floor.

## Findings

### Q1. Published or reported prices of comparable products

**Takeaway.** Self-serve feasibility and land-data tools cluster at $45–$300 per user per month; enterprise CRE tools are quote-only with org licenses, user minimums or volume-based pricing; public-sector contracts give the only hard numbers for CoStar and Placer.ai.

AEC / feasibility / test-fit

- TestFit's own pricing page lists **Parking Solver at $195/month per user, billed monthly** (month-to-month, includes Urban Planner features), **Site Solver from $15,000/year per org, billed annually, unlimited users**, and **Site Solver Portfolio from $20,000/year per org**. Add-ons listed: **Site Intelligence +$150/mo, Pro Forma +$170/mo, MCP Connection +$100/mo**. A regional page says Parking Solver is billed annually, so billing terms vary by region. — https://www.testfit.io/pricing ; https://www.testfit.io/parking-solver-self-serve (retrieved 2026-12-27)
- Third-party trackers give conflicting TestFit figures: PricingSaaS "from $175/mo" billed annually; Capterra "$1500 per user, per year"; one review "Site Solver $8,000 per year". Treat as stale. **[unverified]** — https://pricingsaas.com/companies/testfit ; https://www.capterra.com/p/232707/TestFit/
- Deepblocks (official site) sells two products, **AIM (site selection) and DEV (feasibility)**, each with three monthly tiers at **$99.99, $299.99 and $499.99 per month**, differentiated by city count; the homepage lists Site Selection as Explore 1 city / Growth 4 cities / Scale 12 cities and Feasibility Studies as Focus 1 / Growth 4 / Portfolio 12 at the same prices; product pages show roughly 2 / 14 / 25 cities. Usage beyond the included allowance is billed on demand at a standard rate; "every data point comes from a Deepblocks or third-party service" and "subscriptions include a subsidized allowance". Enterprise and API are custom. — https://deepblocks.com/pricing ; https://deepblocks.com/dev ; https://deepblocks.com/aim (retrieved 2026-12-27)
- A third-party review lists older Deepblocks AIM deal-flow tiers from **$499/month for 2 deals per month up to $7,999/month for 32 deals per month**, and directory listings citing "$2,000 per month" appear stale. **[unverified]** — https://cresoftware.tech/products/deepblocks/ ; https://bestcre.com/deepblocks-review-cre-ai
- Giraffe (official): **Core US$45 per month**, no contracts, unlimited projects, 3D modeling, calculation engine, view-only sharing. Team pricing conflicts across Giraffe's own pages: **US$1,500 per user per year** on one page vs **$2,250 per user per year for businesses with 5 or fewer staff** on another. Enterprise is custom (custom apps, bespoke datasets, dedicated account manager, SSO, audit logs, SLA). Industrial site module **$4,990 per seat including a one-year subscription**; prototype sprints **from $10k**; Chat AI and HelloData are paid add-ons. — https://www.giraffe.build/pricing/ ; https://www.giraffe.build/self-serve/ ; https://www.giraffe.build/use-cases/industrial/ ; https://help.giraffe.build/en/articles/13906844-giraffe-chat-ai-private-beta (retrieved 2026-12-27)
- Archistar (official, Australia, prices in AUD): Property Platform **free to start**; paid plans **from A$95 a month (one state) to A$595 a month (national)**. A review dated 29 August 2026 lists Basic A$95, Professional A$345, National A$595 monthly, with annual billing discounts (Basic A$79.17/month annually). Enterprise/government gets volume pricing, SSO, custom council rules. An older demo page listed $495/$895/$2,495 per month on 12-month contracts (outdated). — https://www.archistar.ai/pricing/ ; https://www.anygen.io/showcase/archistar-review/index.html ; https://www.archistar.ai/10-minute-demo/
- Autodesk Forma Site Design: **$85 monthly, $700 annually, or $2,100 for three years**; annual and three-year terms "save 33% over the monthly price"; also in the AEC Collection (**$460 monthly, $3,675 annually, $11,030 three years**). Several Autodesk pages headline "starting at $59/month", which conflicts with $85. Forma Data Management from $45/month, Forma Build from $117/month, Forma Design Collaboration from $78/month. — https://www.autodesk.com/products/forma-site-design/overview ; https://autodesk.com/products/forma/overview?tab=subscription&term=1-YEAR ; https://www.autodesk.com/products/forma-data-management/overview (retrieved 2026-12-27)

CRE data, location intelligence and deal management

- Placer.ai does not publish prices; paid plans are custom quotes with a free limited version. Public contracts: a small city licence **$18,522 a year**, larger licences **$99,750 to $125,686 a year**; another analysis of nine public order forms: **$12,000 to $34,000 a year in year one**; local-government analysis **$8,000–$27,000 annually**. — https://marketintelligencetools.com/reports/placer-ai-pricing/ ; https://besttime.app/placer-ai-pricing ; https://blogs.civiciq.com/2026/01/11/placer-ai-government-contracts-how-cities-and-counties-use-location-analytics-in-2026/ (2026)
- A piece aimed at small brokerages weighs the case for and against Placer.ai at those price points. — https://sfailabs.com/guides/case-against-placer-ai-small-brokerage **[unverified content]**
- Northspyre is quote-only; third-party estimates **$11,000–$15,000 per project per year** and **$5,000–$25,000+ annually**; an older comparison cited Lite/Standard at $5,000 and Premium at $10,000 (about 795 days old). **[unverified]** — https://www.ingenious.build/blog-posts/northspyre-alternatives ; https://www.itqlick.com/northspyre/pricing ; https://withbanner.com/home/blog/northspyre-vs-rabbet
- Dealpath (official): "plans typically include a minimum of five users"; "built to support collaborative deal teams of five or more"; "no minimum deal volume required"; Professional and Enterprise tiers are unpriced; additional Authorized Users are added "in accordance with the process and prices described in the relevant Order Form"; Dealpath MCP is included at no additional cost on Enterprise. An older Dealpath playbook says annual and multi-year terms are common and fees "should not increase more than 5% annually". — https://www.dealpath.com/plans/ ; https://www.dealpath.com/faq/ ; https://www.dealpath.com/ai/mcp-plp/ ; https://www.dealpath.com/wp-content/uploads/2021/01/Dealpaths-Step-By-Step-Guide-for-Setting-Your-Real-Estate-Firm-Up-for-Software-Success.pdf (2021)
- Third-party Dealpath estimates: **$15K to $50K per year**. **[unverified]** — https://motioncre.com/vs/dealpath ; https://bestaitoolsforcre.com/dealpath-profile/
- Procore (official): pricing is "volume-based and tailored to your annual construction volume"; "an upfront annual fee by product, based on Annual Turnover"; **unlimited user access without per-seat licensing fees**, owners and outside collaborators included at no additional seat cost; multi-year "pools" and renewal rate protection described. — https://www.procore.com/pricing ; https://www.procore.com/en-ae/pricing ; https://www.procore.com/blog/deal-structures ; https://www.procore.com/owners (retrieved 2026-12-27)
- Third-party Procore estimates (2026): **$15,000–30,000/year for small GCs ($10–50M ACV), $30,000–80,000/year for mid-size ($50–200M ACV)**; rule of thumb **0.1% to 0.2% of ACV**; renewal increases **10% to 15%** reported. **[unverified]** — https://www.scanmanifold.com/blog-posts/procore-pricing-2026-contractors ; https://getpinehold.com/guides/procore-pricing ; https://planyard.com/blog/cost-of-procore-construction-software-explained
- CoStar does not publish list prices. Public contracts checked December 2026: **about $478 per user per month (San Diego, 17 users)** to **about $691 per user per month (NYC Department of City Planning, 5 licenses)**; Chicago's contract rose from **$6,532 to $7,185.20 per month between July 2024 and July 2025** (about 10%); CoStar COMPS standalone reportedly **around $485 per month per user**; overall **$5,000 to $50,000 or more per year**. **[unverified beyond the public contracts]** — https://www.landbase.com/blog/costar-pricing ; https://www.thepricer.org/how-much-does-costar-membership-cost/ ; https://bestcre.com/costar-review-cre-ai/
- Crexi Intelligence (official): marketplace free; **Select $299/mo billed monthly or $269/mo billed yearly (12-month commitment)**, self-serve; Standard and Enterprise are "let's talk". Older third-party pages show $249/user/month or $2,388/year. — https://www.crexi.com/intelligence/product-overview (retrieved 2026-12-27); https://www.sharplaunch.com/sites/crexi
- LightBox LandVision (now LightBox Vision) is quote-only; third parties list **$99 per user per month** (one listing), **$150 to $400 per month** (another), and Software Advice/Capterra list **$8,400.00/yr billed annually**. **[unverified]** — https://www.softwareadvice.com/cafm/landvision-profile/ ; https://www.capterra.com/p/128401/LandVision/ ; https://www.spotsaas.com/blog/landvision-reviews

Land and parcel data

- Regrid export pricing: **spreadsheet records 10 cents per parcel, shapefile/KML 15 cents per parcel; Pro and Team users get 5,000 spreadsheet rows free per month**. — https://regrid.com/blog/regrid-launches-pay-to-download ; https://support.regrid.com/docs/exporting-data
- Regrid 2023 bulk licence price change: **Standard schema $50,000 nationwide, $8,000 per state, $300 per county; Premium schema $80,000 nationwide, $12,000 per state, $500 per county** (2023; likely changed). — https://regrid.com/blog/2023-parcel-data-price-change (2023)
- Regrid says pricing is posted per delivery method: bulk at regrid.com/parcels, API plans at regrid.com/api/plans, Property App at regrid.com/saas; free Standard snapshots for qualifying non-commercial research. — https://support.regrid.com/docs/general-faqs ; https://regrid.com/purpose
- Land id (official): **Parcel & Owner Info $7/m per user billed annually or $15/m monthly; Premium $12/m annually or $20/m monthly (up to three maps); Pro (three maps) $33.33/m annually or $49.99 monthly; Pro (unlimited maps) $66.67/m annually or $79.99 monthly**; 7-day free trial. — https://id.land/pricing ; https://web.id.land/pricing (retrieved 2026-12-27)
- Zoneomics (official): **Essentials $92/month (single user, 25 zoning searches, one verified report, limited AI assistant); Advanced $279/month (150 searches, five verified reports, 100 AI messages/month); Enterprise custom**. An older page lists Starter $99/month (1 seat, 100 searches), Standard $199 (3 seats, 600), Professional $399 (5 seats, 1,000). One-time reports: **Zoning Brief $79, Summary $390, Full $990, Certified Zoning Letter $149**. Due diligence: **pay-as-you-go $870 per report; Insight Plan $594/month billed annually (12 full reports/year)**. API: **Starter $134/month (10,000 tiling calls, 100 point calls), Builder $284/month, Growth $549/month**. — https://www.zoneomics.com/pricing/subscription ; https://zoneomics.com/pricing ; https://www.zoneomics.com/pricing/reports ; https://www.zoneomics.com/pricing/zoning-due-diligence ; https://www.zoneomics.com/pricing/api (retrieved 2026-12-27)

Esri

- ArcGIS Online user types: Creator includes ArcGIS Pro Basic, Professional includes Pro Standard, Professional Plus includes Pro Advanced plus extensions; each includes **500 ArcGIS Online credits**. Prices conflict across Esri pages: Creator **$550/yr** on an older Esri buy page (about 1,459 days old), **$500/yr** on a store page, **$700.00** on an AWS Marketplace listing and in 2026 third-party articles; Professional **$2,750/yr** and Professional Plus **$4,200/yr** on store/extension pages. — https://www.esri.com/en-us/arcgis/products/user-types/buy ; https://www.esri.com/en-ro/store/arcgis-online/user-types ; https://www.esri.com/en-us/arcgis/products/arcgis-pro-extensions/buy ; https://aws.amazon.com/marketplace/pp/prodview-ltlkgav4aquto ; https://terra-lab.ai/blog/arcgis-pro-pricing
- ArcGIS Business Analyst Web App on Microsoft Marketplace: **Standard $700 per user per year; Advanced Bundle $5,200 per user per year** (1-year subscriptions). Esri Store lists Business Analyst "starting price of $4,200 per year". North Carolina's state Esri MPA price list is published by NC DIT (useful local reference). — https://marketplace.microsoft.com/en-us/product/esri.arcgis-business-analyst-web?tab=PlansAndPrice ; https://www.esri.com/en-us/store/overview ; https://it.nc.gov/documents/it-contracts/esri-mpa-pricing/open
- Esri GeoEnrichment cost: **10 ArcGIS Online credits per 1,000 attributes (variables x features), or $1 per 1,000 attributes on ArcGIS Location Platform**; preformatted demographic reports **10 credits per report**; infographics **10 credits per 1,000 views**; local Business Analyst data in Pro/Enterprise incurs no credit charge. — https://developers.arcgis.com/documentation/spatial-analysis-services/tutorials/tools/enrich-data/ ; https://help.arcgis.com/en/businessanalyst/apis/transitioning/index.html ; https://doc.arcgis.com/en/insights/latest/administer/credits.htm
- ArcGIS Location Platform (developer, usage-based): **basemap tiles 2 million free then $0.15 per 1,000; basemap sessions 1,000 free then $4.00 per 1,000; geocoding (not stored) 20K free then $0.5 per 1,000; stored/batch geocoding $4 per 1,000; static maps 1K free then $0.9 per 1,000; Places details 100 free then $0.13 per 1,000**. — https://location.arcgis.com/pricing/ ; https://developers.arcgis.com/pricing/ (retrieved 2026-12-27)

Horizontal SaaS references

- Smartsheet: **Pro $9 per member per month billed yearly ($12 monthly) for 1 to 10 members; Business $19 per member billed yearly ($24 monthly), 3-member minimum; Enterprise custom**; Members are paid seats, Viewers and Guests are free. 2025 move to the user subscription model produced large true-up invoices for some customers. — https://www.smartsheet.com/pricing ; https://www.smartsheet.com/content/smartsheet-faqs ; https://www.smartsheet.com/content-center/product-insights/product-updates/smartsheet-user-subscription ; https://community.smartsheet.com/en/discussion/133614/2025-pricing-for-guests-who-are-editors ; https://techpresso.co/blog/smartsheet-pricing (Oct–Nov 2026 captures)
- monday.com: **Free $0 up to two seats; Basic $9, Standard $12, Pro $19 per seat per month billed annually; Enterprise custom**; paid plans start at **three seats** and are sold in buckets (3, 5, 10, 15...); annual billing is an **18% discount**; for customers joining on or after **May 6, 2026**, paid plans carry a **minimum monthly AI credit bucket** priced at **$0.01 per credit (1,000 credits = $10)**. — https://monday.com/blog/updates/how-much-does-monday-com-cost/ ; https://monday.com/blog/product/monday-com-pricing-which-plan-is-right-for-you/
- Salesforce Sales Cloud: **Core $195, Advanced $395, Max $550 per user per month billed annually; Agentforce for Sales add-on from $150 per user per month**; list prices rose an average of 6% on August 1, 2025 for Enterprise and Unlimited Editions. — https://www.salesforce.com/sales/pricing/ ; https://www.salesforce.com/news/stories/pricing-update-2025/ (2025)

### Q2. What 2025–2026 SaaS pricing studies say about hybrid, credits and outcome pricing

**Takeaway.** Every 2025–2026 study found points the same way: seat-only pricing is shrinking, hybrid (fixed fee plus usage) is the growth model and retains best, credits are the fastest-growing mechanism, and outcome pricing is small but fastest-growing where outcomes are measurable.

- Growth Unhinged (Kyle Poyar) 2025 State of B2B Monetization (about 240 companies): hybrid pricing rose **from 27% to 41%** in twelve months; flat-rate fell **from 29% to 22%**; pure seat-based fell **from 21% to 15%**; the report calls credits "the defining pricing trend of 2025". — https://www.growthunhinged.com/p/2025-state-of-b2b-monetization ; PDF: https://cdn.prod.website-files.com/66f3d5c51c51d8e744b8d529/682e259fa19323cc4ecda6be_60d3fca97de926e1eff89042d5a068a2_2025%20State%20of%20Monetization%20Report_Tremont_2025.pdf (June 2025); secondary: https://pilot.com/blog/ai-pricing-economics-2026
- Growth Unhinged 2026 survey (230 companies, sponsored by Metronome): **37% use hybrid pricing**, up from 25% a year earlier; **29% use AI credits and 33% plan to introduce them within 6–12 months**. **[secondary coverage]** — https://www.growthunhinged.com/p/2025-state-of-saas-pricing-changes ; https://www.productgrowth.blog/p/ai-pricing-credits-vs-seats-vs-outcomes
- PricingSaaS tracker: companies in its 500 index offering credits rose **from 35 to 79 during 2025** (credit-based adoption **up 126% year-over-year**). — https://www.withorb.com/blog/saas-pricing-statistics ; https://newsletter.pricingsaas.com/p/how-10-saas-companies-are-reinventing
- High Alpha 2025 SaaS Benchmarks (800+ companies): median NRR **hybrid 105%, subscription 102%, outcome-based 100%, consumption 99%**; median YoY growth **outcome-based 65%, consumption 43%, hybrid 40%, subscription 34%**; among companies charging for AI, **53% subscription, 31% hybrid, 11% usage-based, 5% outcome-based**; **41%** of surveyed companies formally monetize AI. Exact numbers come from secondary write-ups; the primary PDF confirms the headline ordering. — https://highalpha.com/saas-benchmarks ; https://2994607.fs1.hubspotusercontent-na1.net/hubfs/2994607/2025%20SaaS%20Benchmarks%20Report.pdf ; https://www.highalpha.com/blog/how-saas-companies-are-monetizing-ai-and-5-predictions-for-2026 ; https://www.saasletter.com/p/2025-saas-benchmarks-keybank-sapphire-high-alpha
- Metronome and Greyhound Capital, State of Usage-Based Pricing 2025 (100 SaaS companies, January 2025): **85%** had adopted usage-based pricing in some form; **78%** of adopters did so within the last five years; **77%** of the largest software companies have some form of UBP (press release). — https://metronome.com/state-of-usage-based-pricing-2025 ; https://www.businesswire.com/news/home/20250603500802/en/Metronome-Hires-Two-Key-Executives-Amid-Rapid-Growth-of-Usage-Based-Pricing-and-Strong-Market-Momentum (June 2025)
- Orb study of 80 AI-agent companies (2026): **91.3%** use usage-based pricing (vs 83.3% in its 2025 study); **95%** use hybrid models; outcome-based **3.8%** (down from 4.5%), while ICONIQ's 2026 report puts outcome-based at **23%** of AI companies, a gap attributed to definitions. — https://www.withorb.com/blog/ai-pricing-statistics ; https://www.withorb.com/blog/hybrid-pricing-model-trends ; https://dev.to/blogwithsumit/the-great-repricing-how-b2b-saas-is-charging-for-ai-in-2026-real-data-1hoc
- OpenView's 2023 usage-based survey put hybrid at **46%** of UBP adopters vs 15% pure pay-as-you-go; a 2025-attributed benchmark says per-seat fell from 44% (2023) to 38% (2025) and hybrid rose from 31% to 42%, and claims median SaaS price per seat of **$29 SMB / $149 enterprise**. None could be checked against OpenView directly. **[unverified]** — https://culta.ai/blog/usage-based-pricing-saas ; https://unlocksaas.com/data/saas-pricing-benchmarks
- Bessemer's AI pricing and monetization playbook (February 2026) recommends a **base subscription plus usage or outcome tiers** as the middle ground for early-stage companies, and says outcome pricing works only when you are confident in model performance, can absorb cost variance, and the outcome is unambiguous and measurable. Bessemer's State of AI 2025 found the fastest-growing AI startups ran at **about 25% gross margins** vs about 60% for a steadier cohort. — https://www.bvp.com/atlas/the-ai-pricing-and-monetization-playbook ; https://www.digiusher.com/blog/reading-the-skies-what-bessemers-state-of-ai-2025-means-for-business-leaders-finops-and-the-future-of-cost-visibility/
- a16z: outcome-based pricing is "harder to get right today"; agents must own end-to-end multi-week work before vendors can take a share of value (David Haber, coverage dated October 2026); where attribution is hard, start workload-based and move toward outcomes; AI app companies are experimenting with per-seat, per-outcome, per-workflow and consumption models. — https://www.a16z.news/p/how-to-price-and-package-your-gen ; https://a16z.com/surviving-ai-price-wars-without-destroying-your-business/ ; https://news.xroute.ai/en/news/insights/a16z-partner-ai-agents-must-see-tasks-through-start-finish-charge-outcomes
- Buyer side: a July 2026 survey found **76%** of CX buyers open to outcome-based pricing while **5%** had such a contract; another survey had per-seat at **42.3%** vs outcome-based **21.1%**. **[secondary]** — https://www.querynow.com/resources/whitepapers/results-as-a-service-playbook

### Q3. How peers price AI features

**Takeaway.** Three live patterns: (a) per-seat uplift (Microsoft 365 Copilot $30/user/mo; Salesforce Agentforce for Sales $150/user/mo), (b) included credit allowances with paid top-ups (Notion, monday.com, Zoneomics), (c) metered actions or outcomes (Salesforce Flex Credits $0.10 per action; Intercom Fin $0.99 per resolution; Zapier tasks with AI steps costing 1/3/5 tasks). Small professional firms are served best by pattern (b): predictable monthly price with an included allowance.

- Microsoft 365 Copilot: **$30 per user per month, billed annually** (enterprise add-on); **Microsoft 365 Copilot Business $18 per user per month annual (originally $21)**; bundles Business Standard with Copilot **$23.50** and Business Premium with Copilot **$32.00** per user per month annual (**$28.20 / $38.40 monthly**); free Copilot Chat included with eligible plans; some advanced features billed on usage. — https://www.microsoft.com/en-us/microsoft-365-copilot/pricing ; https://www.microsoft.com/en-us/copilot/pricing/enterprise (retrieved 2026-12-27)
- Notion: Business **$20 per member/month**; Business and Enterprise include **1,500 Standard credits and 500 Select credits per member each month**, admins can buy extra; a May 13, 2025 release said Business/Enterprise include "unlimited usage of Notion AI", superseded by the credit system rolling out from November 2 (year per Notion blog); Notion retired a $10 AI add-on in May 2025 and bundled AI into Business. — https://www.notion.com/pricing ; https://www.notion.com/help/category/notion-credits ; https://www.notion.com/releases/2025-05-13 ; https://www.notion.com/blog/notion-ai-more-for-less ; https://newsletter.pricingsaas.com/p/how-10-saas-companies-are-reinventing
- Salesforce Agentforce: Flex Credits **$500 USD per 100,000 credits; one action consumes 20 credits ($0.10)**; **Agentforce User License $5 per user per month** requiring Flex Credits; Enterprise Edition+ customers get 100,000 Flex Credits at $0 via Salesforce Foundations; new offerings replace Einstein add-ons and Einstein 1 Editions (announced May 15 and August 2025). — https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/ ; https://www.salesforce.com/agentforce/pricing/ ; https://www.salesforce.com/news/stories/pricing-update-2025/
- Intercom Fin: **$0.99 per outcome / AI Resolution**; a conversation is billed at most once; a resolution is refunded if the customer returns within 48 hours; human handoffs and failed Procedures are not billed; **Fin Voice $1.99 per outcome**; Fin for Platforms **$49 for 50 resolutions plus $0.99 each** (Spring '25); Fin for Sales **$9.99 per Qualification**; seats Essential **$29 monthly / $19 annual**. — https://www.intercom.com/pricing ; https://www.intercom.com/help/en/articles/7837512-how-fin-pricing-works ; https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes ; https://www.intercom.com/blog/built-for-you-spring-25-the-future-of-customer-service-is-calling
- Zapier: **Free 100 tasks/month; Professional from $19.99/month billed annually with 750 tasks; Team from $69/month annually with 2,000 tasks and up to 25 users; Enterprise custom**; overage runs at **1.25x on annual plans and 2.5x on monthly plans**; AI steps cost **1 task (standard), 3 (advanced), 5 (premium model)**. — https://zapier.com/pricing ; https://zapier.com/blog/what-is-a-task-in-zapier/ ; https://zapier.com/blog/zapier-pricing/
- Peer in-vertical examples: Zoneomics bundles a limited AI assistant allowance in Essentials and **100 messages/month** in Advanced; TestFit sells an **MCP Connection at +$100/mo**; Giraffe sells Chat AI as a paid add-on; Dealpath includes MCP free on Enterprise; monday.com mandates a minimum AI credit bucket at $0.01/credit. — URLs as in Q1.
- Customer-service outcome prices in October 2026 ranged **from $0.50 per resolved conversation (HubSpot) to $2 per resolution (Salesforce Help Agent)**. **[secondary]** — https://www.querynow.com/resources/whitepapers/results-as-a-service-playbook

### Q4. Packaging structures that fit good-better-best plus modules

**Takeaway.** Guidance converges on: use tiers when customers upgrade in one sequence, modules when they grow in different directions; a platform fee sets a revenue floor and funds onboarding; every module must be something a customer would buy by itself; expect buyers to push back when "platform plus modules" gets expensive by the third module.

- Pricing I/O: tiers fit when customers "level up in a similar sequence"; modules fit when they "grow in different directions"; "a module has to be something a customer would pay extra for by itself. Half-products don't clear that bar." — https://www.pricingio.com/insights/modularize-saas-pricing
- Hybrid enterprise pricing (recurring platform fee plus seats, usage or add-ons) is "the strongest default" for B2B companies selling to larger organizations; there is no universal best model. — https://saasverdicts.com/enterprise-software-pricing-models/
- Platform plus add-ons: "Core platform fee plus optional modules and services", suited to products with many optional modules. — https://www.prolifiq.com/post/saas-pricing-models
- Buyer-side warning: platform-plus-modules is "attractive at the start, expensive by the third module. Price the modules you will plausibly need at signature." — https://www.software-results.com/insights/saas-and-business-apps-buying-guide
- Examples: Gong uses platform fee plus seats with a reported floor of roughly **$5k–$50k a year**; the platform fee "sets a revenue floor per customer and covers onboarding"; HubSpot sells Marketing Hub in three editions plus contact and feature add-ons; Okta moved from a la carte to good-better-best with four plans (Starter, Essential, Professional, Enterprise). — https://newsletter.pricingsaas.com/p/how-10-saas-companies-are-reinventing ; https://www.subscriptionplaybook.com/pricing/saas/examples/
- In-vertical precedents for modules: TestFit's Site Intelligence (+$150/mo), Pro Forma (+$170/mo) and MCP (+$100/mo) add-ons on top of a per-user plan; Giraffe's industrial module ($4,990/seat) and paid Chat AI/HelloData; Zoneomics' separate subscription, report, due-diligence and API price lists; Esri's separately priced Business Analyst and extension bundles. — URLs as in Q1.
- Data pass-through precedents: Deepblocks includes a "subsidized allowance" and bills on-demand usage at a standard rate because "every data point comes from a Deepblocks or third-party service"; Regrid charges 10–15 cents per exported record with 5,000 free rows/month on Pro/Team; Esri charges 10 credits per 1,000 enrichment attributes and $0.15 per 1,000 basemap tiles; Zapier charges overage at 1.25x–2.5x of the plan rate. — URLs as in Q1 and Q3.
- Free viewer/guest seats as an anti-sharing device: Smartsheet makes Viewers and Guests free and charges only Members; Procore includes owners and outside collaborators at no seat cost; Giraffe Core includes view-only project sharing. — https://www.smartsheet.com/content/smartsheet-faqs ; https://www.procore.com/owners ; https://www.giraffe.build/self-serve/

### Q5. ACV ranges, seat counts and procurement thresholds by segment

**Takeaway.** No published CRE-specific ACV-by-segment dataset was found. The best proxies are: self-serve tools at $540–$3,600 per user per year for very small firms; five-user minimums (Dealpath) and 5-or-fewer-staff team plans (Giraffe) marking the small-team boundary; public CoStar and Placer.ai contracts showing 5–17 seat teams at roughly $18K–$140K per year; and enterprise site-selection platforms at $50K–$72K+. Security-review and legal-review triggers cluster at $20K–$50K ACV (SOC 2) and $5K–$25K (clickwrap to MSA).

- Dealpath: five-user minimum, "built for teams of five or more"; third-party ACV estimates $15K–$50K. — https://www.dealpath.com/faq/ ; https://motioncre.com/vs/dealpath **[estimates unverified]**
- Giraffe: team plan at $2,250 per user per year "for businesses with 5 or fewer staff in total" (one Giraffe page). — https://www.giraffe.build/pricing/
- CoStar public contracts: NYC Department of City Planning 5 licenses at about $691 per user per month (about $41K/yr); San Diego 17 users at about $478 per user per month (about $97K/yr); Chicago $7,185.20 per month (about $86K/yr) as of July 2025. — https://www.landbase.com/blog/costar-pricing ; https://www.thepricer.org/how-much-does-costar-membership-cost/
- Placer.ai public contracts: $12,000–$34,000 year one (nine order forms); $18,522 small licence; $99,750–$125,686 larger licence. — https://marketintelligencetools.com/reports/placer-ai-pricing/ ; https://besttime.app/placer-ai-pricing
- Site-selection platforms: roughly **$12,000 per year for single-tier subscriptions to $50,000–$72,000+ per year** for enterprise platforms with forecasting and dedicated analysts (vendor-affiliated blog). **[unverified]** — https://www.growthfactor.ai/resources/blog/site-selection-solutions-complete-guide
- Procore band estimates by construction volume: $15K–30K/yr (small GC, $10–50M ACV), $30K–80K/yr (mid-size, $50–200M ACV). **[unverified]** — https://www.scanmanifold.com/blog-posts/procore-pricing-2026-contractors
- General enterprise software benchmark: deals averaging over 1,000 seats carry a median ACV of **$890,000** (not CRE-specific). **[unverified]** — https://www.saber.app/glossary/seat-based-pricing
- Individual agent tech spend (residential, NAR 2025 REALTORS Technology Survey, 1,241 responses): **34% spend $50–$250 per month, 20% spend $251–$500, 24% spend over $500**; 67% say their brokerage provides all the tools they need; brokers most often provide transaction management (39%), e-signature (37%), CRM (36%). — https://cms.nar.realtor/sites/default/files/2025-09/2025-realtors-technology-survey-report-09-18-2025.pdf (September 2025); https://www.nar.realtor/press-releases/realtors-embrace-ai-digital-tools-to-enhance-client-service-nar-survey-finds
- SOC 2 / security review triggers: contracts of **about $50,000 a year or more** (rule of thumb); mid-market buyers (200–500 employees) often request assessments **above $25,000 a year**; another source cites **$20,000 to $50,000 in ARR**; questionnaires run **50 to 400 questions**; a clean SOC 2 Type II can cut a **6–12 week** review to **1–2 weeks** (vendor-sourced). **[directional]** — https://soc2auditors.org/insights/soc-2-compliance-for-startups/ ; https://blog.getagency.com/articles/b2b-saas-soc-2-enterprise-deals-case-study ; https://www.securespect.com/blog/what-enterprise-buyers-check-security-review ; https://dev.to/sigsheet/12-honest-pre-soc-2-security-questionnaire-answers-that-actually-pass-enterprise-procurement-2026-lcg
- Legal review / paper thresholds: enterprise procurement "will not accept a clickwrap ToS for any deal above roughly $25,000 per year"; another guide says click-through stops being enough at **about $5,000 ARR per customer**; one practitioner starts from own MSA below **$100k ACV** and reviews customer paper above; internal legal review often at **$10,000–25,000 annual value**, with stricter policies at $5,000–$10,000 or for PII. **[directional]** — https://promise.legal/startup-legal-guide/contracts/saas-agreements ; https://www.pactlio.com/blog/contracts-for-saas-companies ; https://www.formabledocs.com/blog/posts/how-to-write-a-msa-for-selling-software ; https://www.cloudnuro.ai/blog/saas-purchase-controls

### Q6. Pricing dedicated or private deployments vs shared SaaS

**Takeaway.** No primary benchmark exists; vendor and consultant blogs report premiums anywhere from 15–30% to 2–5x, with 40–60% or 1.5–2.5x the most common middle. The concrete public precedent (GitLab Dedicated) ties single-tenant to a large seat minimum on the top edition plus separate infrastructure and management fees. Several sources argue most "single-tenant" demands are really isolation, audit and residency requirements a well-designed multi-tenant platform can meet.

- Reported premiums: **2x to 5x** (one source); **1.5x–2.5x** (another); **40–60% more** expected by enterprises; **50–200%** over multi-tenant; **15–30%** attributed to Gartner without a link. **[all unverified, vendor blogs]** — https://www.getmonetizely.com/articles/how-to-choose-between-multi-tenant-and-single-tenant-pricing-architecture-for-your-saas ; https://www.getmonetizely.com/articles/how-do-enterprise-security-requirements-impact-saas-pricing-premiums ; https://www.binadox.com/blog/multi-tenant-vs-single-tenant-saas-a-cost-benefit-analysis-for-enterprise-decision-makers/ ; https://www.agenticaipricing.com/ai-pricing-for-multi-tenant-vs-single-tenant-deployments/
- Counter-view: most "single-tenant required" framings are data-isolation, audit and performance-isolation requirements that multi-tenant platforms can meet. — https://skolar.li/blog/single-tenant-vs-multi-tenant-lms-what-enterprise-buyers-should-actually-ask ; https://www.technource.com/blog/enterprise-ready-saas/
- GitLab Dedicated: an AWS Marketplace listing says it "requires a GitLab Ultimate subscription with a minimum of 500 seats, plus separate infrastructure and management fees"; other sources say 1,000 seats, about $26,000/month for smaller deployments, or (2022) 2,000+ seats; GitLab itself publishes neither price nor minimum. **[conflicting]** — https://aws.amazon.com/marketplace/pp/prodview-si5mlpxc22ni2 ; https://www.releaseteam.com/gitlab-licensing-comparison/ ; https://news.ycombinator.com/item?id=33800960 (2022)
- In-vertical: Esri's ArcGIS Enterprise (self-hosted) is priced separately from ArcGIS Online and is quote-based. — https://www.esri.com/en-us/arcgis/products/arcgis-enterprise/pricing

### Q7. Pricing pitfalls proptech founders report

**Takeaway.** The recurring pitfalls are: per-seat pricing drives login sharing and breaks audit trails; heavy users on per-seat or per-report plans can cost more than they pay when data costs are high and fixed; per-door or per-area metrics make renewals harder as portfolios grow; per-seat also "punishes hiring" and leaves idle seats; and subscriptions nobody at the firm uses are a quiet churn driver. Most evidence is vendor or consultant commentary, not survey data.

- Pricing I/O on proptech: "Your data costs are fixed and high, but you sell per seat or per report. Heavy users can cost more than they pay." Per-door pricing means the bill grows with the portfolio, making renewals harder; suggested fix is volume bands. — https://www.pricingio.com/industries/re-prop-tech
- Shared logins: per-seat pricing pushes teams to share credentials, so the audit trail records nothing and revoking one departing employee's access is hard; shared logins are "a standard finding in security reviews". — https://www.caspio.com/blog/unlimited-users-pricing/ ; https://dispatchtickets.com/articles/hidden-cost-of-per-agent-helpdesk-pricing/
- Brokerage fit: per-seat "works badly when you have 150 agents, a handful of managers, and a need for data about all 150"; per-agent pricing is easier to predict since it follows agent count rather than login count. — https://www.3datapulse.com/blog/real-estate-software-pricing
- Idle seats and unused subscriptions: departed staff leave paid seats running; "every departure that does not trigger a cancellation quietly becomes pure waste". — https://blackbadger.biz/blog/the-hidden-cost-of-per-seat-pricing-as-your-team-grows ; https://sfailabs.com/guides/real-cost-proptech-subscriptions-nobody-at-firm-uses
- Retail Retold podcast guest: "The one thing that's the quickest way for you to lose deals and not be successful is getting pricing wrong"; the episode questions gross-leasable-area-based pricing. — https://www.dlcmgmt.com/podcast/software-surge-the-rise-of-proptech-in-commercial-real-estate/
- Pitching brokerage networks: Jeff Kennedy (former brokerage-network sales leader) recommends "intensive stress tests, pricing audits, and presentation dry runs before pitching products to enterprise brokerage networks". — https://www.lwolf.com/podcast/podcast-episode-22-building-true-trust-capital-jeff-kennedy
- Smartsheet's 2025 shift to a per-member model generated community complaints about large true-up invoices for guests who edit — a cautionary tale about changing the seat definition mid-contract. — https://community.smartsheet.com/en/discussion/133614/2025-pricing-for-guests-who-are-editors ; https://community.smartsheet.com/en/discussion/130660/user-subscription-model-change-implications-on-your-business
- Gap: no primary survey of CRE brokerages' response to per-seat pricing was found; the NAR survey is residential and agent-side only.

## Numbers and prices

| Item | Value | As-of | URL |
|---|---|---|---|
| TestFit Parking Solver | $195/month per user, billed monthly | retrieved 2026-12-27 | https://www.testfit.io/pricing |
| TestFit Site Solver | from $15,000/year per org, unlimited users | retrieved 2026-12-27 | https://www.testfit.io/pricing |
| TestFit Site Solver Portfolio | from $20,000/year per org | retrieved 2026-12-27 | https://www.testfit.io/pricing |
| TestFit add-ons | Site Intelligence +$150/mo; Pro Forma +$170/mo; MCP +$100/mo | retrieved 2026-12-27 | https://www.testfit.io/pricing |
| Deepblocks AIM / DEV tiers | $99.99, $299.99, $499.99 per month (1/4/12 cities on homepage) | retrieved 2026-12-27 | https://deepblocks.com/pricing |
| Giraffe Core | US$45 per month, no contract | retrieved 2026-12-27 | https://www.giraffe.build/self-serve/ |
| Giraffe Teams | US$1,500/user/yr (one page) vs $2,250/user/yr for 5 or fewer staff (another) | retrieved 2026-12-27 | https://www.giraffe.build/pricing/ |
| Giraffe industrial module | $4,990 per seat incl. one-year subscription | retrieved 2026-12-27 | https://www.giraffe.build/use-cases/industrial/ |
| Archistar | Free; A$95/mo (one state) to A$595/mo (national); Professional A$345 | review 2026-08-29 | https://www.archistar.ai/pricing/ |
| Autodesk Forma Site Design | $85 monthly / $700 annually / $2,100 three years | retrieved 2026-12-27 | https://autodesk.com/products/forma/overview?tab=subscription&term=1-YEAR |
| Autodesk AEC Collection | $460 monthly / $3,675 annually / $11,030 three years | retrieved 2026-12-27 | https://www.autodesk.com/products/forma-site-design/overview |
| Placer.ai public contracts | $12,000–$34,000 yr 1 (9 order forms); $18,522 small; $99,750–$125,686 large | 2026 | https://marketintelligencetools.com/reports/placer-ai-pricing/ |
| Northspyre (estimates) | $11,000–$15,000 per project per year; $5,000–$25,000+/yr [unverified] | 2026 | https://www.itqlick.com/northspyre/pricing |
| Dealpath | 5-user minimum; quote-only; est. $15K–$50K/yr [unverified] | retrieved 2026-12-27 | https://www.dealpath.com/faq/ |
| Procore | Volume-based annual fee; unlimited users; est. $15K–$80K/yr [unverified] | retrieved 2026-12-27 | https://www.procore.com/pricing |
| CoStar public contracts | ~$478/user/mo (San Diego, 17 users) to ~$691/user/mo (NYC DCP, 5 licenses) | Dec 2026 | https://www.landbase.com/blog/costar-pricing |
| CoStar Chicago contract | $6,532 to $7,185.20 per month, July 2024 to July 2025 | 2025 | https://www.thepricer.org/how-much-does-costar-membership-cost/ |
| Crexi Intelligence Select | $299/mo monthly; $269/mo yearly (12-month) | retrieved 2026-12-27 | https://www.crexi.com/intelligence/product-overview |
| LightBox LandVision (3rd party) | $8,400.00/yr billed annually; $99–$400/user/mo [unverified] | 2026 | https://www.capterra.com/p/128401/LandVision/ |
| Regrid exports | 10 cents/parcel spreadsheet; 15 cents/parcel shapefile/KML; 5,000 rows free/mo on Pro/Team | retrieved 2026-12-27 | https://regrid.com/blog/regrid-launches-pay-to-download |
| Regrid bulk (2023) | Standard $50,000 US / $8,000 state / $300 county; Premium $80,000 / $12,000 / $500 | 2023 | https://regrid.com/blog/2023-parcel-data-price-change |
| Land id | $7/m–$66.67/m per user annual; $15–$79.99 monthly | retrieved 2026-12-27 | https://id.land/pricing |
| Zoneomics subscription | Essentials $92/mo; Advanced $279/mo; Enterprise custom | retrieved 2026-12-27 | https://www.zoneomics.com/pricing/subscription |
| Zoneomics reports | Brief $79; Summary $390; Full $990; Certified Letter $149; due diligence $870/report or $594/mo | retrieved 2026-12-27 | https://www.zoneomics.com/pricing/reports |
| Zoneomics API | Starter $134/mo; Builder $284/mo; Growth $549/mo | retrieved 2026-12-27 | https://www.zoneomics.com/pricing/api |
| ArcGIS Online Creator | $550/yr (older Esri page); $700.00 (AWS Marketplace, 2026 articles); 500 credits included | mixed | https://www.esri.com/en-us/arcgis/products/user-types/buy |
| ArcGIS Professional / Professional Plus | $2,750/yr; $4,200/yr (store/extension pages) | retrieved 2026-12-27 | https://www.esri.com/en-us/arcgis/products/arcgis-pro-extensions/buy |
| Business Analyst Web App (MS Marketplace) | Standard $700/user/yr; Advanced Bundle $5,200/user/yr | retrieved 2026-12-27 | https://marketplace.microsoft.com/en-us/product/esri.arcgis-business-analyst-web?tab=PlansAndPrice |
| Esri GeoEnrichment | 10 credits per 1,000 attributes (AGOL); $1 per 1,000 (Location Platform); 10 credits/report | retrieved 2026-12-27 | https://developers.arcgis.com/documentation/spatial-analysis-services/tutorials/tools/enrich-data/ |
| Esri Location Platform | Tiles 2M free then $0.15/1,000; geocode 20K free then $0.5/1,000; stored geocode $4/1,000 | retrieved 2026-12-27 | https://location.arcgis.com/pricing/ |
| Smartsheet | Pro $9/member/mo annual ($12 monthly, 1–10 members); Business $19 ($24), 3-member min | Oct–Nov 2026 | https://www.smartsheet.com/pricing |
| monday.com | Basic $9 / Standard $12 / Pro $19 per seat/mo annual; 3-seat min; 18% annual discount | retrieved 2026-12-27 | https://monday.com/blog/updates/how-much-does-monday-com-cost/ |
| monday.com AI credits | Mandatory minimum bucket for customers from May 6, 2026; $0.01/credit | 2026 | https://monday.com/blog/updates/how-much-does-monday-com-cost/ |
| Salesforce Sales Cloud | Core $195 / Advanced $395 / Max $550 per user/mo annual; Agentforce for Sales from $150 | 2025 | https://www.salesforce.com/sales/pricing/ |
| Salesforce Flex Credits | $500 per 100,000 credits; 20 credits ($0.10) per action; $5/user/mo Agentforce User License | 2025-05-15 | https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/ |
| Microsoft 365 Copilot | $30/user/mo annual; Copilot Business $18 (was $21) | retrieved 2026-12-27 | https://www.microsoft.com/en-us/microsoft-365-copilot/pricing |
| Notion Business | $20/member/mo; 1,500 Standard + 500 Select AI credits per member per month | retrieved 2026-12-27 | https://www.notion.com/help/category/notion-credits |
| Intercom Fin | $0.99 per resolution; Fin Voice $1.99; Fin for Sales $9.99 per Qualification | retrieved 2026-12-27 | https://www.intercom.com/pricing |
| Zapier | Free 100 tasks; Professional $19.99/mo annual (750 tasks); Team $69/mo (2,000 tasks, 25 users); overage 1.25x/2.5x | retrieved 2026-12-27 | https://zapier.com/pricing |
| Growth Unhinged 2025 | Hybrid 27% to 41%; flat-rate 29% to 22%; seat-only 21% to 15% | June 2025 | https://www.growthunhinged.com/p/2025-state-of-b2b-monetization |
| Growth Unhinged 2026 | 37% hybrid; 29% use AI credits, 33% plan to within 6–12 months | 2026 | https://www.growthunhinged.com/p/2025-state-of-saas-pricing-changes |
| PricingSaaS credits tracker | Companies offering credits 35 to 79 during 2025 (+126% YoY) | 2025 | https://www.withorb.com/blog/saas-pricing-statistics |
| High Alpha 2025 | NRR: hybrid 105%, subscription 102%, outcome 100%, consumption 99%; AI monetization 53/31/11/5% | 2025 | https://highalpha.com/saas-benchmarks |
| Metronome 2025 | 85% adopted UBP; 78% within five years; 77% of largest software cos have UBP | Jan 2025 / Jun 2025 | https://metronome.com/state-of-usage-based-pricing-2025 |
| Orb 2026 (80 AI-agent cos) | 91.3% usage-based; 95% hybrid; 3.8% outcome (ICONIQ: 23%) | 2026 | https://www.withorb.com/blog/ai-pricing-statistics |
| Bessemer State of AI 2025 | Fastest-growing AI startups ~25% gross margin vs ~60% steadier cohort | 2025 | https://www.bvp.com/atlas/the-ai-pricing-and-monetization-playbook |
| SOC 2 trigger | ~$50,000/yr (rule of thumb); >$25,000/yr for 200–500-employee buyers; $20K–$50K ARR | 2026 | https://soc2auditors.org/insights/soc-2-compliance-for-startups/ |
| Clickwrap to MSA | ~$25,000/yr (procurement won't accept clickwrap above); ~$5,000 ARR (another guide); own MSA below $100k ACV | 2025–2026 | https://promise.legal/startup-legal-guide/contracts/saas-agreements |
| Single-tenant premium | 15–30% to 2–5x reported; 40–60% and 1.5–2.5x most common [unverified] | 2025–2026 | https://www.getmonetizely.com/articles/how-to-choose-between-multi-tenant-and-single-tenant-pricing-architecture-for-your-saas |
| GitLab Dedicated | Ultimate with minimum of 500 seats plus infra and management fees (AWS listing); 1,000 seats elsewhere | retrieved 2026-12-27 | https://aws.amazon.com/marketplace/pp/prodview-si5mlpxc22ni2 |
| NAR 2025 agent tech spend | 34% $50–$250/mo; 20% $251–$500; 24% over $500 | 2025-09-18 | https://cms.nar.realtor/sites/default/files/2025-09/2025-realtors-technology-survey-report-09-18-2025.pdf |

## Implications for Land Logic

1. **Anchor the entry tier under $300 per user per month and make it self-serve.** The peer set a two-person land brokerage already compares against (TestFit $195, Crexi Select $269–$299, Zoneomics $92–$279, Deepblocks $99.99–$499.99, Giraffe $45, Land id $7–$80) sits in this band. A card-payable "Core" seat at roughly $99–$249/month with monthly and annual (about 15–20% discount, matching monday.com's 18% and Autodesk's 33%) options avoids procurement entirely for Segment 1.
2. **Use a platform fee plus seats, not seats alone.** Gong's platform-fee floor, TestFit's per-org Site Solver, Procore's volume fee and Dealpath's five-user minimum all show that enterprise CRE buyers accept org-level fees. A small platform fee on Pro and a larger one on Enterprise sets a revenue floor, funds onboarding and migration from prior systems, and blunts the "punished for hiring" objection.
3. **Make viewers and clients free.** Segment 1's whole business is presenting land potential to Food Lion, banks and storage buyers. Follow Smartsheet (free Viewers and Guests), Procore (owners and collaborators at no seat cost) and Giraffe (view-only sharing) so that shared presentation links never need a paid seat; this also removes the main driver of login sharing.
4. **Sell two or three true modules, each of which passes the "would buy it alone" test.** Permit Intelligence (benchmark: Zoneomics $92–$279/mo subscriptions, $79–$990 one-off reports, $870 due-diligence reports) and Test-fit Automation (benchmark: TestFit $195/mo per user; Site Solver $15K/yr per org) are both already sold standalone by peers, so they qualify. Price them as per-seat add-ons on Core/Pro (TestFit's +$100–$170/mo add-on range is a reference) and as org-wide entitlements on Enterprise.
5. **Price AI as an included credit allowance per seat with paid top-ups, not as a separate seat uplift.** For older, non-technical users, predictability matters more than granularity; Notion (1,500 + 500 credits per member), Zoneomics (100 AI messages/month), monday.com ($0.01/credit minimum bucket) and Deepblocks ("subsidized allowance" plus on-demand) are the pattern. Reserve per-outcome pricing (Intercom's $0.99 per resolution) for one clearly measurable unit later, for example a completed permit-research package or a delivered test-fit, once accuracy is proven (Bessemer's three conditions).
6. **Pass data costs through transparently as metered units with included quotas.** Regrid (10–15 cents per record, 5,000 free rows/month), Esri GeoEnrichment (10 credits per 1,000 attributes), Esri tiles ($0.15 per 1,000) and Zapier overage multipliers (1.25x annual, 2.5x monthly) give defensible unit prices. Pricing I/O's warning that heavy users can cost more than they pay under flat per-seat plans applies directly to parcel pulls and demographics.
7. **Define segment plans around the thresholds buyers already live with.** Segment 1 (1–5 seats, below about $5K–$25K ACV): clickwrap terms, card payment, no security questionnaire. Segment 2 (5–25 seats, roughly $20K–$100K ACV): expect SOC 2 Type II requests and an MSA; have both ready before selling here. Segment 3 (25+ seats, $100K+ ACV): customer paper review, security review, SSO, audit logs, data residency.
8. **Price "Dedicated" as a quoted tier with an ARR floor, and first try to satisfy isolation requirements inside the multi-tenant platform.** Reported single-tenant premiums are 40–60% at the low end and 2–5x at the high end, usually on top of a seat or ARR minimum (GitLab Dedicated: 500+ Ultimate seats plus infrastructure fees). Set a floor (for example a six-figure ARR) and present per-tenant encryption keys, VPC peering, SSO and audit logs as the default Enterprise answer before a true PaaS deployment.
9. **Publish prices for Core and Pro; quote Enterprise and Dedicated.** Every self-serve peer publishes; every enterprise CRE peer (CoStar, Placer, Dealpath, Northspyre, Procore) does not. Publishing the low tiers builds trust with small brokerages, while quoting the top tiers preserves room for module bundles, data volumes and deployment uplift.
10. **Plan for renewal mechanics now.** Peers show 5–15% annual increases (Dealpath playbook's "not more than 5%", Procore 10–15%, CoStar about 10%, Salesforce 6% list increase in 2025). Write renewal caps and multi-year rate protection into Enterprise paper, and avoid Smartsheet's 2025 true-up backlash by defining paid vs free roles unambiguously from day one.

## Open questions

- Current official ArcGIS Online user-type list prices (Esri pages conflict: Creator $500, $550 or $700/yr) and the North Carolina state MPA price list details, which would help a Charlotte-based team quantify Esri pass-through costs.
- Actual ACV and seat distributions for small CRE brokerages, mid-size corporate real estate teams and enterprise real estate departments; no CRE-specific dataset was found (only public CoStar/Placer contracts and residential NAR agent spend).
- Whether Giraffe's team plan is $1,500 or $2,250 per user per year, and whether TestFit Parking Solver is billed monthly or annually (both vendors' own pages conflict).
- Primary-source confirmation of the exact High Alpha 2025 NRR and growth numbers (secondary sources agree; the PDF excerpt confirmed only the ordering).
- Primary-source confirmation of any single-tenant premium benchmark; all figures found are from vendor blogs with unlinked attributions to Gartner, Forrester or OpenView.
- Regrid's current API and nationwide bulk prices (the 2023 price change is the latest confirmed figure).
- Deepblocks' exact city counts per tier (homepage says 1/4/12; product pages say about 2/14/25) and whether its deal-volume AIM tiers ($499–$7,999/month) are still sold.
- Direct evidence from CRE brokerages on per-seat resistance and login sharing; what was found is vendor commentary and residential agent surveys.
- Whether Placer.ai, CoStar or LightBox offer brokerage-sized plans below the public-contract figures found.

## Sources

1. https://www.testfit.io/pricing
2. https://www.testfit.io/parking-solver-self-serve
3. https://www.testfit.io/product/site-solver
4. https://pricingsaas.com/companies/testfit
5. https://www.capterra.com/p/232707/TestFit/
6. https://deepblocks.com/pricing
7. https://deepblocks.com/dev
8. https://deepblocks.com/aim
9. https://cresoftware.tech/products/deepblocks/
10. https://bestcre.com/deepblocks-review-cre-ai
11. https://www.giraffe.build/pricing/
12. https://www.giraffe.build/self-serve/
13. https://www.giraffe.build/use-cases/industrial/
14. https://help.giraffe.build/en/articles/13906844-giraffe-chat-ai-private-beta
15. https://www.archistar.ai/pricing/
16. https://www.archistar.ai/10-minute-demo/
17. https://www.anygen.io/showcase/archistar-review/index.html
18. https://www.autodesk.com/products/forma-site-design/overview
19. https://autodesk.com/products/forma/overview?tab=subscription&term=1-YEAR
20. https://www.autodesk.com/products/forma-data-management/overview
21. https://marketintelligencetools.com/reports/placer-ai-pricing/
22. https://besttime.app/placer-ai-pricing
23. https://blogs.civiciq.com/2026/01/11/placer-ai-government-contracts-how-cities-and-counties-use-location-analytics-in-2026/
24. https://sfailabs.com/guides/case-against-placer-ai-small-brokerage
25. https://www.ingenious.build/blog-posts/northspyre-alternatives
26. https://www.itqlick.com/northspyre/pricing
27. https://withbanner.com/home/blog/northspyre-vs-rabbet
28. https://www.dealpath.com/plans/
29. https://www.dealpath.com/faq/
30. https://www.dealpath.com/ai/mcp-plp/
31. https://www.dealpath.com/wp-content/uploads/2021/01/Dealpaths-Step-By-Step-Guide-for-Setting-Your-Real-Estate-Firm-Up-for-Software-Success.pdf
32. https://motioncre.com/vs/dealpath
33. https://bestaitoolsforcre.com/dealpath-profile/
34. https://www.procore.com/pricing
35. https://www.procore.com/en-ae/pricing
36. https://www.procore.com/blog/deal-structures
37. https://www.procore.com/owners
38. https://www.scanmanifold.com/blog-posts/procore-pricing-2026-contractors
39. https://getpinehold.com/guides/procore-pricing
40. https://planyard.com/blog/cost-of-procore-construction-software-explained
41. https://www.landbase.com/blog/costar-pricing
42. https://www.thepricer.org/how-much-does-costar-membership-cost/
43. https://bestcre.com/costar-review-cre-ai/
44. https://www.crexi.com/intelligence/product-overview
45. https://www.sharplaunch.com/sites/crexi
46. https://www.softwareadvice.com/cafm/landvision-profile/
47. https://www.capterra.com/p/128401/LandVision/
48. https://www.spotsaas.com/blog/landvision-reviews
49. https://regrid.com/blog/regrid-launches-pay-to-download
50. https://support.regrid.com/docs/exporting-data
51. https://regrid.com/blog/2023-parcel-data-price-change
52. https://support.regrid.com/docs/general-faqs
53. https://regrid.com/purpose
54. https://id.land/pricing
55. https://web.id.land/pricing
56. https://www.zoneomics.com/pricing/subscription
57. https://zoneomics.com/pricing
58. https://www.zoneomics.com/pricing/reports
59. https://www.zoneomics.com/pricing/zoning-due-diligence
60. https://www.zoneomics.com/pricing/api
61. https://www.esri.com/en-us/arcgis/products/user-types/buy
62. https://www.esri.com/en-ro/store/arcgis-online/user-types
63. https://www.esri.com/en-us/arcgis/products/arcgis-pro-extensions/buy
64. https://aws.amazon.com/marketplace/pp/prodview-ltlkgav4aquto
65. https://terra-lab.ai/blog/arcgis-pro-pricing
66. https://marketplace.microsoft.com/en-us/product/esri.arcgis-business-analyst-web?tab=PlansAndPrice
67. https://www.esri.com/en-us/store/overview
68. https://it.nc.gov/documents/it-contracts/esri-mpa-pricing/open
69. https://developers.arcgis.com/documentation/spatial-analysis-services/tutorials/tools/enrich-data/
70. https://help.arcgis.com/en/businessanalyst/apis/transitioning/index.html
71. https://doc.arcgis.com/en/insights/latest/administer/credits.htm
72. https://location.arcgis.com/pricing/
73. https://developers.arcgis.com/pricing/
74. https://www.esri.com/en-us/arcgis/products/arcgis-enterprise/pricing
75. https://www.smartsheet.com/pricing
76. https://www.smartsheet.com/content/smartsheet-faqs
77. https://www.smartsheet.com/content-center/product-insights/product-updates/smartsheet-user-subscription
78. https://community.smartsheet.com/en/discussion/133614/2025-pricing-for-guests-who-are-editors
79. https://community.smartsheet.com/en/discussion/130660/user-subscription-model-change-implications-on-your-business
80. https://techpresso.co/blog/smartsheet-pricing
81. https://monday.com/blog/updates/how-much-does-monday-com-cost/
82. https://monday.com/blog/product/monday-com-pricing-which-plan-is-right-for-you/
83. https://www.salesforce.com/sales/pricing/
84. https://www.salesforce.com/agentforce/pricing/
85. https://www.salesforce.com/news/stories/pricing-update-2025/
86. https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/
87. https://www.growthunhinged.com/p/2025-state-of-b2b-monetization
88. https://cdn.prod.website-files.com/66f3d5c51c51d8e744b8d529/682e259fa19323cc4ecda6be_60d3fca97de926e1eff89042d5a068a2_2025%20State%20of%20Monetization%20Report_Tremont_2025.pdf
89. https://www.growthunhinged.com/p/2025-state-of-saas-pricing-changes
90. https://pilot.com/blog/ai-pricing-economics-2026
91. https://www.productgrowth.blog/p/ai-pricing-credits-vs-seats-vs-outcomes
92. https://www.withorb.com/blog/saas-pricing-statistics
93. https://www.withorb.com/blog/ai-pricing-statistics
94. https://www.withorb.com/blog/hybrid-pricing-model-trends
95. https://newsletter.pricingsaas.com/p/how-10-saas-companies-are-reinventing
96. https://highalpha.com/saas-benchmarks
97. https://2994607.fs1.hubspotusercontent-na1.net/hubfs/2994607/2025%20SaaS%20Benchmarks%20Report.pdf
98. https://www.highalpha.com/blog/how-saas-companies-are-monetizing-ai-and-5-predictions-for-2026
99. https://www.saasletter.com/p/2025-saas-benchmarks-keybank-sapphire-high-alpha
100. https://metronome.com/state-of-usage-based-pricing-2025
101. https://www.businesswire.com/news/home/20250603500802/en/Metronome-Hires-Two-Key-Executives-Amid-Rapid-Growth-of-Usage-Based-Pricing-and-Strong-Market-Momentum
102. https://dev.to/blogwithsumit/the-great-repricing-how-b2b-saas-is-charging-for-ai-in-2026-real-data-1hoc
103. https://culta.ai/blog/usage-based-pricing-saas
104. https://unlocksaas.com/data/saas-pricing-benchmarks
105. https://www.bvp.com/atlas/the-ai-pricing-and-monetization-playbook
106. https://www.digiusher.com/blog/reading-the-skies-what-bessemers-state-of-ai-2025-means-for-business-leaders-finops-and-the-future-of-cost-visibility/
107. https://www.a16z.news/p/how-to-price-and-package-your-gen
108. https://a16z.com/surviving-ai-price-wars-without-destroying-your-business/
109. https://news.xroute.ai/en/news/insights/a16z-partner-ai-agents-must-see-tasks-through-start-finish-charge-outcomes
110. https://www.querynow.com/resources/whitepapers/results-as-a-service-playbook
111. https://www.microsoft.com/en-us/microsoft-365-copilot/pricing
112. https://www.microsoft.com/en-us/copilot/pricing/enterprise
113. https://www.notion.com/pricing
114. https://www.notion.com/help/category/notion-credits
115. https://www.notion.com/releases/2025-05-13
116. https://www.notion.com/blog/notion-ai-more-for-less
117. https://www.intercom.com/pricing
118. https://www.intercom.com/help/en/articles/7837512-how-fin-pricing-works
119. https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes
120. https://www.intercom.com/blog/built-for-you-spring-25-the-future-of-customer-service-is-calling
121. https://zapier.com/pricing
122. https://zapier.com/blog/what-is-a-task-in-zapier/
123. https://zapier.com/blog/zapier-pricing/
124. https://www.pricingio.com/insights/modularize-saas-pricing
125. https://www.pricingio.com/industries/re-prop-tech
126. https://saasverdicts.com/enterprise-software-pricing-models/
127. https://www.prolifiq.com/post/saas-pricing-models
128. https://www.software-results.com/insights/saas-and-business-apps-buying-guide
129. https://www.subscriptionplaybook.com/pricing/saas/examples/
130. https://www.growthfactor.ai/resources/blog/site-selection-solutions-complete-guide
131. https://www.saber.app/glossary/seat-based-pricing
132. https://cms.nar.realtor/sites/default/files/2025-09/2025-realtors-technology-survey-report-09-18-2025.pdf
133. https://www.nar.realtor/press-releases/realtors-embrace-ai-digital-tools-to-enhance-client-service-nar-survey-finds
134. https://soc2auditors.org/insights/soc-2-compliance-for-startups/
135. https://blog.getagency.com/articles/b2b-saas-soc-2-enterprise-deals-case-study
136. https://www.securespect.com/blog/what-enterprise-buyers-check-security-review
137. https://dev.to/sigsheet/12-honest-pre-soc-2-security-questionnaire-answers-that-actually-pass-enterprise-procurement-2026-lcg
138. https://promise.legal/startup-legal-guide/contracts/saas-agreements
139. https://www.pactlio.com/blog/contracts-for-saas-companies
140. https://www.formabledocs.com/blog/posts/how-to-write-a-msa-for-selling-software
141. https://www.cloudnuro.ai/blog/saas-purchase-controls
142. https://www.getmonetizely.com/articles/how-to-choose-between-multi-tenant-and-single-tenant-pricing-architecture-for-your-saas
143. https://www.getmonetizely.com/articles/how-do-enterprise-security-requirements-impact-saas-pricing-premiums
144. https://www.binadox.com/blog/multi-tenant-vs-single-tenant-saas-a-cost-benefit-analysis-for-enterprise-decision-makers/
145. https://www.agenticaipricing.com/ai-pricing-for-multi-tenant-vs-single-tenant-deployments/
146. https://skolar.li/blog/single-tenant-vs-multi-tenant-lms-what-enterprise-buyers-should-actually-ask
147. https://www.technource.com/blog/enterprise-ready-saas/
148. https://aws.amazon.com/marketplace/pp/prodview-si5mlpxc22ni2
149. https://www.releaseteam.com/gitlab-licensing-comparison/
150. https://news.ycombinator.com/item?id=33800960
151. https://www.caspio.com/blog/unlimited-users-pricing/
152. https://dispatchtickets.com/articles/hidden-cost-of-per-agent-helpdesk-pricing/
153. https://www.3datapulse.com/blog/real-estate-software-pricing
154. https://blackbadger.biz/blog/the-hidden-cost-of-per-seat-pricing-as-your-team-grows
155. https://sfailabs.com/guides/real-cost-proptech-subscriptions-nobody-at-firm-uses
156. https://www.dlcmgmt.com/podcast/software-surge-the-rise-of-proptech-in-commercial-real-estate/
157. https://www.lwolf.com/podcast/podcast-episode-22-building-true-trust-capital-jeff-kennedy

## Verification (adversarial pass)

Pass run 2026-12-27 by an independent fact-checker using search-engine page extracts of primary sources (vendor pricing pages, help centers, government procurement records). WebFetch was unavailable, so every check below relies on the page text returned by search; where a page's own date is unknown it is noted. Verdicts: confirmed / refuted / needs_nuance / unverified.

### Verdicts on the 14 claims that most affect Land Logic's pricing decisions

1. **TestFit: Parking Solver $195/mo per user (monthly); Site Solver from $15,000/yr per org, unlimited users; Site Solver Portfolio from $20,000/yr.** Verdict: **confirmed**. testfit.io/pricing shows exactly these figures; the regional self-serve page's "billed annually" wording conflicts with the main pricing page, so billing term for Parking Solver is still ambiguous. The three add-on prices (Site Intelligence +$150, Pro Forma +$170, MCP +$100) did not surface in the independent extract and remain unverified by this pass. One TestFit page says Site Solver is "not currently available in your region", so Site Solver is sold by sales, not self-serve. — https://www.testfit.io/pricing

2. **Deepblocks AIM and DEV: three tiers at $99.99 / $299.99 / $499.99 per month, differentiated by city count.** Verdict: **needs_nuance**. Prices confirmed on deepblocks.com/dev and /aim, but the product pages show about 2 / 14 / 25 cities (the 1 / 4 / 12 homepage counts in the notes were not reproduced), and the AIM page is marked "Coming November 2026" (its form says October 2026), so AIM may not be generally available; treat AIM as a pre-release price, not a market price. — https://deepblocks.com/dev ; https://deepblocks.com/aim

3. **Giraffe: Core US$45/month; Teams US$1,500 per user per year on one page vs $2,250 per user per year (5 or fewer staff) on another.** Verdict: **confirmed** (the conflict is real). Giraffe's self-serve page lists Core $45 and Teams $1,500/user/yr with no trial; the Giraffe Developer homepage lists $2,250. Giraffe's EULA adds a constraint the notes miss: Teams is 1–10 users and Enterprise is unlimited. — https://www.giraffe.build/self-serve/ ; https://www.giraffe.build/legal/eula/

4. **Zoneomics: Essentials $92/month (1 user, 25 searches, 1 verified report); Advanced $279/month (150 searches, 5 reports, 100 AI messages).** Verdict: **confirmed**, with one addition: annual billing is 20% off, and Advanced also includes partner integrations and a Word plug-in. The /pricing page with Starter $99 / Standard $199 / Professional $399 is still live, so Zoneomics itself shows two price lists. — https://www.zoneomics.com/pricing/subscription

5. **Crexi Intelligence Select: $299/month monthly or $269/month billed yearly (12-month commitment).** Verdict: **confirmed**. Nuance for a brokerage buyer: owner phone and email are not included; they cost $100 per 400 skip-trace credits on top. — https://www.crexi.com/intelligence/product-overview

6. **Regrid exports: 10 cents per parcel (spreadsheet), 15 cents per parcel (shapefile/KML); Pro and Team get 5,000 spreadsheet rows free per month.** Verdict: **confirmed** on Regrid's support site; the page is roughly nine months old, so re-check before budgeting. Regrid's older Data Store ($100 spreadsheet / $200 shapefile per county) is superseded. — https://support.regrid.com/docs/exporting-data

7. **Esri GeoEnrichment: 10 ArcGIS Online credits per 1,000 attributes; $1 per 1,000 attributes on ArcGIS Location Platform.** Verdict: **confirmed** by Esri's ArcGIS Online analysis-credits doc, the Insights credits doc and the GeoEnrichment REST reference (older Pro docs phrase it as 1 credit per 100 attributes, the same rate). — https://doc.arcgis.com/en/arcgis-online/analyze/credits-analysis-mv.htm ; https://developers.arcgis.com/rest/geoenrichment/

8. **ArcGIS Online Creator user type: $550/yr (older Esri page), $500/yr (store page), $700 (AWS Marketplace, 2026 articles).** Verdict: **needs_nuance**. Esri's current US user-types buy page lists Creator at $550/yr; the $500 figure is an older US price visible on a regional store page and a ~3-year-old community thread; the $700 figure could not be tied to any Esri page and may refer to a different bundle or region. Use $550/yr as the US list reference. — https://www.esri.com/en-us/arcgis/products/user-types/buy

9. **monday.com: Basic $9 / Standard $12 / Pro $19 per seat per month billed annually; 3-seat minimum; 18% annual discount; customers joining on or after May 6, 2026 must buy a minimum monthly AI credit bucket at $0.01 per credit.** Verdict: **confirmed**. The minimum buckets are 1,000 credits on Basic, 2,000 on Standard and 3,000 on Pro (Enterprise custom). A separate monday.com "limitations" article lists different per-seat allowances (600/1,000/1,500), so monday's own pages conflict on the allowance structure. — https://monday.com/blog/updates/how-much-does-monday-com-cost/ ; https://monday.com/blog/ai-agents/monday-ai-credits/

10. **Salesforce Sales Cloud: Core $195 / Advanced $395 / Max $550 per user per month billed annually.** Verdict: **needs_nuance**. The prices are confirmed on Salesforce's pricing pages and its 2026 "simplified editions" announcement, but these are new 2026 bundled editions that include Slack, Tableau Next, Premier Success, Agentforce and Flex Credit allowances (500,000 on Core, 1 million on Advanced, 2.75 million on Max). They are not comparable to the legacy $25–$330 Essentials-to-Unlimited ladder and should not be read as a pure per-seat CRM price. — https://www.salesforce.com/news/stories/salesforce-simplifies-editions-2026/ ; https://www.salesforce.com/ap/sales/pricing/

11. **Notion: Business $20 per member/month; Business and Enterprise include 1,500 Standard and 500 Select AI credits per member per month.** Verdict: **confirmed**. Notion's help center confirms the two pools reset monthly, do not roll over and cannot be pooled across members; a footnote says the included amount "may vary depending on your plan and purchase arrangement". The $20 figure comes from a pricing-page snapshot that is over two years old; Notion's startups page repeats $20 paid annually. — https://www.notion.com/help/manage-your-ai-credits ; https://www.notion.com/pricing

12. **Intercom Fin: $0.99 per resolution; Fin Voice $1.99 per outcome.** Verdict: **confirmed**. Intercom now bills per "outcome" (a resolution is one outcome type, defined as no further help requested within 48 hours); procedure handoffs are also billed at $0.99; at most one Fin Voice outcome per call. — https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes ; https://www.intercom.com/help/en/articles/7837512-how-fin-pricing-works

13. **Growth Unhinged: 2025 report hybrid 27% to 41%, flat-rate 29% to 22%, seat-based 21% to 15%; 2026 survey 37% hybrid (up from 25%), 29% use AI credits and 33% plan to.** Verdict: **needs_nuance**. The 2025 figures are confirmed on the 2025 report page (survey April–May 2025, typical respondent $1–20M ARR). The 2026 figures are published in a separate 2026 report whose URL is https://www.growthunhinged.com/p/the-state-of-b2b-monetization-in-2026, not the "2025-state-of-saas-pricing-changes" URL cited in the notes; the 41% (2025) and 37% (2026) hybrid figures come from different samples and are not a time series. — https://www.growthunhinged.com/p/2025-state-of-b2b-monetization ; https://www.growthunhinged.com/p/the-state-of-b2b-monetization-in-2026

14. **CoStar public contracts: about $478/user/month (San Diego, 17 users), about $691/user/month (NYC Department of City Planning, 5 licences), Chicago $6,532 to $7,185.20 per month.** Verdict: **needs_nuance**. NYC: the City Record shows a March 4, 2026 DCP award of $41,440 for five one-year licences, which is $690.67 per licence per month, so $691 is confirmed from the primary record (earlier awards were $37,800 for six licences in Dec 2022 and $42,636 for six in Jan 2024, i.e. $525–$592/user/month, so the per-user rate has risen about 30% in three years). Chicago: the city's NCRB sole-source filing confirms Year 4 at $6,532/month and Year 5 (July 2025–July 2026) at $7,185.20/month ($86,222.40/yr). San Diego: the city's 2025–2026 agreement PDF lists 13 plus 3 authorized users (16, not 17) in the visible text and does not show a per-user fee, so "$478/user/month, 17 users" is unverified against the primary document. — https://a856-cityrecord.nyc.gov/RequestDetail/20260226016 ; https://www.chicago.gov/content/dam/city/depts/dps/SoleSource/NCRB2025/Costar%20Realty%20Information,%20Inc%20(DPD)%20-%20Software%20Licensing%20Subscription%20%20-%20No%20Emails.pdf ; https://www.sandiego.gov/sites/default/files/2026-04/20000157-26-p.pdf

### Supplementary spot checks (shorter)

- Autodesk Forma Site Design $85 monthly / $700 annually / $2,100 three years; AEC Collection $460 / $3,675 / $11,030: **confirmed**; the "$59/month" banner is unexplained on Autodesk's pages. — https://www.autodesk.com/products/forma-site-design/overview
- Microsoft 365 Copilot Business $18/user/month annual (originally $21); bundles $23.50 and $32.00: **confirmed**; standalone monthly is $25.20 and the $18 is a time-limited offer. — https://www.microsoft.com/en-us/copilot/pricing/business
- Salesforce Flex Credits $500 per 100,000; 20 credits ($0.10) per action; 100,000 free with Enterprise Edition+ via Foundations: **confirmed**; Voice actions use 30 credits; rate cards are versioned (latest seen 11.3.2026). — https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/ ; https://help.salesforce.com/s/articleView?id=004811240&language=en_US&type=1
- Smartsheet Pro $9 ($12 monthly, 1–10 members), Business $19 ($24), 3-member minimum: **confirmed**. — https://www.smartsheet.com/pricing
- Zapier Professional $19.99/mo annual (750 tasks), Team $69/mo (2,000 tasks, 25 users), overage 1.25x annual / 2.5x monthly: **confirmed**; pay-per-task is capped at 3x the plan limit. — https://zapier.com/pricing ; https://zapier.com/blog/what-is-a-task-in-zapier/
- Land id $7–$66.67 per user per month annual, $15–$79.99 monthly: **confirmed**; owner mailing-list exports are $0.09 per record and phone contact info is Pro-only. — https://id.land/pricing
- Archistar A$95 / A$345 / A$595 per month: **confirmed** on archistar.ai/pricing (prices include GST; annual A$79.17 / A$287.50 / A$495.83; extra users A$50/month each). — https://www.archistar.ai/pricing/
- Dealpath five-user minimum, no minimum deal volume: **confirmed**. — https://www.dealpath.com/plans/ ; https://www.dealpath.com/faq/
- Procore priced on Annual Construction Volume with unlimited users, storage and support; collaborators at no seat cost: **confirmed**; some Procore pages are over three years old. — https://www.procore.com/pricing ; https://www.procore.com/blog/deal-structures
- Placer.ai "$18,522 small city licence": **confirmed** as the City of Muskegon, MI renewal (list $22,750 less a $4,228 discount; prior years $16,800 then $17,640). Other cities found: Benicia CA $20,000, Rehoboth Beach DE $21,000. The $99,750–$125,686 and $12,000–$34,000 ranges remain third-party and unverified. — https://muskegon-mi.gov/documents/view/63/6552/
- High Alpha 2025: NRR hybrid 105% / subscription 102% / outcome 100% / consumption 99%; growth outcome 65% / hybrid 40% / subscription 34%; AI monetization 53/31/11/5%: **confirmed** on High Alpha's own blog posts (the full report is gated; sample sizes per model not visible). — https://www.highalpha.com/blog/how-saas-companies-are-monetizing-ai-and-5-predictions-for-2026 ; https://www.highalpha.com/blog/how-expansion-revenue-drives-sustainable-saas-growth
- Metronome 85% UBP adoption, 78% within five years, 77% of largest software companies: **confirmed** as Metronome's own January 2025 survey of 100 companies with Greyhound Capital; vendor-run, small sample. — https://metronome.com/state-of-usage-based-pricing-2025
- PricingSaaS credits 35 to 79 companies in 2025 (+126%): **confirmed** via the Growth Unhinged piece co-written with PricingSaaS's co-founder. — https://www.growthunhinged.com/p/2025-state-of-saas-pricing-changes
- Orb 91.3% usage-based, 3.8% outcome-based (ICONIQ 23%): **confirmed** as Orb's own published figures; billing-vendor data, no independent replication. — https://www.withorb.com/blog/ai-pricing-statistics
- Bessemer State of AI 2025 Supernovas ~25% gross margin vs Shooting Stars ~60%: **confirmed** on bvp.com. — https://www.bvp.com/atlas/the-state-of-ai-2025
- GitLab Dedicated "minimum of 500 Ultimate seats plus infrastructure and management fees": **unverified** beyond a ~2.5-year-old AWS Marketplace listing for GitLab Ultimate Self-Managed; GitLab's own pricing pages do not state a Dedicated seat minimum. — https://aws.amazon.com/marketplace/pp/prodview-si5mlpxc22ni2

### Claims that carry no URL or rest on cross-references only

- Q3 "Peer in-vertical examples" and Q4 "In-vertical precedents" / "Data pass-through precedents" cite "URLs as in Q1/Q3"; acceptable, but the TestFit add-on prices they repeat were not independently reproduced.
- Q6 "15–30% attributed to Gartner without a link" and Open questions "unlinked attributions to Gartner, Forrester or OpenView": no primary source exists for any single-tenant premium figure.
- Q2 OpenView 2023 "46% hybrid" and the "$29 SMB / $149 enterprise median seat price": not traceable to OpenView; secondary blogs only.
- Summary sentence "SOC 2 requests tend to appear around $20K–$50K ACV": a rule of thumb from compliance vendors, not survey data.

### Vendor marketing presented as fact (read as positioning, not evidence)

- Metronome (85% UBP), Orb (91.3% usage-based, 95% hybrid) and PricingSaaS/Growth Unhinged (credits trend) are all produced by companies that sell usage-based billing or pricing services; the numbers are confirmed as published but the framing favours their products.
- Caspio's "unlimited users" post and dispatchtickets' per-agent critique argue against per-seat pricing because their own products are priced that way.
- SOC 2 vendor claims ("clean SOC 2 Type II cuts a 6–12 week review to 1–2 weeks") and single-tenant premium ranges from Monetizely, Binadox and agenticaipricing.com are unsourced consultant/vendor assertions.
- growthfactor.ai's "$12,000 to $50,000–$72,000+" site-selection platform range is from a vendor in that category.
- Procore's "no hidden fees" and Intercom's "human-quality service" are marketing copy; only the pricing mechanics were verified.

### Claims to treat with caution

- Deepblocks AIM is marked "Coming November 2026" on its own site; do not cite its $99.99–$499.99 tiers as a live site-selection price without confirming general availability, and use ~2/14/25 cities, not 1/4/12.
- Salesforce Core/Advanced/Max are bundled 2026 editions with large Flex Credit allowances; do not use them as a per-seat CRM benchmark against the $9–$19 monday/Smartsheet ladder without saying so.
- Giraffe Teams: Giraffe's own pages show $1,500 and $2,250 per user per year; quote the range and note the 1–10 user EULA cap.
- ArcGIS Online Creator: use $550/yr (Esri US buy page); drop the $700 figure unless an Esri page is found.
- CoStar San Diego "$478/user/month, 17 users" is not supported by the city PDF text found (16 users visible, no per-user rate); NYC ($691) and Chicago ($7,185.20/month) are confirmed from primary records.
- Placer.ai: only the $18,522 Muskegon renewal is primary-sourced; the $99,750–$125,686 and $12,000–$34,000 ranges are third-party.
- GitLab Dedicated 500-seat minimum: single stale third-party listing; present as "reported", not as GitLab policy.
- Growth Unhinged 2026 figures: cite the 2026 report URL; the 41% and 37% hybrid numbers are different surveys, not a decline.
- TestFit add-on prices (+$150/+$170/+$100) and Parking Solver billing term (monthly vs annual) are unresolved; confirm on testfit.io before using them as the module-pricing benchmark in Implication 4.
- All usage-based and credits statistics (Metronome, Orb, PricingSaaS, High Alpha blog summaries) are vendor-published; they are consistent with each other but none is independently audited.
- Northspyre, Dealpath ACV, LightBox, Procore dollar bands, single-tenant premiums and SOC 2 / MSA thresholds remain third-party estimates; the notes already flag them [unverified] or [directional] and this pass found no primary source to upgrade any of them.
