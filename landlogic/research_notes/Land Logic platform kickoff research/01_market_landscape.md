# 01 — Market landscape: site selection, land acquisition, feasibility and development platforms (US)

Research date: 2026-12-27. Method: WebSearch only (WebFetch unavailable for vendor hosts); page content came back through the search tool, so quotes are as the search tool rendered them. Every claim carries its URL. Items marked **unverified** come from a single secondary source (aggregator, competitor comparison page, review-site listing) and should be checked before being quoted externally. Older material is dated inline.

## Summary

The US market for "find, screen, evaluate, entitle and build" software is crowded but deeply siloed by lifecycle stage and by buyer: parcel/ownership data (Regrid, LightBox, Reonomy/Altus, CoStar, Crexi) is sold mostly per seat or per record to brokers and investors; zoning/feasibility (Deepblocks, Zoneomics, Gridics, Symbium) is sold as data/API or cheap monthly tiers; generative test-fit (TestFit, Giraffe, Autodesk Forma, Archistar) is sold to developers and architects at $8k–$20k per year per org; retail location analytics (Placer.ai, Buxton, SiteSeer, Esri Business Analyst, GrowthFactor) is sold to corporate real estate teams at retailers, typically quote-based from ~$18k/yr; development/deal management (Northspyre, Dealpath) and permitting (PermitFlow, Pulley, Shovels) are the stages where the most 2025–2026 venture money landed ($54M Series B for PermitFlow, Dec 2025; $64M for Pulley, Nov 2026). No vendor found covers more than two or three stages credibly; the closest "arc" players are Pulley (permitting expanding backward into site selection and drawing review), Dealpath (sourcing through construction tracking for institutional investors), Giraffe (feasibility plus "orchestration layer" with an MCP-connected AI), and LightBox (data plus UrbanFootprint acquisition). AI shipped in 2025–2026 is mostly assistants and agents bolted onto existing data (Crexi AI Zoning Agent, Esri Business Analyst Assistant GA June 2026, Procore Helix Agent Builder, TestFit MCP connection add-on, GrowthFactor MCP), not natural-language-first products. AI-native entrants (Prophetic, Algoma, REplace, Aarden, Build, GrowthFactor, Pillar, Latapult, Buildability) are seed-to-Series-A, verticalised (data centers/energy, retail, homebuilders), and none targets the small broker/land-packager who sells "land potential" to a grocery chain, a bank and a storage operator at once. Industry surveys (Deloitte 2026/2027, JLL 2026) show most CRE firms still piloting rather than operating AI, and reviews show the recurring complaints are price, stale data, and no API/AI access — the gaps Land Logic can own.

## Findings

### KQ1 — Who are the current vendors by category, what do they do, who buys, pricing, ownership, 2025–2026 changes

#### Takeaway
Pricing is predominantly quote-based above ~$8k/yr; the only self-serve price points under $500/mo are Deepblocks, Zoneomics, Giraffe Core, Crexi Intelligence and TestFit Urban Planner/Parking Solver. Consolidation in 2025–2026: LightBox bought UrbanFootprint (June 2025); Shovels bought ReZone (Jan 2026); Cherre was reportedly acquired by RealPage (July 2026, unverified); Buxton is now part of Audiense.

#### Cited findings — Parcel / site search and land data

- **Regrid**: self-serve API plans are "billed monthly by parcel records returned with a fixed base price and per-record overage"; plans "start with 2,000 Parcel records per month plus additional per record pricing", with a separate tier above 10,000 records/month; bulk/white-label/Feature Service deliveries are negotiated with sales. No public 2026 dollar prices surfaced. — [Regrid plan options](https://support.regrid.com/reference/plan-options); [Regrid pricing](https://regrid.com/pricing)
- Regrid sells nationwide parcel data through the Esri partner ecosystem (Esri partner listing) and an Esri-oriented per-county data store; Dallas County, TX listing shows 843,460 parcels, last refresh 2026-06-24. — [Esri partner listing](https://www.esri.com/partners/regrid-a2T5x000008Dqf7EAC/regrid-nationwide-pa-a2d5x000005kKgdAAE); [Regrid Esri store, Dallas](https://app.regrid.com/store/esri/us/tx/dallas)
- Regrid published a 2025 end-of-year report (content not retrieved). — [Regrid 2025 EOY report PDF](https://regrid.com/hubfs/Regrid%202025%20EOY%20Report.pdf)
- **LightBox LandVision** is being rebranded "LightBox Vision" per LightBox's own campaign page. Pricing is sales-led; Software Advice and Capterra list a starting price of about $8,400/year with "pricing available on request" — **unverified listing figure**. — [LightBox Vision campaign page](https://go.lightboxre.com/ppc/lightboxvision); [Software Advice LandVision](https://www.softwareadvice.com/accounting/landvision-profile/); [Capterra LandVision](https://www.capterra.com/p/128401/LandVision/)
- LightBox (Aug 2025) positions LandVision for "early-stage diligence, covering zoning, risk, infrastructure, market signals, and ownership discovery" and says deal teams "are still toggling between static maps, third-party reports, and siloed systems." — [LightBox insight (staging host as returned by search)](https://lbrestaging.wpengine.com/insight/land-strategy-is-shifting-as-builder-developers-rethink-site-selection/)
- LightBox acquired UrbanFootprint (June 2025); founder/CEO Joe DiStefano joined LightBox. — [Mann Report, 24 Jun 2025](https://www.mannpublications.com/mannreport/2025/06/24/lightbox-acquires-urbanfootprint/)
- G2: "not enough reviews of LandVision for G2 to provide buying insight." — [G2 LandVision](https://www.g2.com/products/landvision/reviews)
- **Reonomy** (acquired by Altus Group, Nov 2021) markets "54M+ commercial properties" and "30M+ owner and contact records", data "refreshed weekly", saved searches. — [Altus Group / Reonomy](https://www.altusgroup.com/reonomy/); [Reonomy FAQ](https://www.reonomy.com/faq); [Reonomy Teams](https://www.reonomy.com/platform/teams)
- **Crexi**: Crexi Intelligence integrated Zoneomics zoning data ("more than 25,000 U.S. cities"), tenant rosters and traffic counts; Crexi AI is "a suite of embedded AI capabilities" including an "AI Zoning Agent & Overlays" that answers plain-language questions such as whether multifamily is allowed on a site, "live on the platform today, with access varying by plan." — [Crexi Intelligence zoning/tenant/traffic](https://www.crexi.com/blog/crexi-intelligence-zoning-tenant-traffic-data); [Crexi AI](https://www.crexi.com/ai); [Crexi zoning data](https://learn.crexi.com/crexi-zoning-data)
- Crexi Intelligence pricing reported as "$299 a month, or $269 a month billed yearly" (third-party comparison, 2026) — **unverified**. A third-party source dates "Crexi AI" (five embedded tools: OM generation, listing creation, bulk data enrichment, market reports, document extraction) to May 2026 — **unverified date**. — [MotionCRE Crexi alternatives](https://motioncre.com/resources/crexi-alternatives); [Forage.ai CRE data tools 2026](https://forage.ai/blog/commercial-real-estate-data-tools/)
- **CoStar / LoopNet / Land.com**: CoStar "doesn't publish a standard retail subscription price" and quotes per data needs, locations and authorized users. A 2026 guide says CoStar "does not publish a public API, and its terms of use bar exposing its products to outside AI tools", and "LoopNet ... has no data API" — **unverified, secondary**. Land.com (LandWatch, Land And Farm) is part of CoStar Group and sells membership to agents/landowners, no public prices. — [Landbase CoStar pricing](https://www.landbase.com/blog/costar-pricing); [CRE software agent-ready data guide](https://cresoftware.tech/guides/agent-ready-cre-data.html); [Land.com about](https://www.land.com/about-us/)
- CoStar's own newsroom piece describes how commercial property firms "actually use" AI (internal assistant for research team), not a subscriber-facing NL search. — [CoStar article](https://www.costar.com/article/558686913/everyones-talking-about-ai-but-heres-how-some-commercial-property-firms-actually-use-it)
- **Cherre**: a 2026 guide says "RealPage completed its acquisition of Cherre in July 2026" and that Cherre terms restrict use with third-party AI tools that move licensed data outside the licensed environment — **unverified, single secondary source**. — [CRE software agent-ready data guide](https://cresoftware.tech/guides/agent-ready-cre-data.html)
- **Land id** has a pricing page but no dollar figures surfaced; 7-day app-store trials. **LandGlide** mobile subscription "about $9.99/month" per a competitor's comparison page — **unverified**. — [Land id pricing](https://id.land/pricing); [Buildability vs LandGlide](https://buildability.us/vs/landglide/)

#### Cited findings — Zoning and feasibility

- **Deepblocks** homepage lists Site Selection and Feasibility Studies plans at "$99.99, $299.99, and $499.99 per month" for 1, 4 and 12 active cities; the newer DEV page lists the same prices with "about 2, 14, and 25 cities"; a Deal Flow product lists "AIM 2 at $499/mo and AIM 16 at $3,999/mo"; the AIM page was marked "Coming November 2026". Older third-party directories list a Pro tier at $2,000/mo (stale). — [Deepblocks](https://deepblocks.com/); [Deepblocks DEV](https://deepblocks.com/dev); [Deepblocks Deal Flow](https://deepblocks.com/deal-flow/); [Deepblocks AIM](https://deepblocks.com/aim); [aec+tech directory (stale)](https://www.aecplustech.com/tools/Deepblocks)
- **Zoneomics** API "Builder" plan: $284/month with 25,000 tiling calls, 250 point-based calls, 1,000 Zone Permits credits; overage "$1.00/1000 tiles; $1.50/API call; $0.40/credit"; zoning-search tiers "Essentials $92/Month; Advanced $279/Month; Enterprise Custom". Zoneomics said on 22 Dec 2025 that "Our pricing has now been restructured", so figures may predate the change. — [Zoneomics zoning data APIs pricing](https://www.zoneomics.com/pricing/zoning-data-apis); [Zoneomics zoning search pricing](https://www.zoneomics.com/pricing/zoning-search); [Zoneomics Dec 2025 release](https://www.zoneomics.com/blog/december-2025-release-2); [Zoneomics 2025 recap](https://www.zoneomics.com/blog/2025-recap-zoneomics-advancing-zoning-intelligence)
- **Gridics**: Zoning Data API ("proprietary parcel-level data"); developer plans page has a feature table without prices; October 2025 partnership with Cotality (formerly CoreLogic). — [Gridics developer plans](https://developer.gridics.com/plans); [CB Insights Gridics](https://www.cbinsights.com/company/gridics)
- **Symbium** (San Francisco) "provides permitting solutions within the building and construction industry"; total funding listed as $4M (aggregator); CEO Leila Banijamali wrote (Nov 2025) in favour of technology-agnostic automated-permitting legislation. No Symbium pricing found from Symbium. — [CB Insights Symbium](https://www.cbinsights.com/company/symbium); [Buildability vs Symbium](https://buildability.us/vs/symbium/)
- **Archistar** (Australia) began its US launch in Dallas, aiming to follow with "Florida, California, North Carolina, Arizona, and Virginia"; ran a pilot with the City of Austin (Sept 2023 press release); raised A$11m from NAB and AirTree (older). — [Dallas Innovates](https://dallasinnovates.com/australian-proptech-intelligence-platform-archistar-is-beginning-its-u-s-launch-in-dallas/); [PR Newswire Austin pilot, 2023](https://www.prnewswire.com/news-releases/archistar-announces-pilot-with-the-city-of-austin-to-accelerate-property-assessment-process-301933816.html); [Business News Australia](https://www.businessnewsaustralia.com/amp-html/articles/nab--airtree-and-more-back--11m-raise-for-proptech-archistar.html)

#### Cited findings — Generative test-fit

- **TestFit** pricing page: Site Solver "starting at $15,000 per year, billed annually", priced per organization with unlimited users; Site Solver Portfolio "starting at $20,000 per year" adding volume pricing, SSO and quarterly reviews; Urban Planner and Parking Solver are priced per user (Urban Planner listed at $100/month billed annually on an older page). A May 2026 pricing update page lists Site Solver "starting at $8000/year" — the two TestFit pages conflict; treat current pricing page as authoritative and confirm. — [TestFit pricing](https://www.testfit.io/pricing); [TestFit May 2026 pricing update](https://www.testfit.io/pricing-may-2026-updates); [TestFit sales](https://www.testfit.io/sales)
- TestFit raised a $20M Series A (July 2022, Parkway VC) for $22M total; no new priced round found for 2025–2026. An aggregator records an "MCP Connection add-on ($100/mo)" in an August 2026 pricing change — **unverified**. TestFit launched free platform access for cities at its 10-year mark. — [Architosh 2022](https://architosh.com/2022/07/testfit-announces-usd-20-million-funding-round); [PricingSaaS TestFit diff 2026W33](https://pricingsaas.com/companies/testfit/diffs/2026W33); [TestFit turns 10](https://www.testfit.io/news/testfit-celebrates-10-years-and-launches-free-platform-access-for-cities-ready-to-build-more-housing)
- **Giraffe** (Australia/US): self-serve Core "US$45 per month", Teams "US$1,500 per user per year", no contracts; a Developer page lists "$2,250 per user per year for businesses with 5 or fewer staff", "prototype sprints from $10k" over two weeks, enterprise with SSO, audit logs, SLA, custom apps; an industrial module at "$4,990 per seat" incl. 1-year subscription and 90 days onboarding; free two-week trial. Giraffe positions itself as "The Orchestration Layer for AI-Driven Real Estate" and published a post on connecting Claude to its feasibility engine. — [Giraffe pricing](https://www.giraffe.build/pricing/); [Giraffe self-serve](https://www.giraffe.build/self-serve/); [Giraffe industrial](https://www.giraffe.build/use-cases/industrial/); [Giraffe city planning](https://www.giraffe.build/city-planning); [Giraffe blog: Claude + feasibility engine](https://www.giraffe.build/blog/welcome-to-giraffe/)
- **Autodesk Forma**: Forma Build (AU page) "Starting at A$170/month", with "flexible user, project, and account-based pricing" and Autodesk Assistant included; US list pricing not found; G2 lists Docs $500/yr, BIM Collaborate $705/yr, Takeoff $1,250/yr, Build $1,625/yr (third-party, unverified). Forma's "Building Layout Explorer" is a generative AI capability generating floor-plan options from a massing model, experimental for US-stored data; Neural CAD features "roll out over time". A comparison blog says Forma's Revit integration is native and tight but "integration outside the Autodesk ecosystem is uneven"; Hypar "suits firms with a technologist or computational designer on staff"; TestFit is "focused on real-estate feasibility, with a narrower scope." — [Autodesk Forma Build details](https://www.autodesk.com/products/forma-build/product-details); [G2 Forma pricing](https://www.g2.com/products/autodesk-forma-formerly-autodesk-construction-cloud/pricing); [Autodesk News generative design AEC](https://adsknews.autodesk.com/en//tags/generative-design-aec); [Graitec Neural CAD in Forma](https://graitec.com/us/blog/neural-cad-generative-design-in-forma/); [PDP Spectra comparison](https://pdpspectra.com/blog/generative-design-architecture-tools)
- AEC Magazine argues Autodesk Assistant is becoming "a layer above Autodesk's applications" and that Autodesk may need to move "beyond the seat" to metered pricing (analysis, not announcement). — [AEC Magazine](https://aecmag.com/ai/autodesk-beyond-the-seat-the-meter/)
- **Skema**: no sourced findings retrieved (gap).

#### Cited findings — Retail and location analytics

- **Placer.ai**: raised $75M (July/Aug 2024) at ~$1.5B valuation, after a $100M Series C at $1B (Jan 2022); revenue reported at ~$100M (aggregator). No 2025–2026 round found. Site-selection product "ranks candidate sites by real visit volume, True Trade Area, and the demographics and psychographics of the people who already spend time nearby" with void analysis; Placer has an embeddable "Pi Panel" (Placer insights plus a Pi chat for any US place, host must be allow-listed, users need Placer accounts with Pi credits) and a Marketplace of datasets/apps; Feb 12, 2026 partnership with The Retail Strategy pairs Placer data with lease negotiation and site validation. — [TechCrunch Aug 2024](https://techcrunch.com/2024/08/05/placer-ai-boosts-valuation-to-1-5b-after-quietly-raising-another-75m); [Placer site selection](https://www.placer.ai/site-selection); [Placer Pi Panel docs](https://docs.placer.ai/embeddable-widgets/pi-panel); [Placer Marketplace](https://marketplace.placer.ai/); [Placer + TRS](https://www.placer.ai/anchor/articles/placer-ai-and-the-retail-strategy-partner-to-bridge-the-gap-between-location-analytics-and-deal-execution)
- **Buxton** is "now part of Audiense"; a competitor's blog says Buxton's public tiers "started around $18,000 a year before the pricing page was retired in mid-2026" — **unverified, competitor source**. — [Buxton guide](https://www.buxtonco.com/blog/the-complete-guide-to-retail-site-selection-software); [GrowthFactor blog](https://www.growthfactor.ai/resources/blog/retail-site-selection-software)
- **SiteSeer**: "Pricing upon request", free demo. **Tango** sells "Tango Transactions" site-selection; **Kalibrate** described as best for fuel/convenience networks; **SiteZeus** and **Intalytics** pricing not found. — [Capterra SiteSeer](https://www.capterra.com/p/164129/SiteSeer-Technologies/); [Tango blog](https://tangoanalytics.com/blog/retail-site-selection); [The Retail Exec list](https://theretailexec.com/tools/best-location-intelligence-software/)
- **Esri ArcGIS Business Analyst**: Web App listed at $1,100 per user per year on G2 (last updated Oct 2024, stale); Esri's own page directs to a representative. — [Esri BA buy page](https://www.esri.com/en-us/arcgis/products/arcgis-business-analyst/buy); [G2 BA pricing](https://g2.com/products/arcgis-business-analyst/pricing)
- **GrowthFactor** (Boston, founded 2023): $5.2M seed announced 23 Mar 2026 (Teamworthy Ventures and others); "$1M in recurring revenue, 30+ retail customers, and 5,500+ sites analyzed in six months"; product covers site scoring, revenue forecasting, cannibalization, deal management; Aug 2026 launched "Market Planning" AI analyst and "the first MCP integration in commercial real estate, connecting GrowthFactor to Claude, ChatGPT, and other AI clients." — [GrowthFactor seed round](https://growthfactor.ai/press/seed-round-2026); [GrowthFactor fact sheet](https://www.growthfactor.ai/press/fact-sheet)

#### Cited findings — Development and deal management

- **Northspyre**: $25M Series B (Feb 2022, CRV) for $32.5M total; no 2025–2026 round found. Pricing is "project-based" (self-described), annual contracts, sales-led. Launched **Northspyre Deal** (Jan 2026) for sourcing-through-close deal management with a free tier: $0 "Forever", up to 20 deals, 10 active pro formas, 250 contacts, 2 asset classes; Pro price not shown. Also "Northspyre AI" and an Enterprise Edition. — [The Real Deal 2022](https://therealdeal.com/2022/02/15/northspyre-project-management-tool-for-developers-raises-25m); [Northspyre pricing](https://www.northspyre.com/pricing); [Northspyre Deal](https://getdeal.northspyre.com/); [Introducing Northspyre Deal](https://www.northspyre.com/blog/introducing-northspyre-deal); [Northspyre 2025 year in review](https://www.northspyre.com/blog/northspyre-2025-year-in-review); [Northspyre AI](https://www.northspyre.com/blog/revolutionizing-real-estate-development-introducing-northspyre-ai-more)
- **Dealpath**: $43M Series C (Aug 2022, Morgan Stanley Expansion Capital; Blackstone, Nasdaq Ventures, JLL, 8VC participated); Blackstone strategic minority investment Feb 2020. 2025: "more than 300 institutional clients, including Blackstone, Brookfield, MetLife, Nuveen and Starwood"; "over 50 new clients" added in 2025; March 2025 partnership with CBRE Capital Markets on Dealpath Connect. Development product spans "source sites, manage underwriting and due diligence, track construction milestones." — [BusinessWire Series C](https://www.businesswire.com/news/home/20220822005545/en); [GlobeNewswire Jan 2026](https://www.globenewswire.com/news-release/2026/01/13/3217991/0/en/Dealpath-Caps-Record-2025-with-Industry-Leading-Growth-Blue-Chip-Client-Expansion-and-Accelerated-AI-Innovation.html); [BusinessWire CBRE partnership](https://www.businesswire.com/news/home/20250304905266/en); [Dealpath development](https://www.dealpath.com/development/)
- **Juniper Square**: "$371M over 9 rounds", latest "Series D - III on September 5, 2025" (CB Insights); it is fund administration/investor management, not site selection. — [CB Insights Juniper Square](https://www.cbinsights.com/company/juniper-square/financials)

#### Cited findings — Permitting

- **PermitFlow**: $54M Series B (Dec 2025) led by Accel with Kleiner Perkins, Felicis, Initialized, Altos, Y Combinator; ~$91M total. — [PermitFlow Series B](https://www.permitflow.com/blog/permitflow-series-b); [Built In, 3 Dec 2025](https://builtin.com/articles/ai-construction-platform-permitflow-secures-54m-series-b-20251203)
- **Pulley** (permitting; $4.4M seed June 2022): announced $64M on 18 Nov 2026 — $41M Series B led by Jump Capital (Catalyst Investors participating) plus $23M Series A led by CRV and Susa; "fivefold year-over-year" ARR growth; plans to add "site selection help and AI-assisted drawing review" for earlier development stages; described as "a development system that moves projects from concept to construction." Do not confuse with the cap-table company Pulley. — [Morningstar/BusinessWire 18 Nov 2026](https://www.morningstar.com/news/business-wire/20261118446586/pulley-raises-64m-to-accelerate-every-phase-of-real-estate-development); [Descubre.vc](https://www.descubre.vc/en/news/pulley-raises-64m-across-series-a-and-b-to-speed-construction-permitting-with-ai-2026-11-20); [Pulse 2.0](https://pulse2.com/pulley-raises-64-million-to-accelerate-real-estate-development/); [TechCrunch 2022 seed](https://techcrunch.com/2022/06/02/pulley-raises-4-4m-seed-to-shorten-the-construction-permitting-process-from-months-to-days-with-its-software)
- **Shovels** (Lafayette, CA, founded 2022): $5M seed led by Base10 Partners (June 2025; CB Insights dates it Jan 17, 2025 — conflict); extracts permit data across "more than 20,000 jurisdictions"; company-cited "130M+ permits, 2.3M+ contractors"; Jan 2026 acquired ReZone to add local-government intelligence. — [Commercial Observer, Jun 2025](https://commercialobserver.com/2025/06/shovels-proptech-permits/); [CB Insights Shovels](https://www.cbinsights.com/company/shovels/financials); [yespress Shovels](https://yespress.io/shovels)

#### Cited findings — Construction

- **Procore** (Groundbreak, 15 Oct 2025): Helix "intelligence layer"; Agent Builder in open beta ("create agents from scratch using natural language prompts"); pre-built agents (e.g. RFI Creation Agent); Developer Studio for cross-platform agents via "Model Context Protocols (MCPs), third-party integrations, and APIs"; some items "coming soon". — [BusinessWire Procore Groundbreak 2025](https://www.businesswire.com/news/home/20251015796723/en); [ENR](https://www.enr.com/articles/61650-procore-groundbreak-2025-marks-leadership-shift-ai-push)
- **Autodesk Construction Cloud / Forma Build**: see Forma above; Autodesk Assistant "coming to Revit, AutoCAD, and Civil 3D" and able to "orchestrate actions across our products." — [Autodesk Forma Build details](https://www.autodesk.com/products/forma-build/product-details); [AEC Magazine](https://aecmag.com/ai/autodesk-beyond-the-seat-the-meter/)

#### Inferences
- The $8k–$20k/yr-per-org band (TestFit, LandVision, Buxton) is the de-facto "small professional team" price ceiling; under $500/mo self-serve exists only for data/zoning slices. A land packager with 3–5 staff currently needs 4–6 subscriptions to cover the arc.
- Dollars in 2025–2026 moved to permitting and development ops (PermitFlow, Pulley) and to vertical AI-natives, not to generic parcel search, suggesting investors see the data layer as commoditised and the workflow layer as the prize.

#### Gaps
- No public prices for Regrid bulk, LightBox, Reonomy, CoStar, Placer.ai, SiteZeus, Intalytics, Kalibrate, Gridics API, Symbium, Northspyre Deal Pro, Dealpath. Skema and Hypar pricing/funding not retrieved. Cherre/RealPage acquisition rests on one secondary source.

### KQ2 — Who covers more than two lifecycle stages end to end, how do they stitch, where do spreadsheets persist

#### Takeaway
No vendor credibly covers search-to-delivery. Stitching is done by acquisition (LightBox+UrbanFootprint; Shovels+ReZone), by data partnership (Crexi+Zoneomics; Gridics+Cotality; Placer Marketplace; Regrid via Esri), and increasingly by MCP/API "orchestration" (Giraffe, GrowthFactor, TestFit, Procore). Vendors themselves describe spreadsheets and siloed systems as the status quo they replace.

#### Cited findings
- Pulley frames itself as "a development system that moves projects from concept to construction" and is using its $64M to move from permitting into "site selection help and AI-assisted drawing review." — [Descubre.vc](https://www.descubre.vc/en/news/pulley-raises-64m-across-series-a-and-b-to-speed-construction-permitting-with-ai-2026-11-20); [Pulse 2.0](https://pulse2.com/pulley-raises-64-million-to-accelerate-real-estate-development/)
- Dealpath Development: "source sites, manage underwriting and due diligence, track construction milestones" in one platform; Dealpath integrated with Yardi and MRI (older Bisnow report). — [Dealpath development](https://www.dealpath.com/development/); [Bisnow Yardi/MRI integration](https://www.bisnow.com/news/national/technology/exclusive-dealpath-creates-more-seamless-experience-for-users-with-new-yardi-mri-software-integrations-88755)
- Northspyre now spans deal (Northspyre Deal, Jan 2026) through development project delivery (cost/invoice management), with an Enterprise Edition. — [Introducing Northspyre Deal](https://www.northspyre.com/blog/introducing-northspyre-deal); [Northspyre Enterprise Edition](https://www.northspyre.com/blog/northspyre-introduces-enterprise-edition-elevating-real-estate-development-management-for-larger-teams)
- Giraffe markets itself as "The Orchestration Layer for AI-Driven Real Estate" and sells enterprise "custom apps and workflows, bespoke datasets". — [Giraffe city planning](https://www.giraffe.build/city-planning); [Giraffe pricing](https://www.giraffe.build/pricing/)
- Sitetracker pitches tracking "zoning, utilities, and land feasibility—in one central system instead of division spreadsheets"; Pillar positions as "an all-in-one land acquisition platform replacing the patchwork of GIS tools, spreadsheets and public records databases land teams currently use"; Felt lets teams screen parcels and "pull in spreadsheets as a data source". — [Sitetracker real estate](https://www.sitetracker.com/industries/real-estate/); [Pillar](https://www.pillar.codes/); [Felt real estate](https://felt.com/industries/real-estate)
- A 2026 comparison says most land teams "use some combination of land acquisition software for sourcing, zoning analysis software for what a parcel allows, and a parcel data platform for underlying records" (examples Regrid, Deepblocks, Algoma). — [Archiwise land acquisition software compared 2026](https://archiwise.ai/blog/best-land-acquisition-software-6-platforms-compared-2026/)
- LightBox (Aug 2025): deal teams "still toggling between static maps, third-party reports, and siloed systems." — [LightBox insight](https://lbrestaging.wpengine.com/insight/land-strategy-is-shifting-as-builder-developers-rethink-site-selection/)
- Procore Developer Studio stitches via MCP, integrations and APIs; GrowthFactor claims "the first MCP integration in commercial real estate"; TestFit lists an MCP Connection add-on (aggregator). — [BusinessWire Procore](https://www.businesswire.com/news/home/20251015796723/en); [GrowthFactor fact sheet](https://www.growthfactor.ai/press/fact-sheet); [PricingSaaS TestFit](https://pricingsaas.com/companies/testfit/diffs/2026W33)

#### Inferences
- Stage hand-offs (screen → feasibility → entitlement → permit → build) are where PowerPoint/Excel live, because each vendor's export is a PDF report or CSV rather than a shared project object. A project-management spine that carries the parcel, the test-fit, the entitlement record and the permit as one object is the unclaimed layer.

#### Gaps
- No first-hand practitioner (Reddit/LinkedIn) quotes on spreadsheet fallback were retrievable through search; evidence is vendor framing plus aggregator articles.

### KQ3 — Who serves brokers/land packagers vs developers vs corporate real estate teams (retail, banks, self-storage)

#### Takeaway
Brokers get listing/ownership data (CoStar/LoopNet, Crexi, Reonomy, Land.com); developers get feasibility and project ops (TestFit, Giraffe, Deepblocks, Northspyre, Dealpath, Pulley); corporate retail teams get location analytics (Placer, Buxton, SiteSeer, Esri BA, GrowthFactor). No product found is built for a small broker who packages land for several corporate buyer types at once.

#### Cited findings
- Reonomy sells teams access to owner/contact records for prospecting (broker/investor use). — [Reonomy Teams](https://www.reonomy.com/platform/teams)
- Land.com network membership is "sold to professionals" (agents and landowners). — [Land.com about](https://www.land.com/about-us/)
- Crexi listings show zoning "only with an Intelligence upgrade" and deeper zoning reports via Zoneomics — a broker-facing paywall for feasibility data. — [Crexi zoning data](https://learn.crexi.com/crexi-zoning-data)
- TestFit Site Solver is "priced per organization with unlimited users" at $15,000/yr — a developer/architecture-firm model. — [TestFit pricing](https://www.testfit.io/pricing)
- Latapult is "marketed to homebuilders and land developers"; Pillar to "land teams". — [Latapult site selection](https://latapult.com/industries/site-selection/); [Pillar](https://www.pillar.codes/)
- Dealpath serves "institutional clients, including Blackstone, Brookfield, MetLife, Nuveen" (investors/lenders). — [GlobeNewswire Jan 2026](https://www.globenewswire.com/news-release/2026/01/13/3217991/0/en/Dealpath-Caps-Record-2025-with-Industry-Leading-Growth-Blue-Chip-Client-Expansion-and-Accelerated-AI-Innovation.html)
- GrowthFactor targets "multi-unit retail brands", with pages for site-selection teams, real estate directors/VPs, CFOs and C-suite. — [GrowthFactor for site selection teams](https://growthfactor.ai/solutions/for-real-estate-teams/for-site-selection-teams); [GrowthFactor fact sheet](https://www.growthfactor.ai/press/fact-sheet)
- Placer.ai sells to retail, CRE and healthcare; its Feb 2026 TRS partnership bridges "location analytics and deal execution" through an outsourced real estate firm — evidence that retailers buy analytics plus services, not just software. — [Placer CRE](https://www.placer.ai/solutions/cre); [Placer + TRS](https://www.placer.ai/anchor/articles/placer-ai-and-the-retail-strategy-partner-to-bridge-the-gap-between-location-analytics-and-deal-execution)
- Kalibrate is positioned for "Fuel retailers and convenience store networks." — [The Retail Exec](https://theretailexec.com/tools/best-location-intelligence-software/)

#### Inferences
- The founder's first prospect (packaging land for Food Lion, banks, self-storage) sits between the broker tools (which lack feasibility/test-fit) and the retailer tools (which assume the buyer is the retailer). A "buyer-profile" abstraction — one parcel scored against a grocer's, a bank branch's and a storage operator's criteria — is not something any vendor above advertises.

#### Gaps
- No vendor found that publishes bank-branch or self-storage specific site-selection templates; this needs direct discovery with the prospect.

### KQ4 — What AI features shipped 2025–2026 and how are they received

#### Takeaway
2025–2026 AI shipments are assistants/agents layered on existing data (Esri BA Assistant GA June 2026; Crexi AI Zoning Agent; Procore Helix Agent Builder; Autodesk Assistant; Placer Pi; Northspyre AI; Giraffe/GrowthFactor/TestFit MCP). Independent reception data is thin; Esri documents that its assistant "does not consume credits" and gates it behind admin enablement.

#### Cited findings
- Esri Business Analyst Assistant: beta June 2024 → preview June 2025 → general availability June 2026 in BA Web App; beta in BA Enterprise (Nov 2026) once enabled by an org administrator; "using the Business Analyst assistant or enabling semantic search does not consume credits"; Esri transparency card lists assistant v1.2 (July 2025). — [Esri blog BA Assistant beta in Enterprise, Nov 2026](https://www.esri.com/arcgis-blog/products/bus-analyst/announcements/introducing-business-analyst-assistant-beta-in-arcgis-business-analyst-enterprise-november-2026); [Esri doc: AI in BA](https://doc.esri.com/en/arcgis-business-analyst/latest/web/understand-business-analyst-assistant.html); [Esri BA assistant transparency card](https://content.esri.com/resources/enterprisegis/card_ba_assistant.pdf); [What's new in AI assistants Oct 2025](https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-october-2025); [What's new in AI assistants June 2026](https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-june-2026)
- A UC ANR note observes an Esri semantic-search failure mode: "food desert" yielding "prepared desserts" (reception signal, date not confirmed). — [UC ANR](https://ucanr.edu/node/160008)
- Crexi AI Zoning Agent returns "a direct, source-backed answer" to plain-language zoning questions; Crexi describes AI tools for investors (Research, Enrich). — [Crexi AI](https://www.crexi.com/ai); [Crexi AI tools for investors](https://www.crexi.com/blog/crexi-ai-tools-for-investors)
- Procore Helix: Agent Builder open beta, RFI agents, schedule-impact suggestions, Developer Studio with MCP. — [BusinessWire Procore](https://www.businesswire.com/news/home/20251015796723/en)
- Autodesk Assistant uses "natural language prompts" and can "orchestrate actions across our products"; Forma Building Layout Explorer is experimental. — [AEC Magazine](https://aecmag.com/ai/autodesk-beyond-the-seat-the-meter/); [Autodesk News](https://adsknews.autodesk.com/en//tags/generative-design-aec)
- Placer Pi Panel: embeddable chat per place, US-only, host allow-list, Pi credits. — [Placer Pi Panel docs](https://docs.placer.ai/embeddable-widgets/pi-panel)
- Northspyre introduced "Northspyre AI" (blog) and Dealpath reports "accelerated AI innovation" in 2025 (press release; feature detail not retrieved). — [Northspyre AI](https://www.northspyre.com/blog/revolutionizing-real-estate-development-introducing-northspyre-ai-more); [Dealpath Jan 2026](https://www.globenewswire.com/news-release/2026/01/13/3217991/0/en/Dealpath-Caps-Record-2025-with-Industry-Leading-Growth-Blue-Chip-Client-Expansion-and-Accelerated-AI-Innovation.html)
- Giraffe blog: "What Happens When You Give Claude AI a Real Estate Feasibility Engine"; GrowthFactor MCP to Claude/ChatGPT (Aug 2026). — [Giraffe blog](https://www.giraffe.build/blog/welcome-to-giraffe/); [GrowthFactor fact sheet](https://www.growthfactor.ai/press/fact-sheet)
- Adoption context: Deloitte 2026 outlook (850+ executives, 13 countries) — "enthusiasm regarding AI implementation across CRE companies is cooling compared to last year", "data quality remains a key obstacle"; Deloitte 2027 coverage: "92 percent ... researching or piloting AI solutions, while just 8 percent report having integrated AI"; JLL 2026: "AI pilot fatigue will emerge", 42% past pilot stage but only 15% progressed on AI-driven organisational change. — [Deloitte 2026 CRE outlook](https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook/2026.html); [CommercialSearch CDO Stack 2026 AI outlook](https://www.commercialsearch.com/news/cdo-stack-2026-ai-outlook-for-cre/); [JLL global real estate outlook](https://www.jll.com/en-us/insights/market-outlook/global-real-estate)

#### Inferences
- Incumbent AI is "ask the data a question"; none of the sources describe an AI that runs the workflow (open a portfolio, screen 40 parcels, run test-fits, draft the buyer deck) for a non-technical user. The gating (admin enablement, credits, allow-lists) also signals enterprise caution Land Logic must design for (audit, opt-in, no data egress).

#### Gaps
- No G2/Capterra reviews specifically rating these AI features were found; reception is inferred from vendor caveats and industry surveys.

### KQ5 — AI-native entrants 2024–2026 and what they raised

#### Takeaway
A dozen AI-native entrants exist, all seed-to-early-A, each verticalised: energy/data-center land (Aarden $8M Nov 2026; REplace $2.1M May 2025; Build $8.5M June 2026), homebuilder land acquisition (Prophetic, undisclosed seed Apr 2025), feasibility-from-address (Algoma $2.3M), retail (GrowthFactor $5.2M Mar 2026), permit data (Shovels $5M 2025), plus bootstrapped/unknown-funding tools (Pillar, Latapult, Buildability, Felt-for-real-estate).

#### Cited findings
- **Aarden** (Seattle): $8M led by Overture Ventures with Madrona and Propeller, 17 Nov 2026; total $12M; "hundreds of distinct land attributes with historical market pricing records"; aimed at energy and data-center land. — [GeekWire](https://geekwire.com/2026/seattle-startup-aarden-raises-8m-to-help-landowners-navigate-the-ai-and-energy-building-boom); [TechStartups](https://techstartups.com/2026/11/17/aarden-raises-8m-to-build-smarter-land-markets-for-ai-buildout-and-energy-projects/)
- **Build** (NY/UK): $8.5M seed led by Index Ventures (June 2026), automates data-centre site sourcing and diligence, sold "as a service rather than software." — [The Next Web](https://thenextweb.com/news/build-8-5m-agentic-real-estate-ai-infrastructure)
- **REplace** (Israel): $2.1M seed (May 2025) for renewable/data-center site selection. — [TechStartups, 29 May 2025](https://techstartups.com/2025/05/29/replace-raises-2-1m-to-accelerate-clean-energy-projects-with-ai-powered-site-intelligence/)
- **Prophetic** (Portland, OR): undisclosed seed led by Entrada Ventures with SilverCircle and Progression Fund (2 Apr 2025); features "city and county zoning data, real estate development due diligence, property records data, automatic real estate development site plans" and landowner outreach; planned expansion into states such as Tennessee and Maryland. — [Silicon Florist, 2 Apr 2025](https://siliconflorist.com/2025/04/02/prophetic-raises-a-round/); [Pulse 2.0](https://pulse2.com/prophetic-seed-funding-raised-for-real-estate-development-opportunity-analysis/); [HousingWire sponsored: AI-native land acquisition](https://www.housingwire.com/articles/ai-native-land-acquisition/)
- **Algoma**: $2.3M seed led by Zacua Ventures with SOSV, Iron Prairie, DOMiNO, Compose VC (HAX program); "turns a site address into a feasibility analysis" (zoning, market, massing, unit mix, pro forma). — [PropTech Connect](https://proptechconnect.com/algoma-raises-2-3m-seed-round-to-become-the-ai-engine-behind-every-real-estate-deal/); [HAX](https://hax.co/tx_category/enterprise-software/)
- **GrowthFactor**: $5.2M seed, 23 Mar 2026 (see KQ1). — [GrowthFactor seed](https://growthfactor.ai/press/seed-round-2026)
- **Shovels**: $5M seed, Base10, 2025 (see KQ1). — [Commercial Observer](https://commercialobserver.com/2025/06/shovels-proptech-permits/)
- **Pillar**, **Latapult** (nationwide parcels + "250+ GIS data layers"), **Buildability** ("AI Property Intelligence", $249–$1,083/month per its own comparison pages): funding not found. — [Pillar](https://www.pillar.codes/); [Latapult](https://latapult.com/industries/site-selection/); [Buildability vs Symbium](https://buildability.us/vs/symbium/)
- **Epum** (Amsterdam, 2024): $1.6M pre-seed for zoning/planning data — outside US. — [Tech.eu](https://tech.eu/2024/07/29/real-estate-startup-epum-raises-16m-for-urban-zoning-and-planning-data-platform/)

#### Inferences
- Capital is chasing data-center/energy land (Aarden, Build, REplace) and homebuilder land (Prophetic) — not the retail/bank/storage "commercial outparcel" segment the founder's first prospect works in. That segment is contested only by analytics incumbents (Placer, Buxton) and GrowthFactor.

#### Gaps
- Round sizes for Prophetic, Pillar, Latapult, Buildability not disclosed/found.

### KQ6 — Esri ecosystem position and how partners build on it

#### Takeaway
Esri sells capability by user type (Professional Plus at the top, ~$4,200/yr list on an Esri page ~18 months old) and bundles ArcGIS Urban into Professional Plus since June 2025; Business Analyst is a separate product with an AI assistant (GA June 2026); partners (Regrid, Placer.ai, Archistar, Symetri) distribute data/apps through the Esri Partner Network, ArcGIS Marketplace and Esri-oriented data stores; state MPAs (NC, TX, IN) publish contract price lists.

#### Cited findings
- ArcGIS Urban "now comes bundled with the Professional Plus user type, effective with the June 2025 ArcGIS Online update ... no longer sold as an add-on, and the ArcGIS Urban Suite will no longer be offered." — [Esri support: ArcGIS Urban sales update](https://support.esri.com/en-us/knowledge-base/product-sales-update-arcgis-urban-000035058); [ArcGIS Urban buy](https://esri.com/en-us/arcgis/products/arcgis-urban/buy)
- Professional Plus bundles "ArcGIS Pro Advanced with the popular Pro extensions", sits at the top of six user types; listed at "$4,200/yr" on an Esri Pro-extensions page (~18 months old). — [ArcGIS Pro extensions pricing](https://www.esri.com/en-us/arcgis/products/arcgis-pro-extensions/buy); [ArcGIS Online buy](https://www.esri.com/en-us/arcgis/products/arcgis-online/buy)
- Esri Partner Network blog explains Professional Plus "replaces and expands the capabilities of GIS Professional Advanced." — [Esri Community EPN blog](https://community.esri.com/t5/esri-partner-network-blog/exploring-new-user-types-for-arcgis-and-supporting/ba-p/1516781)
- Site Scan for ArcGIS (drone): Texas DIR price list shows a single-operator USA-hosted annual subscription at $5,150 and single-access at $515 (government contract, ~1 year old). North Carolina publishes its own Esri MPA pricing document. — [Texas DIR Esri price list PDF](https://www.esri.com/content/dam/esrisites/en-us/media/pdf/texas-dir-mpa-price-list.pdf); [NC DIT Esri MPA pricing](https://it.nc.gov/documents/it-contracts/esri-mpa-pricing/open)
- Business Analyst pricing: Web App, Desktop, Enterprise options; US buyers directed to a representative; AWS Marketplace listing exists. — [Esri BA buy](https://www.esri.com/en-us/arcgis/products/arcgis-business-analyst/buy); [AWS Marketplace BA](https://aws.amazon.com/marketplace/pp/B0B1JTPQTT)
- BA Enterprise 12.2 (Nov 2026) release notes and the BA Assistant beta in Enterprise show Esri's on-prem/enterprise path for AI. — [What's new BA Enterprise 12.2](https://www.esri.com/arcgis-blog/products/bus-analyst/announcements/whats-new-in-arcgis-business-analyst-enterprise-12-2-november-2026)
- Regrid is an Esri partner selling nationwide parcels into ArcGIS; Symetri is listed as an Esri partner; an ArcGIS Marketplace listing surfaced in the Archistar/UrbanFootprint search (product not confirmed). — [Esri partner: Regrid](https://www.esri.com/partners/regrid-a2T5x000008Dqf7EAC/regrid-nationwide-pa-a2d5x000005kKgdAAE); [Esri partner: Symetri](https://www.esri.com/partners/symetri-a2Tf2000006aaogEAA); [ArcGIS Marketplace listing](https://www.esri.com/en-us/arcgis-marketplace/listing/products/2823473c815f49279343027a346933e3)
- Esri's own AI assistant on esri.com (beta) and ArcNews coverage of AI assistants in ArcGIS. — [Esri AI assistant](https://www.esri.com/en-us/ai-assistant); [ArcNews](https://www.esri.com/about/newsroom/arcnews/ai-assistants-in-arcgis-provide-practical-help-and-give-useful-results)

#### Inferences
- For Land Logic's segment 3 (large enterprise, security review, possibly dedicated deployment), many targets already hold ArcGIS Online/Enterprise and BA licences; building Land Logic so it can read/write ArcGIS Online items and Feature Services (and optionally be listed on ArcGIS Marketplace) is a cheaper enterprise on-ramp than replacing GIS. For segment 1, Esri list pricing ($4,200/yr Professional Plus; BA ~$1,100/user/yr stale) is itself the price ceiling Land Logic must beat.

#### Gaps
- Esri Partner Network tier structure, fees and discount terms were not retrievable via search; Site Scan current list price not found.

### KQ7 — Recurring complaints and gaps in reviews

#### Takeaway
Across G2/Capterra the repeating complaints are: price (CoStar "ridiculously expensive", Reonomy "far too expensive"), stale or incomplete data (CoStar "wishes the software would update more rapidly"; LoopNet outdated listings; Reonomy classification gaps), usability friction (address-only search, field mismatches on export, session drops), and sparse review coverage for niche tools (LandVision). Reddit threads were not retrievable via the search tool.

#### Cited findings
- G2 LoopNet reviewer: CoStar salespeople "tell you there is nothing they can do but sell you the ridiculously expensive CoStar subscription services"; LoopNet broker reports "a couple outdated listings." — [G2 LoopNet reviews p6](https://www.g2.com/products/loopnet/reviews?page=6)
- Capterra Reonomy: review titled "Great software, far too expensive"; "can't always get the full picture ... due to classification issues"; "since Reonomy goes by addresses, it's sometimes hard to find the property name"; telephone fields "don't always match when data is moved into another tool"; "the software will kick me off at times"; others call it "good especially for the price." — [Capterra Reonomy reviews](https://capterra.com/p/208413/Reonomy/reviews/); [G2 Reonomy reviews](https://www.g2.com/products/Reonomy/reviews)
- Capterra CoStar Real Estate Manager user "wishes the software would update more rapidly." — [Capterra CoStar REM reviews p2](https://www.capterra.com/p/135049/CoStar-Real-Estate-Manager/reviews/?page=2)
- G2: not enough LandVision reviews to provide buying insight. — [G2 LandVision](https://www.g2.com/products/landvision/reviews)
- Data-access/AI constraint: CoStar and Cherre terms reportedly bar use with outside AI tools; LoopNet has no API (secondary, unverified). — [CRE software agent-ready data guide](https://cresoftware.tech/guides/agent-ready-cre-data.html)
- Esri semantic search mis-hit example ("food desert" → "prepared desserts"). — [UC ANR](https://ucanr.edu/node/160008)
- Industry-level complaint: data quality is "a key obstacle" to AI (Deloitte 2026). — [Deloitte 2026 CRE outlook](https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook/2026.html)

#### Inferences
- The incumbents' licensing posture (no API, no third-party AI) is a moat for them but a gap for buyers; Land Logic can position on "bring your own data, open APIs, AI allowed by contract" while sourcing parcel/zoning from vendors that do allow it (Regrid, Zoneomics, Gridics, Shovels, Placer Marketplace).

#### Gaps
- No Reddit r/CommercialRealEstate or r/RealEstateDevelopment threads surfaced; LinkedIn commentary not retrievable. Recommend a manual pass by the team.

## Numbers and prices

| Item | Value | As-of date | URL |
|---|---|---|---|
| Regrid self-serve API entry tier | "start with 2,000 Parcel records per month plus additional per record pricing"; separate tier >10,000/mo | undated support page, retrieved 2026-12-27 | https://support.regrid.com/reference/plan-options |
| Regrid Dallas County parcels | 843,460 parcels; refresh 2026-06-24 | 2026-06-24 | https://app.regrid.com/store/esri/us/tx/dallas |
| LightBox LandVision starting price (third-party, unverified) | ~$8,400/year, "pricing available on request" | listing pages, 2026 | https://www.softwareadvice.com/accounting/landvision-profile/ |
| LightBox acquires UrbanFootprint | announced | 2025-06-24 | https://www.mannpublications.com/mannreport/2025/06/24/lightbox-acquires-urbanfootprint/ |
| Reonomy coverage | 54M+ commercial properties; 30M+ owner/contact records; weekly refresh | vendor pages, retrieved 2026-12-27 | https://www.altusgroup.com/reonomy/ |
| Crexi Intelligence price (third-party, unverified) | $299/mo or $269/mo billed yearly | 2026 | https://motioncre.com/resources/crexi-alternatives |
| Zoneomics coverage via Crexi | "more than 25,000 U.S. cities" | ~May 2026 (post ~7 months old) | https://www.crexi.com/blog/crexi-intelligence-zoning-tenant-traffic-data |
| Deepblocks Site Selection / Feasibility plans | $99.99 / $299.99 / $499.99 per month for 1 / 4 / 12 active cities (homepage); DEV page ~2 / 14 / 25 cities | retrieved 2026-12-27 | https://deepblocks.com/ ; https://deepblocks.com/dev |
| Deepblocks Deal Flow | AIM 2 $499/mo; AIM 16 $3,999/mo | retrieved 2026-12-27 | https://deepblocks.com/deal-flow/ |
| Zoneomics API Builder plan | $284/month; 25,000 tiling calls; 250 point calls; 1,000 Zone Permits credits; overage $1.00/1000 tiles, $1.50/API call, $0.40/credit | page retrieved 2026-12-27; pricing "restructured" 2025-12-22 | https://www.zoneomics.com/pricing/zoning-data-apis |
| Zoneomics zoning search | Essentials $92/mo; Advanced $279/mo; Enterprise custom | retrieved 2026-12-27 | https://www.zoneomics.com/pricing/zoning-search |
| TestFit Site Solver | starting at $15,000/yr, per organization, unlimited users | pricing page retrieved 2026-12-27 | https://www.testfit.io/pricing |
| TestFit Site Solver Portfolio | starting at $20,000/yr | pricing page retrieved 2026-12-27 | https://www.testfit.io/pricing |
| TestFit Site Solver (conflicting TestFit page) | starting at $8,000/yr | May 2026 update page | https://www.testfit.io/pricing-may-2026-updates |
| TestFit Urban Planner | $100/month billed annually (older page) | undated | https://www.testfit.io/pricing |
| TestFit MCP Connection add-on (aggregator, unverified) | $100/mo | Aug 2026 | https://pricingsaas.com/companies/testfit/diffs/2026W33 |
| TestFit funding | $20M Series A, Parkway VC; $22M total | 2022-07 | https://architosh.com/2022/07/testfit-announces-usd-20-million-funding-round |
| Giraffe Core (self-serve) | US$45/month | retrieved 2026-12-27 | https://www.giraffe.build/self-serve/ |
| Giraffe Teams | US$1,500 per user per year (self-serve page); $2,250 per user per year for ≤5-staff firms (Developer page) — conflict | retrieved 2026-12-27 | https://www.giraffe.build/pricing/ |
| Giraffe prototype sprint | from $10k, two weeks | retrieved 2026-12-27 | https://www.giraffe.build/pricing/ |
| Giraffe industrial module | $4,990 per seat incl. 1-yr subscription + 90 days onboarding | retrieved 2026-12-27 | https://www.giraffe.build/use-cases/industrial/ |
| Autodesk Forma Build (AU) | Starting at A$170/month | retrieved 2026-12-27 | https://www.autodesk.com/products/forma-build/product-details |
| Autodesk ACC editions (G2, unverified) | Docs $500/yr; BIM Collaborate $705/yr; Takeoff $1,250/yr; Build $1,625/yr | 2026 | https://www.g2.com/products/autodesk-forma-formerly-autodesk-construction-cloud/pricing |
| Placer.ai funding | $75M at ~$1.5B valuation (2024); $100M Series C at $1B (2022) | 2024-08-05 | https://techcrunch.com/2024/08/05/placer-ai-boosts-valuation-to-1-5b-after-quietly-raising-another-75m |
| Buxton public tiers (competitor source, unverified) | ~$18,000/yr before pricing page retired mid-2026 | 2026 | https://www.growthfactor.ai/resources/blog/retail-site-selection-software |
| Esri ArcGIS Business Analyst Web App (G2, stale) | $1,100 per user per year | 2024-10 | https://g2.com/products/arcgis-business-analyst/pricing |
| Esri Professional Plus user type | $4,200/yr (Esri page ~18 months old) | ~mid-2025 | https://www.esri.com/en-us/arcgis/products/arcgis-pro-extensions/buy |
| ArcGIS Urban bundled into Professional Plus | effective June 2025 ArcGIS Online update | 2025-03 notice | https://support.esri.com/en-us/knowledge-base/product-sales-update-arcgis-urban-000035058 |
| Site Scan for ArcGIS (Texas DIR contract) | $5,150 single-operator USA-hosted; $515 single-access | ~2025 | https://www.esri.com/content/dam/esrisites/en-us/media/pdf/texas-dir-mpa-price-list.pdf |
| Esri BA Assistant milestones | beta Jun 2024; preview Jun 2025; GA Jun 2026 (Web App); beta in Enterprise Nov 2026 | 2026-11 | https://www.esri.com/arcgis-blog/products/bus-analyst/announcements/introducing-business-analyst-assistant-beta-in-arcgis-business-analyst-enterprise-november-2026 |
| Northspyre funding | $25M Series B (CRV); $32.5M total | 2022-02-15 | https://therealdeal.com/2022/02/15/northspyre-project-management-tool-for-developers-raises-25m |
| Northspyre Deal free tier | $0 forever; 20 deals; 10 active pro formas; 250 contacts; 2 asset classes | retrieved 2026-12-27 | https://getdeal.northspyre.com/ |
| Dealpath funding | $43M Series C (Morgan Stanley Expansion Capital) | 2022-08-22 | https://www.businesswire.com/news/home/20220822005545/en |
| Dealpath clients | 300+ institutional; 50+ added in 2025 | 2026-01-13 | https://www.globenewswire.com/news-release/2026/01/13/3217991/0/en/Dealpath-Caps-Record-2025-with-Industry-Leading-Growth-Blue-Chip-Client-Expansion-and-Accelerated-AI-Innovation.html |
| Juniper Square funding | $371M over 9 rounds; Series D-III 2025-09-05 | 2025-09-05 | https://www.cbinsights.com/company/juniper-square/financials |
| PermitFlow Series B | $54M led by Accel; ~$91M total | 2025-12-03 | https://builtin.com/articles/ai-construction-platform-permitflow-secures-54m-series-b-20251203 |
| Pulley funding | $64M = $41M Series B (Jump Capital) + $23M Series A (CRV, Susa); ARR 5x YoY | 2026-11-18 | https://www.morningstar.com/news/business-wire/20261118446586/pulley-raises-64m-to-accelerate-every-phase-of-real-estate-development |
| Shovels seed | $5M led by Base10; 20,000+ jurisdictions | 2025-06 (CB Insights says 2025-01-17) | https://commercialobserver.com/2025/06/shovels-proptech-permits/ |
| Aarden round | $8M led by Overture; $12M total | 2026-11-17 | https://geekwire.com/2026/seattle-startup-aarden-raises-8m-to-help-landowners-navigate-the-ai-and-energy-building-boom |
| Build seed | $8.5M led by Index Ventures | 2026-06 | https://thenextweb.com/news/build-8-5m-agentic-real-estate-ai-infrastructure |
| REplace seed | $2.1M | 2025-05-29 | https://techstartups.com/2025/05/29/replace-raises-2-1m-to-accelerate-clean-energy-projects-with-ai-powered-site-intelligence/ |
| Algoma seed | $2.3M led by Zacua Ventures | undated (2025–2026) | https://proptechconnect.com/algoma-raises-2-3m-seed-round-to-become-the-ai-engine-behind-every-real-estate-deal/ |
| GrowthFactor seed | $5.2M; $1M ARR; 30+ retail customers; 5,500+ sites in six months | 2026-03-23 | https://growthfactor.ai/press/seed-round-2026 |
| Prophetic seed | undisclosed, led by Entrada Ventures | 2025-04-02 | https://siliconflorist.com/2025/04/02/prophetic-raises-a-round/ |
| Symbium total funding (aggregator) | $4M | retrieved 2026-12-27 | https://www.cbinsights.com/company/symbium |
| Deloitte 2026 outlook sample | 850+ executives, 13 countries; AI enthusiasm "cooling" | 2025-09/10 | https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook/2026.html |
| Deloitte 2027 outlook (as reported) | 92% researching/piloting AI; 8% integrated | 2026 | https://www.commercialsearch.com/news/cdo-stack-2026-ai-outlook-for-cre/ |
| JLL Future of Work 2026 | 42% past pilot; 15% progressed on AI-driven org change | 2026 mid-year | https://www.jll.com/en-us/insights/market-outlook/global-real-estate |

## Implications for Land Logic

1. **Own the spine, rent the slices.** Every incumbent sells one stage; none sells the project object that travels from parcel → test-fit → entitlement → permit → build. Land Logic's differentiator should be a portfolio/project-management core with stage-aware state, not another parcel map. Source parcels (Regrid), zoning (Zoneomics/Gridics), permits (Shovels), foot traffic (Placer Marketplace) and test-fit (TestFit/Giraffe via API/MCP) as swappable providers; do not try to out-data CoStar.
2. **Price for segment 1 under the $8k–$15k/yr-per-org floor.** TestFit ($15k), LandVision (~$8.4k unverified), Buxton (~$18k unverified) and Esri Professional Plus ($4.2k/user) define what a 3–5 person land packager pays today for partial coverage. A seat price in the Giraffe Teams / Northspyre Deal free-to-Pro range ($45–$190/user/mo) with tiered add-ons (permit intelligence, test-fit automation) is consistent with the market and with the founder's seat-plus-tier model.
3. **Build the "buyer profile" abstraction nobody has.** The first prospect scores one parcel for a grocer, several banks and storage buyers. Retail analytics tools assume the retailer is the user; broker tools have no feasibility. A library of buyer criteria templates (grocery anchor, bank branch, self-storage, QSR outparcel) that the AI applies across a portfolio is a concrete, defensible wedge for the Southeast/Charlotte market.
4. **AI must run the workflow, not just answer questions.** Shipped AI (Esri BA Assistant, Crexi Zoning Agent, Procore Helix, Placer Pi) is conversational over data. For older users, the win is an agent that executes multi-step tasks (import a spreadsheet of APNs, screen against a buyer profile, order test-fits, assemble the deck) with visible checkpoints — and that is gated per org, audit-logged, and credit-free for basic use (mirror Esri's "does not consume credits" and admin-enablement posture for enterprise comfort).
5. **Be the open alternative in a closed data market.** CoStar/LoopNet/Cherre reportedly prohibit third-party AI and lack public APIs (verify). Contractually allowing customer AI, offering MCP/API from day one (as Giraffe, GrowthFactor, TestFit, Procore now do), and exporting to Excel/PowerPoint/ArcGIS Online items addresses segment 2's "output to existing infrastructure" need.
6. **Esri is both competitor and channel.** Segment 3 targets likely already run ArcGIS Online/Enterprise and BA. Plan ArcGIS Online SSO and Feature Service read/write, and evaluate an ArcGIS Marketplace listing and Esri Partner Network membership; the team's ArcGIS JS background is directly reusable for 2D/3D parcel and massing views. Note ArcGIS Urban's move into Professional Plus (June 2025) lowers the cost of Esri's own planning/massing toolset for existing customers.
7. **Watch Pulley and Giraffe as the two most likely "arc" competitors.** Pulley ($64M, Nov 2026) is moving backward from permitting into site selection and drawing review; Giraffe sells an orchestration layer with MCP and enterprise custom workflows. Northspyre (Deal, Jan 2026) and Dealpath are extending within institutional developers. Land Logic should avoid head-on competition with these on institutional developers and win small brokers/packagers and mid-size corporate teams first.
8. **Permitting intelligence is a credible paid tier.** Shovels (20,000+ jurisdictions), Symbium and PermitFlow show both demand and data availability; packaging permit research as a tier (per the founder's plan) is validated, and Shovels' ReZone acquisition shows local-government intelligence is being consolidated now.
9. **Adoption reality check for GTM.** With 92% of CRE firms still researching/piloting AI (Deloitte 2027 coverage) and JLL predicting pilot fatigue, lead with time-to-first-portfolio and spreadsheet import, not AI novelty; make the AI invisible inside familiar outputs (deck, pro forma, map).
10. **Data freshness and accuracy are the review-site battleground.** Show provenance and refresh dates on every parcel/zoning fact (Regrid shows refresh dates per county; Reonomy refreshes weekly) and let users correct data — this addresses the most common complaints about incumbents.

## Open questions

- Current confirmed prices for Regrid bulk/Feature Service, Zoneomics post-Dec-2025 restructure, TestFit Site Solver ($8k vs $15k pages), Giraffe Teams ($1,500 vs $2,250), and Northspyre Deal Pro.
- Did RealPage actually acquire Cherre (July 2026)? Single secondary source.
- Exact CoStar/LoopNet/Cherre licence terms on third-party AI and API access (quoted from a 2026 guide, not the licences).
- Esri Partner Network tiers, fees and Marketplace revenue terms; current Site Scan list price.
- Skema and Hypar current status, pricing and funding; Archistar's actual US footprint in 2025–2026 (NC was named as a target state).
- Prophetic's round size and whether it serves brokers or only homebuilders; whether Pillar/Latapult/Buildability are funded.
- Practitioner sentiment on Reddit (r/CommercialRealEstate, r/RealEstateDevelopment) and LinkedIn — not retrievable via the search tool; needs a manual pass.
- Whether any vendor publishes bank-branch or self-storage site-selection criteria templates.
- Placer.ai Pi general launch date and pricing of Pi credits.

## Sources

1. https://regrid.com/pricing
2. https://support.regrid.com/reference/plan-options
3. https://regrid.com/parcels
4. https://app.regrid.com/store/esri/us/tx/dallas
5. https://regrid.com/hubfs/Regrid%202025%20EOY%20Report.pdf
6. https://www.esri.com/partners/regrid-a2T5x000008Dqf7EAC/regrid-nationwide-pa-a2d5x000005kKgdAAE
7. https://go.lightboxre.com/ppc/lightboxvision
8. https://www.softwareadvice.com/accounting/landvision-profile/
9. https://www.capterra.com/p/128401/LandVision/
10. https://lbrestaging.wpengine.com/insight/land-strategy-is-shifting-as-builder-developers-rethink-site-selection/
11. https://www.mannpublications.com/mannreport/2025/06/24/lightbox-acquires-urbanfootprint/
12. https://www.g2.com/products/landvision/reviews
13. https://www.altusgroup.com/reonomy/
14. https://www.reonomy.com/faq
15. https://www.reonomy.com/platform/teams
16. https://capterra.com/p/208413/Reonomy/reviews/
17. https://www.g2.com/products/Reonomy/reviews
18. https://www.crexi.com/blog/crexi-intelligence-zoning-tenant-traffic-data
19. https://www.crexi.com/ai
20. https://learn.crexi.com/crexi-zoning-data
21. https://www.crexi.com/blog/crexi-ai-tools-for-investors
22. https://motioncre.com/resources/crexi-alternatives
23. https://forage.ai/blog/commercial-real-estate-data-tools/
24. https://cresoftware.tech/guides/agent-ready-cre-data.html
25. https://www.landbase.com/blog/costar-pricing
26. https://www.costar.com/article/558686913/everyones-talking-about-ai-but-heres-how-some-commercial-property-firms-actually-use-it
27. https://www.g2.com/products/loopnet/reviews?page=6
28. https://www.capterra.com/p/135049/CoStar-Real-Estate-Manager/reviews/?page=2
29. https://www.land.com/about-us/
30. https://id.land/pricing
31. https://buildability.us/vs/landglide/
32. https://buildability.us/vs/symbium/
33. https://deepblocks.com/
34. https://deepblocks.com/dev
35. https://deepblocks.com/aim
36. https://deepblocks.com/deal-flow/
37. https://www.aecplustech.com/tools/Deepblocks
38. https://www.zoneomics.com/pricing/zoning-data-apis
39. https://www.zoneomics.com/pricing/zoning-search
40. https://www.zoneomics.com/blog/december-2025-release-2
41. https://www.zoneomics.com/blog/2025-recap-zoneomics-advancing-zoning-intelligence
42. https://developer.gridics.com/plans
43. https://www.cbinsights.com/company/gridics
44. https://www.cbinsights.com/company/symbium
45. https://dallasinnovates.com/australian-proptech-intelligence-platform-archistar-is-beginning-its-u-s-launch-in-dallas/
46. https://www.prnewswire.com/news-releases/archistar-announces-pilot-with-the-city-of-austin-to-accelerate-property-assessment-process-301933816.html
47. https://www.businessnewsaustralia.com/amp-html/articles/nab--airtree-and-more-back--11m-raise-for-proptech-archistar.html
48. https://www.testfit.io/pricing
49. https://www.testfit.io/pricing-may-2026-updates
50. https://www.testfit.io/sales
51. https://www.testfit.io/news/testfit-celebrates-10-years-and-launches-free-platform-access-for-cities-ready-to-build-more-housing
52. https://architosh.com/2022/07/testfit-announces-usd-20-million-funding-round
53. https://pricingsaas.com/companies/testfit/diffs/2026W33
54. https://www.giraffe.build/pricing/
55. https://www.giraffe.build/self-serve/
56. https://www.giraffe.build/use-cases/industrial/
57. https://www.giraffe.build/city-planning
58. https://www.giraffe.build/blog/welcome-to-giraffe/
59. https://www.autodesk.com/products/forma-build/product-details
60. https://www.g2.com/products/autodesk-forma-formerly-autodesk-construction-cloud/pricing
61. https://adsknews.autodesk.com/en//tags/generative-design-aec
62. https://graitec.com/us/blog/neural-cad-generative-design-in-forma/
63. https://pdpspectra.com/blog/generative-design-architecture-tools
64. https://aecmag.com/ai/autodesk-beyond-the-seat-the-meter/
65. https://techcrunch.com/2024/08/05/placer-ai-boosts-valuation-to-1-5b-after-quietly-raising-another-75m
66. https://www.placer.ai/site-selection
67. https://docs.placer.ai/embeddable-widgets/pi-panel
68. https://marketplace.placer.ai/
69. https://www.placer.ai/anchor/articles/placer-ai-and-the-retail-strategy-partner-to-bridge-the-gap-between-location-analytics-and-deal-execution
70. https://www.placer.ai/solutions/cre
71. https://www.buxtonco.com/blog/the-complete-guide-to-retail-site-selection-software
72. https://www.growthfactor.ai/resources/blog/retail-site-selection-software
73. https://www.capterra.com/p/164129/SiteSeer-Technologies/
74. https://tangoanalytics.com/blog/retail-site-selection
75. https://theretailexec.com/tools/best-location-intelligence-software/
76. https://growthfactor.ai/press/seed-round-2026
77. https://www.growthfactor.ai/press/fact-sheet
78. https://growthfactor.ai/solutions/for-real-estate-teams/for-site-selection-teams
79. https://www.esri.com/en-us/arcgis/products/arcgis-business-analyst/buy
80. https://g2.com/products/arcgis-business-analyst/pricing
81. https://aws.amazon.com/marketplace/pp/B0B1JTPQTT
82. https://support.esri.com/en-us/knowledge-base/product-sales-update-arcgis-urban-000035058
83. https://esri.com/en-us/arcgis/products/arcgis-urban/buy
84. https://www.esri.com/en-us/arcgis/products/arcgis-pro-extensions/buy
85. https://www.esri.com/en-us/arcgis/products/arcgis-online/buy
86. https://community.esri.com/t5/esri-partner-network-blog/exploring-new-user-types-for-arcgis-and-supporting/ba-p/1516781
87. https://www.esri.com/content/dam/esrisites/en-us/media/pdf/texas-dir-mpa-price-list.pdf
88. https://it.nc.gov/documents/it-contracts/esri-mpa-pricing/open
89. https://www.esri.com/arcgis-blog/products/bus-analyst/announcements/introducing-business-analyst-assistant-beta-in-arcgis-business-analyst-enterprise-november-2026
90. https://doc.esri.com/en/arcgis-business-analyst/latest/web/understand-business-analyst-assistant.html
91. https://content.esri.com/resources/enterprisegis/card_ba_assistant.pdf
92. https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-october-2025
93. https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-june-2026
94. https://www.esri.com/arcgis-blog/products/bus-analyst/announcements/whats-new-in-arcgis-business-analyst-enterprise-12-2-november-2026
95. https://www.esri.com/partners/symetri-a2Tf2000006aaogEAA
96. https://www.esri.com/en-us/arcgis-marketplace/listing/products/2823473c815f49279343027a346933e3
97. https://www.esri.com/en-us/ai-assistant
98. https://www.esri.com/about/newsroom/arcnews/ai-assistants-in-arcgis-provide-practical-help-and-give-useful-results
99. https://ucanr.edu/node/160008
100. https://therealdeal.com/2022/02/15/northspyre-project-management-tool-for-developers-raises-25m
101. https://www.northspyre.com/pricing
102. https://getdeal.northspyre.com/
103. https://www.northspyre.com/blog/introducing-northspyre-deal
104. https://www.northspyre.com/blog/northspyre-2025-year-in-review
105. https://www.northspyre.com/blog/revolutionizing-real-estate-development-introducing-northspyre-ai-more
106. https://www.northspyre.com/blog/northspyre-introduces-enterprise-edition-elevating-real-estate-development-management-for-larger-teams
107. https://www.businesswire.com/news/home/20220822005545/en
108. https://www.globenewswire.com/news-release/2026/01/13/3217991/0/en/Dealpath-Caps-Record-2025-with-Industry-Leading-Growth-Blue-Chip-Client-Expansion-and-Accelerated-AI-Innovation.html
109. https://www.businesswire.com/news/home/20250304905266/en
110. https://www.dealpath.com/development/
111. https://www.bisnow.com/news/national/technology/exclusive-dealpath-creates-more-seamless-experience-for-users-with-new-yardi-mri-software-integrations-88755
112. https://www.cbinsights.com/company/juniper-square/financials
113. https://www.permitflow.com/blog/permitflow-series-b
114. https://builtin.com/articles/ai-construction-platform-permitflow-secures-54m-series-b-20251203
115. https://www.morningstar.com/news/business-wire/20261118446586/pulley-raises-64m-to-accelerate-every-phase-of-real-estate-development
116. https://www.descubre.vc/en/news/pulley-raises-64m-across-series-a-and-b-to-speed-construction-permitting-with-ai-2026-11-20
117. https://pulse2.com/pulley-raises-64-million-to-accelerate-real-estate-development/
118. https://techcrunch.com/2022/06/02/pulley-raises-4-4m-seed-to-shorten-the-construction-permitting-process-from-months-to-days-with-its-software
119. https://commercialobserver.com/2025/06/shovels-proptech-permits/
120. https://www.cbinsights.com/company/shovels/financials
121. https://yespress.io/shovels
122. https://www.businesswire.com/news/home/20251015796723/en
123. https://www.enr.com/articles/61650-procore-groundbreak-2025-marks-leadership-shift-ai-push
124. https://geekwire.com/2026/seattle-startup-aarden-raises-8m-to-help-landowners-navigate-the-ai-and-energy-building-boom
125. https://techstartups.com/2026/11/17/aarden-raises-8m-to-build-smarter-land-markets-for-ai-buildout-and-energy-projects/
126. https://thenextweb.com/news/build-8-5m-agentic-real-estate-ai-infrastructure
127. https://techstartups.com/2025/05/29/replace-raises-2-1m-to-accelerate-clean-energy-projects-with-ai-powered-site-intelligence/
128. https://siliconflorist.com/2025/04/02/prophetic-raises-a-round/
129. https://pulse2.com/prophetic-seed-funding-raised-for-real-estate-development-opportunity-analysis/
130. https://www.housingwire.com/articles/ai-native-land-acquisition/
131. https://proptechconnect.com/algoma-raises-2-3m-seed-round-to-become-the-ai-engine-behind-every-real-estate-deal/
132. https://hax.co/tx_category/enterprise-software/
133. https://tech.eu/2024/07/29/real-estate-startup-epum-raises-16m-for-urban-zoning-and-planning-data-platform/
134. https://www.pillar.codes/
135. https://latapult.com/industries/site-selection/
136. https://felt.com/industries/real-estate
137. https://www.sitetracker.com/industries/real-estate/
138. https://archiwise.ai/blog/best-land-acquisition-software-6-platforms-compared-2026/
139. https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook/2026.html
140. https://www.commercialsearch.com/news/cdo-stack-2026-ai-outlook-for-cre/
141. https://www.jll.com/en-us/insights/market-outlook/global-real-estate

## Verification (adversarial pass)

Pass date: 2026-12-27. Method: independent WebSearch (standard and extended), favouring vendor pricing pages, government sites, filings and newswire releases over listicles. Each claim below was attacked with at least one search intended to refute it. Verdicts: **confirmed** (independent or primary support), **refuted** (primary source contradicts), **needs_nuance** (true in part; correction given), **unverified** (no independent support found; do not quote externally).

### Verdicts on the 14 decision-relevant claims

1. **TestFit Site Solver "starting at $15,000/yr" vs the "$8,000/yr May 2026 page"** — **needs_nuance**. $15,000/yr per organisation (unlimited users) and Portfolio $20,000/yr are confirmed on TestFit's live pricing and product pages. The "pricing-may-2026-updates" page did not surface in any search of testfit.io; the only $8,000 on TestFit's site is a blog example of total site-pursuit cost (~$800/site x 10 sites), not a licence price. Treat $8k as unsupported. Also: Urban Planner is now listed at $75/user/month and Parking Solver at $195/user/month (notes say $100/month, stale). — https://www.testfit.io/pricing ; https://www.testfit.io/blog/turn-site-pursuit-costs-into-winning-deals
2. **Buxton "public tiers started around $18,000/yr before the pricing page was retired in mid-2026"** — **refuted**. Buxton's pricing page is live and states "Packages Starting at $12,000/Year" (quote via form). The $18k figure and the "retired page" claim come from a competitor (GrowthFactor) blog and should be dropped. — https://www.buxtonco.com/pricing
3. **"Buxton is now part of Audiense"** — **needs_nuance**. The direction is reversed: Buxton acquired Audiense (announced 18 Mar 2025, Buxton's second acquisition after Elevar in 2024). In 2026 the combined company unified under the Audiense brand, and Buxton's site-selection tools are now sold as "Audiense In-Person". Correct wording: "Buxton bought Audiense and the group now trades as Audiense." — https://www.buxtonco.com/newsroom/buxton-takes-next-step-in-revolutionizing-consumer-insights-with-acquisition-of-audiense ; https://www.audiense.com/products/audiense-in-person/
4. **Esri Business Analyst Web App "$1,100 per user per year" and BA "a separate product"** — **needs_nuance**. The $1,100 figure traces to a 2019 Idaho state MPA price list and G2, and is obsolete. Esri's own buy page says BA Web App *Standard* is included with Creator, Professional and Professional Plus user types (no separate purchase); only BA Web App *Advanced* is a separate purchase, quoted by third parties at ~$4,200/yr and as an "Advanced Bundle" at $5,200/user/yr on Microsoft Marketplace. Implication for the price-ceiling argument in KQ6: Esri customers on Creator+ already have BA Standard. — https://www.esri.com/en-us/arcgis/products/arcgis-business-analyst/buy ; https://marketplace.microsoft.com/en-us/product/esri.arcgis-business-analyst-web?tab=PlansAndPrice
5. **Esri Professional Plus "$4,200/yr"** — **needs_nuance**. The figure appears only on an Esri Pro-extensions page roughly 18 months old; Esri's current store overview shows "$4,200/yr" under an ambiguous heading that may be Business Analyst, not Professional Plus. Treat as indicative, confirm with Esri/NC MPA before quoting. — https://www.esri.com/en-us/arcgis/products/arcgis-pro-extensions/buy ; https://www.esri.com/en-us/store/overview
6. **Shovels "extracts permit data across more than 20,000 jurisdictions; 130M+ permits, 2.3M+ contractors"** — **needs_nuance (coverage claim effectively refuted)**. Shovels' own docs use "over 20,000" as the *total* number of US permit jurisdictions ("no one has them all"), not its coverage; its homepage/API page claim 4,150+ jurisdictions, 217M+ permits and 4.40M+ licensed contractors, while release notes show a 2026 data cleanup that cut counts to 130M permits / 2.5M contractors after removing third-party and duplicate records. The 2.3M figure was not found anywhere. The $5M Base10 seed (10 Jun 2025, total $6.5M) and the ReZone acquisition (7 Jan 2026) are confirmed. — https://docs.shovels.ai/docs/foundations-understanding-permits ; https://www.shovels.ai/ ; https://docs.shovels.ai/release-notes/release-notes
7. **GrowthFactor "Aug 2026 launched the first MCP integration in commercial real estate"** — **needs_nuance**. GrowthFactor's own release is dated 11 May 2026 (not August) and the "first" claim is the company's, scoped to retail site-selection platforms. Green Street's MCP server was GA 11 Aug 2026, Rechat shipped one in Aug 2026, and Altrio, PropertyRadar and Regrid also publish MCP servers. The $5.2M seed (23 Mar 2026, Teamworthy Ventures) is confirmed by the company release. — https://www.growthfactor.ai/press/mcp-launch-2026 ; https://www.inman.com/2026/08/03/rechat-mcp-server-ai/ ; https://support.regrid.com/docs/mcp-server
8. **CoStar "does not publish a public API, and its terms bar exposing its products to outside AI tools"** — **needs_nuance (AI prohibition confirmed by primary source; API claim overstated)**. CoStar's Terms of Use prohibit exposing the Product to AI tools outside the Product, using data to train/fine-tune AI or as RAG input, and sharing passcodes with third-party AI agents. However CoStar does offer APIs on some products (e.g. Debt Solutions) when enabled by order form, so the accurate statement is "no public or self-serve API; API access only by contract, internal use only." — https://www.costar.com/about/termsofuse ; https://www.costar.com/CoStarTerms-and-Conditions/Lender
9. **"RealPage completed its acquisition of Cherre in July 2026" (marked unverified in notes)** — **confirmed**. RealPage's BusinessWire release of 14 Jul 2026 announces the completed acquisition; Cherre keeps its brand, co-founder L.D. Salmanson stays as SVP; terms undisclosed. Upgrade from "unverified" to confirmed. — https://www.businesswire.com/news/home/20260714560587/en/RealPage-Acquires-Cherre-Creating-a-Trusted-AI-Powered-Intelligence-Platform-Across-the-Full-Real-Estate-Capital-Stack
10. **Pulley "$64M on 18 Nov 2026 = $41M Series B (Jump Capital) + $23M Series A (CRV, Susa); ARR 5x"** — **confirmed**. Multiple outlets agree on the split, leads and 5x ARR; announcement dates range 18-25 Nov 2026 and one aggregator lists $40M for the B. Pulley is San Francisco based (Tracxn's "Iceland" is an error). — https://dealroom.co/news/176064-pulley-raises-41m-series-b-to-speed-up-construction-permitting/ ; https://www.descubre.vc/en/news/pulley-raises-64m-across-series-a-and-b-to-speed-construction-permitting-with-ai-2026-11-20
11. **Zoneomics API Builder $284/mo; zoning-search Essentials $92 / Advanced $279** — **confirmed**, with a caveat. Both figures are live on zoneomics.com (/pricing/zoning-data-apis and /pricing/subscription); API Starter is $134/mo and Growth $549/mo; annual billing is 20% off. A legacy /pricing page still shows an older Starter/Standard/Professional ($399/mo) ladder, so cite the two specific sub-pages. — https://www.zoneomics.com/pricing/zoning-data-apis ; https://www.zoneomics.com/pricing/subscription
12. **Deepblocks "$99.99 / $299.99 / $499.99 per month"** — **confirmed**. Deepblocks' pricing page lists two separately-sold products, AIM (site selection) and DEV (feasibility), each at those three tiers with on-demand overage; AIM is still marked "Coming November 2026" and the Deal Flow page lists AIM 2 at $499/mo and AIM 16 at $3,999/mo. — https://deepblocks.com/pricing
13. **Deloitte 2027 outlook: "92% researching or piloting AI, 8% integrated"** — **confirmed (secondary only)**. Two independent trade outlets (IREI, CommercialSearch) report the same split from a survey of ~950 executives at owners/investors with $250M+ AUM; Deloitte's own 2027 page was not retrieved, so attribute as "Deloitte 2027 outlook, as reported by IREI". The 2026 outlook sample (850+ executives, 13 countries) is confirmed on Deloitte pages. — https://irei.com/news/92-percent-of-cre-firms-still-havent-integrated-ai/ ; https://www.deloitte.com/us/en/insights/industry/financial-services/financial-services-industry-outlooks/commercial-real-estate-outlook/2026.html
14. **LightBox LandVision "~$8,400/year"** — **unverified**. Only review-site listings (Software Advice, Capterra, GetApp) carry the figure; LightBox publishes no price and G2's estimate did not render. Keep the "unverified listing figure" label and do not use it as a pricing anchor in the report. — https://www.softwareadvice.com/accounting/landvision-profile/

### Additional spot checks (secondary claims)

- **PermitFlow $54M Series B led by Accel, ~$91M total** — confirmed; release dated 2 Dec 2025 (not 3 Dec); one report cites ~$500M valuation; SeedTable alone lists Felicis as lead (outlier). — https://www.businesswire.com/news/home/20251202551013/en
- **LightBox acquired UrbanFootprint, June 2025** — confirmed by LightBox's own release (24 Jun 2025); UrbanFootprint data now built on LightBox SmartFabric. — https://www.lightboxre.com/news/lightbox-acquires-urbanfootprint-expanding-market-leading-location-intelligence-with-climate-infrastructure-demographic-data/
- **ArcGIS Urban bundled into Professional Plus (June 2025)** — confirmed by Esri support KB; Professional Plus also now includes CityEngine. — https://support.esri.com/en-us/knowledge-base/product-sales-update-arcgis-urban-000035058
- **BA Assistant GA June 2026; beta in Enterprise Nov 2026** — confirmed; Esri states the assistant is included with user types at no additional cost. — https://www.esri.com/arcgis-blog/products/bus-analyst/announcements/whats-new-in-arcgis-business-analyst-web-app-june-2026
- **TestFit "MCP Connection add-on ($100/mo)"** — needs_nuance: TestFit MCP shipped 5 Aug 2026, is *included* with Site Solver plans and sold as an add-on only for self-serve Parking Solver accounts; desktop app only; the $100 price was not found on TestFit's site. — https://support.testfit.io/knowledge/mcp-faq
- **Crexi Intelligence $299/mo or $269/mo annual** — confirmed on Crexi's own pages; owner contact data costs extra (skip-trace credits $100 per 400). Upgrade from unverified. — https://www.crexi.com/intelligence/product-overview
- **Zoneomics "more than 25,000 U.S. cities"** — needs_nuance: Zoneomics' numbers vary by source and date (25,000 jurisdictions; 14,000 US/Canada cities per Commercial Observer Jun 2026; "every municipality over 25,000 population" in the Bassett.ai release Jul 2026; 30,000+ municipalities in a Dec 2026 podcast blurb). Quote as a vendor claim with date. — https://www.businesswire.com/news/home/20260730213296/en/Zoneomics-Launches-Bassett.ai-the-AI-Operating-System-for-Zoning-Intelligence
- **Giraffe Core $45/mo; Teams $1,500 vs $2,250 per user/yr** — confirmed as a live conflict on Giraffe's own pages; EULA caps Teams at 1-10 users. Giraffe's "Claude + feasibility engine" blog body could not be retrieved, so an actual Giraffe MCP server is unverified (its AI page says only that "agents and APIs can plug in"). — https://www.giraffe.build/self-serve/ ; https://www.giraffe.build/legal/eula/
- **Regrid self-serve API: 2,000 records/month base** — confirmed; adds 200,000 tiles/month, overage $0.10/record (Standard) or $0.15 (Premium) and $0.001/tile; enterprise above 10,000 records/month by quote. Regrid also publishes an MCP server. — https://support.regrid.com/reference/plan-options ; https://support.regrid.com/changelog/self-serve-api-plans
- **Reonomy 54M+ properties, 30M+ contacts; acquired by Altus Nov 2021** — confirmed as vendor figures (some Reonomy pages say 53M+); Altus closed the deal 12 Nov 2021 for US$201.5M (~C$249.5M). — https://www.altusgroup.com/press-releases/altus-group-acquires-reonomy/
- **Dealpath 300+ institutional clients, 50+ added in 2025** — confirmed (vendor press release, 13 Jan 2026, echoed by Commercial Observer). — https://www.globenewswire.com/news-release/2026/01/13/3217991/0/en/Dealpath-Caps-Record-2025-with-Industry-Leading-Growth-Blue-Chip-Client-Expansion-and-Accelerated-AI-Innovation.html
- **Aarden $8M led by Overture, 17 Nov 2026, $12M total** — confirmed; prior $4M round led by Planeteer (Jun 2025). — https://geekwire.com/2026/seattle-startup-aarden-raises-8m-to-help-landowners-navigate-the-ai-and-energy-building-boom
- **Juniper Square "Series D-III on 5 Sep 2025"** — needs_nuance: the announced Series D was $130M led by Ribbit Capital at a $1.1B valuation on 16 Jun 2025; the September date appears only in aggregators (likely a re-dating). — https://www.junipersquare.com/news/series-d-junie-ai
- **Northspyre Deal free tier** — confirmed ($0, 20 deals, 10 pro formas, 250 contacts, 2 asset classes, plus 3 saved reports); Pro price still unpublished. — https://getdeal.northspyre.com/
- **Procore Agent Builder open beta, Groundbreak 15 Oct 2025** — confirmed by Procore release. — https://www.procore.com/press/procore-advances-the-future-of-construction-with-new-ai-innovations
- **Gridics-Cotality partnership Oct 2025** — confirmed (PR Newswire, 7 Oct 2025). — https://www.prnewswire.com/news-releases/gridics-collaborates-with-cotality-to-deliver-property-level-zoning-data-to-real-estate-professionals-302576701.html
- **Archistar US launch in Dallas, NC among target states** — confirmed as stated intent in an undated Dallas Innovates article (which also lists Dallas licences at $395-$495/month); no evidence of an actual NC, FL or other US market launch was found. — https://dallasinnovates.com/australian-proptech-intelligence-platform-archistar-is-beginning-its-u-s-launch-in-dallas/
- **Symbium total funding $4M** — confirmed as aggregator figure only; note Symbium's focus is residential decarbonisation permitting (solar, storage, heat pumps), not commercial land. — https://www.cbinsights.com/company/symbium/financials
- **Placer.ai $75M at ~$1.5B (2024)** — confirmed; TechCrunch's confirmed valuation was $1.45B; CB Insights dates the round 23 Jul 2024. — https://techcrunch.com/2024/08/05/placer-ai-boosts-valuation-to-1-5b-after-quietly-raising-another-75m

### Claims to treat with caution

- **Drop or correct:** Buxton ~$18k/yr and "pricing page retired" (Buxton's live page says packages start at $12,000/yr); "Buxton is now part of Audiense" (Buxton acquired Audiense; group rebranded to Audiense); Shovels "20,000+ jurisdictions" as coverage (that is the US total; Shovels claims 4,150+); Shovels "2.3M contractors" (not found); GrowthFactor MCP "Aug 2026" (May 2026) and "first in CRE" (self-claim, several peers have MCP servers); TestFit "$8,000/yr" (not a licence price); Juniper Square "Series D-III Sep 2025" (Series D was Jun 2025).
- **Stale or obsolete prices:** Esri BA Web App $1,100/user/yr (2019 state price list); Esri Professional Plus $4,200/yr (page ~18 months old; current store page ambiguous); TestFit Urban Planner $100/mo (now $75/user/mo); Deepblocks Pro $2,000/mo (directory, stale); Regrid $500-$2,000/mo and $12k annual bundle (2020 promo).
- **Claims with no URL or only an aggregator/competitor URL in the notes:** Crexi AI tools "dated to May 2026" (Forage.ai only); LandGlide "$9.99/month" (Buildability comparison page only); TestFit MCP "$100/mo" (PricingSaaS only; TestFit says MCP is included with Site Solver); Buildability "$249-$1,083/month" (its own comparison pages only); Placer.ai revenue "~$100M" (aggregator; Calcalist reported $100M ARR in 2024); Symbium $4M (CB Insights only); Skema, Hypar, SiteZeus, Intalytics, Kalibrate: no sourced findings at all.
- **Vendor marketing presented as fact (keep, but attribute):** Reonomy "54M+ properties / 30M+ contacts / refreshed weekly"; Dealpath "300+ institutional clients"; Zoneomics "25,000+ cities" (vendor counts range 14,000-30,000+ depending on date and definition); Shovels "217M+ permits / 4.40M+ contractors"; Giraffe "The Orchestration Layer for AI-Driven Real Estate"; Pulley "fivefold ARR growth"; GrowthFactor "$1M ARR, 30+ customers, 5,500+ sites"; Pillar "all-in-one land acquisition platform"; Crexi AI Zoning Agent "source-backed answer"; Deloitte 92%/8% (reported by trade press, Deloitte page not retrieved).
- **Conflicts the report must not silently resolve:** Giraffe Teams $1,500 vs $2,250 per user/yr (both live on giraffe.build); Zoneomics legacy /pricing ladder ($399/mo Professional) vs current sub-pages; Esri "$4,200/yr" attached to both Professional Plus and Business Analyst on different Esri pages; Shovels seed date Jun 2025 (Fundz, Commercial Observer) vs Jan 2025 (CB Insights); Pulley Series B $41M vs $40M and announcement 18-25 Nov 2026.
- **Now safe to upgrade from "unverified":** RealPage-Cherre (BusinessWire 14 Jul 2026); Crexi Intelligence $299/$269 (Crexi pages); CoStar AI-tool prohibition (CoStar Terms of Use) — but soften "no API" to "no public/self-serve API".
