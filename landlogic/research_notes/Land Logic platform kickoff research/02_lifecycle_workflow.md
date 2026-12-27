# 02 — Land development lifecycle: site search to delivery (US, with Charlotte/NC examples)

Research notes for the Land Logic kickoff. Compiled 2026-12-27 from web search (WebFetch unavailable; page excerpts came through the search tool). Every claim carries the URL it came from; where a figure comes from a vendor blog, a dated source, or a single data point, that is said explicitly. Items I could not confirm are marked **unverified** or listed under Gaps/Open questions rather than guessed.

## Summary

US commercial land development runs as a chain of gated handoffs: site search and deal-making (broker/packager -> buyer), a letter of intent that fixes the due-diligence window, a purchase and sale agreement with a 60–90 day (often longer for land) diligence period during which third-party reports (Phase I ESA, ALTA survey, geotech, wetlands, traffic) are ordered in parallel, an entitlement track (rezoning, site plan, driveway/stormwater/erosion permits) that in Charlotte takes "four to six months at a minimum" for a rezoning and 15–18 months for unconditional site plan approval on grocery-anchored projects nationally, then preconstruction (GC selection, GMP, construction loan with draw schedule), construction (inspections, draws against lien waivers) and closeout (punch list, final inspections, certificate of occupancy, retainage release). The buyer types in the founder's first prospect's book publish or reveal concrete, machine-checkable site criteria: discount grocers want >20,000 vehicles per day, grocery zoning and an established retail node, with 1–3 acre parcels for conventional stores and ~42,000 sf for new Food Lions; bank branches sit on 0.3–1.3 acre pads on 36,000–58,000 VPD corridors under long NNN ground leases; self-storage developers want 2+ acres (Public Storage minimum), 20,000–30,000+ people within three miles, 15,000–20,000 VPD, and a supply check around 8–9.5 sf per capita. The recurring failure mode across every source is information loss between siloed acquisition, design, permitting and construction teams, incomplete submittals that burn review cycles, and utility and access surprises discovered after price and schedule are locked. That is the gap a lifecycle platform with a persistent parcel record, criteria engine, document vault and permit-aware schedule can fill.

## Findings

### KQ1. Stage-by-stage: inputs, activities, outputs, gates, participants, durations and costs

#### Takeaway
The process is consistently described as three macro-stages (site selection and deal-making; development and entitlement; construction and turnover), with the LOI setting the diligence clock, the PSA governing the deposit and closing conditions, and land closing as the last step before groundbreaking. Third-party report costs are low five figures per site; durations are dominated by entitlement and permitting, not by the reports themselves.

#### Cited findings — overall sequence
- A practitioner guide splits CRE development into three stages: (1) site selection and deal-making, (2) development and entitlement, (3) construction and tenant turnover — https://developer.com/cre-development-process
- "While the term of the due diligence period is typically included in the LOI, many details are often left to be negotiated in the purchase and sale agreement." — Thomson Reuters Practical Law, https://legal.thomsonreuters.com/en/insights/documents/commercial-real-estate-development-key-elements-Ie79ccf076a3611e698dc8b09b4f043e0
- A Florida development guide (2021) describes a formal due diligence period in the PSA "(likely 60-90 days)" during which the contract purchaser can terminate for any reason and recover its deposit — https://beckerlawyers.com/wp-content/uploads/2021/06/Practical-Guidance-Commercial-Real-Estate-Development-FL.pdf (2021 source)
- Diligence examines "potential liens, possible encroachments, and zoning restrictions"; the Phase I ESA is an environmental due diligence report; this stage "can take weeks, sometimes years, to complete" — Millman Land, https://millmanland.com/company-news/real-estate-development-process/
- "The closing conditions represent the purchaser's last chance to retain its deposit after the due diligence period expires." — Thomson Reuters, https://legal.thomsonreuters.com/en/insights/articles/negotiating-commercial-real-estate-purchase-sale-agreements
- "The last stage of the development process before breaking ground is the closing of the land acquisition, which may involve financing transactions." — Prologis, https://www.prologis.com/what-we-do/resources/commercial-real-estate-development
- A development lender's August 2025 "Pathway to Development Checklist" is a current, public end-to-end checklist of items a developer must assemble — https://pathwaylending.org/wp-content/uploads/2025/08/Pathway-to-Development_Checklist.pdf
- A grocery-anchored developer's best-practice piece: "obtaining unconditional site plan approval can take 15-18 months"; if the use "is not permitted by code, the development approval process will take longer and will entail greater risk" — Chain Store Age, https://chainstoreage.com/real-estate/best-practices-developing-grocery-anchored-centers (publication date not shown in excerpt)
- ICSC's retail PSA workshop materials are a primary reference for retail land/asset PSA structure — https://www.icsc.com/uploads/event_documents/Workshop_06_Retail_PSA_Materials.pdf
- Buildout's transaction management playbook describes broker-side deal workflow from listing to closing — https://go.buildout.com/hubfs/Buildout%20Gated%20Resources/BO-Transaction_Mgmt_Playbook.pdf

#### Cited findings — due-diligence reports (cost and duration)
- Phase I ESA cost: "anywhere from $1,000 to $3,200 per report" — Transect, https://www.transect.com/insights/phase-1-esa (undated vendor page)
- Phase I ESA: $2,000–$6,000 and 2–4 weeks — DealRoom, https://dealroom.net/blog/environmental-due-diligence (undated)
- Phase I ESA turnaround 10–15 business days — Fehr Graham, March 15, 2023, https://www.fehrgraham.com/about-us/blog/phase-i-environmental-site-assessment-cost-fg
- Phase I standard delivery "6 to 8 week turnaround" (Canadian firm) — Dillon, https://www.dillon.ca/esa/
- Phase II ESA "anywhere from $5,000 on up" — Transect, https://www.transect.com/insights/phase-1-esa ; 3–5 weeks — Intertek, https://www.intertek.com/building/due-diligence/ ; 6–12 weeks — City of Longmont definitions sheet (Dec 2024), https://longmontcolorado.gov/wp-content/uploads/2024/12/Definitions-of-Assessments-Surveys-Plans.pdf
- Intertek (Jan 2026) "six environmental due diligence truths" is a current practitioner view on ESA scope — https://www.intertek.com/blog/2026/01-31-six-environmental-due-diligence-truths/
- Geotechnical report "8-12k depending on the number of borings needed" — developer blog (anecdotal, undated), https://seandsweeney.substack.com/p/you-need-third-party-reports
- ALTA survey: $2,000 to $8,000+ depending on acreage and complexity; 2–4 weeks typical — https://altalandsurvey.com/how-much-does-an-alta-survey-cost/ ; another guide: $1,200–$3,000 average — https://latestcost.com/alta-survey-cost-price-budget-planning/ (both cost-guide/vendor sites; ranges conflict)
- The 2026 ALTA/NSPS standards are the current edition — https://altalandsurvey.com/?p=12065
- Wetland delineation: $700–$850 for <5 acres, $15,000–$25,000 on larger sites — https://oneanddoneprep.com/wetland-delineation-cost/ ; $4,000–$10,000 for a small-to-mid site — https://latestcost.com/wetland-delineation-cost-pricing/ (low-authority cost guides; conflicting)
- Traffic impact analysis: "the cost of a simple TIA starts at a few thousand dollars and can increase dramatically depending on the size and scope" — UNC School of Government CED (2015), https://ced.sog.unc.edu/2015/10/traffic-impact-analysis-reducing-the-uncertainty-of-development
- Municipal TIA review fees can exceed consultant fees: City of Austin lists a $9,825 TIA waiver/compliance charge and a $31,035 review fee for projects generating 5,001–15,000 trips per day — https://austintexas.gov/node/58633 (city fee schedule; amounts differ between listings, verify current)
- WGI: TIA cost "will depend on the scope of work and complexity of the project" — https://wginc.com/what-is-a-traffic-impact-study/

#### Inferences
- A typical single-site diligence budget (Phase I, ALTA, geotech, wetlands screen) lands in the roughly $10k–$30k range before any Phase II or TIA; the platform should treat these as parallel, orderable tasks with vendor turnaround SLAs, not as a serial chain.
- Because the LOI fixes the diligence clock, the platform's "selection" stage should emit the LOI-ready facts (price, deposit, diligence days, contingencies) and start a countdown the moment an LOI is countersigned.

#### Gaps
- No single authoritative source gives all-in cost and duration per stage for retail pads, bank branches and storage; figures above are assembled from vendor pages and should be validated against local Charlotte bids.
- Geotech pricing comes from one anecdotal blog; wetlands and ALTA from cost-guide sites with conflicting ranges.

### KQ2. Published site-selection criteria: grocers, banks, self-storage

#### Takeaway
Discount grocers (Aldi, Lidl) publish the clearest criteria: established retail node, grocery zoning, >20,000 VPD, dense population within ~2 miles. Food Lion does not publish criteria (they are behind a paid service), but its new stores run ~42,000 sf and open at a 10-per-year pace in NC/SC/GA. Banks publish nothing; observed pads are 0.3–1.3 acres on 36k–58k VPD corridors. Self-storage criteria are well documented in trade press: 2+ acres, 20k–30k+ people in 3 miles, 15k–20k VPD, supply check at ~8–9.5 sf/capita.

#### Cited findings — grocery
- Aldi property requirements: "Sites located in community and regional shopping districts with convenient access to population; sites zoned to allow grocery use; daily traffic count in excess of 20,000 vehicles per day" — https://corporate.aldi.us/real-estate/property-requirements
- Lidl US site requirements: "site positioned in an established retail location, dense population area within 2 miles, traffic counts greater than 20,000 vehicles per day, sites zoned for grocery retail use" — https://lidl.com/assets/siterequirements.pdf
- Grocery parcel size: "Acreage – Depending on store size (parking crucial) approximately 1 to 3 acres"; rule-of-thumb ~0.9 acres for a 15,000 sf store, ~1.8 acres for 30,000 sf, using 6 spaces per 1,000 sf plus 20% for landscaping/setbacks; new stores trending toward ~45,000 sf — City of Seattle Delridge store analysis, https://www.seattle.gov/documents/departments/opcd/ongoinginitiatives/delridgeactionplan/n-delridge-store-analysis.pdf (municipal study, date not shown)
- Food Lion's site criteria are available only to paid members of a retailer-requirements service — CRE HQ, https://crehq.com/?p=24786
- A new Food Lion "will be approximately 42,000 square feet" (spokesperson) — https://www.yahoo.com/news/articles/food-lion-plans-four-carolinas-094708509.html (Jan 2026)
- Food Lion opened four stores in Q1 2026 (Pontiac and Simpsonville, SC; Statesville and Greensboro, NC) — The Shelby Report, Jan 15, 2026, https://theshelbyreport.com/2026/01/15/food-lion-plans-four-store-openings-across-the-carolinas ; Grocery Dive, https://www.grocerydive.com/news/food-lion-new-stores-north-carolina-south-carolina-first-quarter-2026/809986/
- Six more 2026 openings — Summerfield NC (Sept 23), Charlotte NC (Oct 7), Lavonia GA (Oct 14), Greenville SC (Oct), Hilton Head SC (Nov), Wren SC (Dec) — bringing 2026 openings to 10, with a "runway into 2027" within a 10-state footprint — The Shelby Report, Sept 15, 2026, https://theshelbyreport.com/2026/09/15/food-lion-adding-6-more-stores-reaching-10-new-in-26/ ; Grocery Dive, https://www.grocerydive.com/news/food-lion-grows-store-footprint-carolinas-georgia-grocery/830604/ ; Food Lion newsroom, https://newsroom.foodlion.com/news-releases/news-release-details/food-lion-announces-continued-growth-new-stores-across-carolinas
- Food Lion employs a "Real Estate Site Development Manager" overseeing "planning, coordination, and execution of new store site development projects from inception to completion" (2026 posting) — https://jobs.rowanedc.com/companies/food-lion-3/jobs/80589526-real-estate-site-development-manager
- A grocer's described approach: "evaluate county and city areas by reviewing population growth, income levels, planned and recently completed projects, traffic counts, new and planned roads, existing retail locations, and residential growth" — Supermarket News (older article), https://www.supermarketnews.com/independents-regional-grocers/locating-the-location
- A 2026 retail site-selection checklist notes grocery "prioritizes tight trade areas and parking" — SafeGraph, https://www.safegraph.com/?p=1429
- ICSC's retailer-requirements compendium (2016 edition) is a published format for how retailers state site criteria — https://www.icsc.com/uploads/retailer_central/2016PND_retailercentral.pdf (2016; dated)

#### Cited findings — bank branches
- Chase (2014 profile): builds from seven prototypes on sites "from about 0.65 to just over 1 acre"; prefers to own; where leasing, keeps ownership of improvements via a long-term unsubordinated ground lease, typically 20 years with four 5-year options — GlobeSt, Dec 3, 2014, https://globest.com/2014/12/03/net-lease-tenant-profile-chase-bank/?amp=1 (dated)
- Observed pad listings (2025–2026 brokerage listings): PNC on a 1.27-acre corner parcel with three drive-thru lanes, ~58,000 VPD — https://www.crexi.com/properties/2437930/texas-pnc-bank-solutions-center ; Truist on 0.94 acres, 44,000 VPD — https://www.crexi.com/properties/2626026/florida-truist-jacksonville-fl-msa ; Chase, Clermont FL, 0.78 acres, 36,000+ VPD, "new 15-year absolute NNN ground lease with 10% rental increases every five years" — https://www.loopnet.com/Listing/2200-US-Highway-27-Clermont-FL/37999045 ; Fifth Third outparcel, Charleston SC, 0.740 acres, 47,000+ VPD — https://www.crexi.com/properties/2616182/south-carolina-fifth-third-bank-ground-lease-affluent-charleston-site
- Chase recent land deals: Chester VA 0.85-acre site for a 3,000 sf branch (Nov 2024) — https://richmondbizsense.com/2024/11/20/chase-bank-lining-up-next-branch-in-chesterfield-county ; Baton Rouge 1.02-acre site — https://www.businessreport.com/realestate/chase-bank-buys-vacant-site-near-burbank-to-open-another-branch?amp=1 ; Jacksonville 0.32-acre outparcel for a 3,432 sf bank (Feb 2025) — https://www.jaxdailyrecord.com/news/2025/feb/26/chase-to-build-in-atlantic-north-opens-in-college-park
- Chase marked construction of its 1,000th branch since launching its expansion in 2018 (July 2025) — https://media.chase.com/news/chase-celebrates-major-milestone-in-its-multi-billion-dollar-retail-expansion ; Charlotte is a named expansion market and "Chase's real estate team is searching for sites" — https://news.yahoo.com/chase-bank-details-plan-add-103000848.html ; Banking Dive on 160 branch openings planned for 2026 — https://www.bankingdive.com/news/jpmorgan-chase-160-branch-openings-2026/812460/
- Northmarq "Viewpoint: Retail Bank Growth" (July 2026) covers current bank branch real estate demand — https://www.northmarq.com/sites/default/files/docs/Viewpoint-Retail-Bank-Growth-Jul2026.pdf
- Branch siting practice: the best site "is not simply the parcel with the highest traffic count"; a parcel hidden behind another building misses passing traffic; "daytime household count is a better predictor of branch success than residential households"; drive-time catchments of "a five minute drive time from the site in the suburbs, and perhaps 8-10 minutes or more in smaller towns" — The Financial Brand, https://thefinancialbrand.com/news/banking-branch-transformation/retail-branch-strategies-banking-site-selection-73428
- A site "with excellent visibility can still perform poorly if customers cannot enter easily from major traffic lanes"; check drive-thru circulation, pedestrian movement, delivery, emergency access and turning patterns before the deal binds — https://rentalrealestate.com/blog/what-branch-site-selection-strategy-covers-before-ground-breaks/
- Best sites are "free-standing buildings with drive-up capabilities at hard corner intersections with dedicated parking" — https://www.prosightfa.org/insights/betting-the-branch-and-the-dog-ten-things-to-consider-when-opening-a-branch/
- Credit unions score every site against the same weighted criteria (member access, demand, visibility, parcel fit, approvals, total cost) before touring (Nov 2026) — https://thesiliconreview.com/2026/11/how-credit-unions-choose-the-right-site-for-a-new-branch-location
- Bank branch cost: total project cost to build a retail branch "approximately $2.9 M, including soft costs and FF&E" — Turner & Townsend US Retail Banking 2026, https://marketintelligence.turnerandtownsend.com/us-retail-banking-report-26/schedule-and-cost ; construction cost escalation "4% to 7% per year" — JLL 2026 guide, https://www.jll.com/en-us/insights/retail-bank-branch-construction-cost-guide ; vendor timelines "14-18 months for new builds and 10-12 months for remodels" and 2023 all-in $600–$1,000/sf — DBSI, https://blog.dbsi.com/branch-transformation-blog/faq-building-a-branch-of-the-future and https://blog.dbsi.com/hubfs/Q3-23%20Fusion%20Guide%20Budget%20Season-082123.pdf ; older ABA 2016 survey average $360/sf (median $290) — https://bankingjournal.aba.com/2016/10/branch-costs-and-size-are-changing/

#### Cited findings — self-storage
- Public Storage: "the only REIT that acquires land and develops"; targets "entitled or unentitled land suitable for developing new self-storage facilities" and value-add industrial/big-box conversions; ground-up minimum "2+ acres"; conversions 40,000–150,000 gross sf — https://publicstorage.com/real-estate/real-estate.html
- Extra Space acquisitions benchmark: three-mile population of at least 75,000 and ideally 75,000 sf net rentable area — https://www.extraspace.com/inside-exr/third-party-management/extra-space-storage-acquisitions-program/ ; Extra Space evaluates "quality of the market, quality of the real estate and quality of the physical asset"; typical acquisition 60–120 days (2011) — https://www.insideselfstorage.com/self-storage-investing-real-estate/self-storage-reits-2011-overview-acquisitions-dominate-the-market-expect-more-of-the-same-this-year (dated)
- CubeSmart "does not offer development services" but works with developers on "site layout, unit mix, office layout, signage, and forecasting" and requires a signed management agreement before evaluating a site — https://www.cubesmart.com/self-storage-management/faqs/
- Trade area usually a three-mile radius (smaller in dense metros); population >30,000 strong, >20,000 acceptable — Inside Self-Storage, https://www.insideselfstorage.com/site-selection/using-site-specific-and-market-driven-characteristics-to-choose-the-right-self-storage-parcel and https://www.insideselfstorage.com/feasibility/solving-the-puzzle-of-self-storage-site-selection
- "a population of 30,000 or more in a three-mile radius, and limited competition" as the ideal (April 2024) — Modern Storage Media, https://digital.modernstoragemedia.com/messenger/issue/april-2024ck/intricate-demand-dynamics
- Equilibrium ~8 sf per person; traffic target 15,000–20,000 cars per day; 75,000 VPD can make turning in/out difficult; local frontage counts matter more than interstate counts — Inside Self-Storage, https://www.insideselfstorage.com/site-selection/how-to-confidently-and-successfully-navigate-the-self-storage-site-selection-process and https://www.modernstoragemedia.com/msm-exclusives/is-it-a-great-site-factors-to-consider-before-developing-self-storage
- Yield: 13,000–15,000 sf per acre, so a 5-acre site yields ~65,000–75,000 sf NRA; sites should hold at least 60,000 sf rentable for scale — Inside Self-Storage (same articles as above)
- Per-capita supply is "a yellow flag, never a red or green light"; national average ~9.5 sf; top markets support new builds at 12+ sf because existing supply is functionally obsolete (April 2026) — Radius+, https://www.radiusplus.com/latest/stop-letting-sq-ft-per-capita-fool-you-what-top-self-storage-developers-measure-instead/
- Construction cost (updated Dec 8, 2025): single-story $50–$65/sf, multi-story $90–$120/sf; site development $4.25–$8/sf; up to 36 months for a 50,000 sf facility to reach 85% stabilized occupancy — Storable, https://www.storable.com/resources/learn/storage-facility-construction-cost/ ; vertical construction costs rose ~28% 2021–2025 — TractIQ/ARCO Murray via Inside Self-Storage, https://www.insideselfstorage.com/suppliers-products/tractiq-and-arco-murray-release-self-storage-construction-data ; 2026 guide: $45–$65/sf single-story, $70–$130+ multi-story — https://www.thepricer.org/cost-to-build-storage-units/

#### Inferences
- Each buyer type can be encoded as a scorecard of parcel attributes the platform already must hold: acreage, frontage/corner, VPD on frontage road, zoning permits use, 2–3 mile population and growth, daytime population, competitor radius and supply per capita, drive-thru/circulation geometry, utility availability. This is the "criteria engine" that lets a packager run one parcel against Food Lion, bank and storage profiles simultaneously.
- Bank and discount-grocer criteria rely heavily on VPD and corner/visibility; storage relies on 3-mile demographics and supply; grocers on trade-area households and parking. Data sourcing priorities differ per buyer type.

#### Gaps
- Food Lion/Ahold Delhaize, Publix and Harris Teeter publish no criteria I could access; the CRE HQ paywalled sheet or a broker relationship is needed.
- No bank publishes acreage/VPD minimums; listings and 2014 Chase data are proxies. Sprouts criteria surfaced in search summaries but the source page was not isolated, so they are omitted.
- Extra Space and CubeSmart publish no land/acreage criteria.

### KQ3. How brokers and land packagers assemble and present a portfolio; how buyers evaluate

#### Takeaway
Land packages are offering memoranda: executive summary, investment highlights, property overview (acreage, parcels, topography, dimensions), zoning and future land use, utilities at the lot line and capacity, aerials and survey, buyer profiles, comps, plus confidentiality boilerplate. Buyers evaluate via internal site scoring and a real estate committee; the LOI is the signal a site cleared committee.

#### Cited findings
- Real land OMs open with a table of contents and executive summary, then investment highlights, property overview, zoning, buyer profiles, pricing comparables; one includes infrastructure and phased development — examples: Cushman & Wakefield land OM, https://assets.cushmanwakefield.com/-/pmedia/212745/0/buffalo-creek_6710-cr-78_om-ta.pdf ; Northmarq development-site OM, https://images.loopnet.ca/d2/e7j1HPa76YJmp3dsMBdLS7YpQdINbMxn66-gzs67EII/OM%20%20Lakeside%20Village%20Dev%20Site%20%202550%20W%20400%20S%20%20Springville%20UT%20%20Northmarq.pdf ; development-site OM dated Sept 2025, https://images.loopnet.ca/d2/9wstnEJ2a5eaqbLCBK-yqK8CeY3HtWVvHfb-DbDxFkI/OM%20%20SkyRim%20Development%20Site%20%20Hurricane%20UT%20%20Sept%202025.pdf ; Matthews land auction OM (March 2025), https://matthews.com/wp-content/uploads/2025/03/LAND-FOR-AUCTION-Houston-TX-OM1.pdf
- Zoning gets its own section and zoning vs. future land use must be reconciled (one listing shows commercial future land use with industrial zoning) — https://images1.loopnet.com/d2/nFPjtbIMO13_HS56e-LnZoEclQXHiBitIQBCda9FVTw/Marketing%20BrochureFlyer.pdf
- Utilities: state what is at the lot line and whether capacity is sufficient, including the cost of reaching the parcel through adjacent land — Utah SITLA land RFP (Oct 2024), https://trustlands.utah.gov/wp-content/uploads/2024/10/RFP-Land-Offering-Affordable-Housing-Washington-County.pdf
- Summary tables carry acreage, parcel count, topography and lot dimensions — https://www.landwatch.com/api/documents/5768096043/RiversideMobileHomeEstatesOM.pdf
- Buyer-side: "The LOI is also the formal signal that a site has cleared internal approval"; the sequence is site scoring, then committee approval, then lease execution and build-out; the committee package "typically includes a site score and trade area analysis" with LOI terms — GrowthFactor, https://www.growthfactor.ai/resources/blog/letter-of-intent-commercial-real-estate
- LOIs "usually state they are not a binding contract" and provide a basis for the lease — WealthManagement.com, https://www.wealthmanagement.com/real-estate/considerations-for-retail-landlords-when-negotiating-letters-of-intent
- Median lease-completion time 35 days in one landlord program, with large grocery anchor deals about 50 days — ICSC, https://www.icsc.com/news-and-views/icsc-exchange/landlords-speed-store-openings-by-tailoring-leases
- Grocery-anchored center buyers publish acquisition criteria pages (e.g., Phillips Edison) — https://phillipsedison.com/acquisitions
- Broker transaction-management workflow (listing to close) — Buildout playbook, https://go.buildout.com/hubfs/Buildout%20Gated%20Resources/BO-Transaction_Mgmt_Playbook.pdf

#### Inferences
- The OM is a projection of the same parcel record the platform maintains; auto-generating a buyer-specific package (Food Lion view vs. storage view of the same parcel set) is a direct product feature, and the committee's "site score + trade area analysis" is exactly what a criteria engine outputs.

#### Gaps
- No published retailer committee calendar or days-from-package-to-vote; the ICSC lease timing is one program's data.

### KQ4. Where information is lost between stages; typical rework and delays

#### Takeaway
Delays are attributed to siloed acquisition/development/permitting teams, incomplete submittals that trigger extra review rounds (each costing months), pre-submission time that formal metrics never count, and utility data gaps that hit ~30% of projects. Timelines are non-linear: a deal that pencils at 14 months can die at 20.

#### Cited findings
- "where acquisition, development, and permitting teams operate in silos, progress stalls"; fix is standardized playbooks by market or product type (March 2026) — Commercial Observer / Milrose, https://commercialobserver.com/2026/03/milrose-insights-on-permitting-delays-quietly-derailing-development-timelines-across-u-s-markets/
- "One round less of review comments can shave a couple of months off the project timeline" — REBusiness Online, https://rebusinessonline.com/?p=321848
- "a deal that pencils at a 14-month timeline can fall apart at 20 months even with no other changes"; by submission "the most expensive variables are often already locked in" — TestFit, https://www.testfit.io/blog/permitting-the-hidden-deal-killer-most-developers-underprice (vendor blog)
- Austin: "it takes 3.5 additional months to receive site plan approvals in Austin in addition to the code mandated four month cycle" (2015 UT report) — https://repositories.lib.utexas.edu/bitstream/2152/32194/1/SHANNON-MASTERSREPORT-2015.pdf
- Permit-timeline studies exclude "community meetings or feasibility studies, which could add substantially to total development time" — Terner Center (2018), https://ternercenter.berkeley.edu/wp-content/uploads/pdfs/Goggin_Permitting_Timelines_July_2018.pdf
- Hawaii analysis assumes average permit processing of two quarters (180 days) and prices the excess — https://files.hawaii.gov/dbedt/economic/reports/building_permit_delays.pdf
- 30–43% of the difference between slowest and fastest US cities attributed to permit delays rather than construction time (UCLA Anderson, Nov 30, 2026) — https://www.anderson.ucla.edu/sites/default/files/document/2026-12/UCLA_Economic_Letter-Kung-Gabriel_11.30.26_FNL.pdf
- Entitlement risk reshaping industrial development (2025–26 trade coverage) — https://www.commercialsearch.com/news/is-entitlement-risk-reshaping-industrial-development/?f=yes
- Utility facility damage delayed contractors on about 30% of projects; inaccurate or missing utility location data a major cause — National Academies (2024), https://www.nationalacademies.org/read/27860/chapter/3
- A state DOT assigns a single Utility Coordinator as primary contact so the contract team has "no surprises" — Indiana DOT, https://www.in.gov/dot/div/contracts/standards/GIFE/AWPSECTION%2014.pdf
- Disconnected field/office systems and uncaptured as-builts leave the next phase "with outdated information" — Energy Central, https://www.energycentral.com/energy-biz/post/the-visibility-gap-delaying-utility-construction-projects-qBftOl0BDnL7hnQ
- Chicago Booth research program quantifying procedural hurdles ("Delay Tactics") — https://www.chicagobooth.edu/research/fama-miller/finance-research/funding/2024-25-research-funding/delay-tactics

#### Inferences
- The platform's highest-leverage anti-loss features: a single parcel/project record that carries diligence findings into design and permitting; a submittal-completeness checker per jurisdiction; a utility-availability record (provider, capacity letter, will-serve, locate status) attached to the parcel; and a schedule model that prices each extra review cycle in months and dollars.

#### Gaps
- No study quantifies information loss at team handoffs specifically; evidence is qualitative.

### KQ5. Project-management practices and templates (critical path, milestones, RACI)

#### Takeaway
Development teams use CPM Gantt schedules with milestone gates and RACI matrices; public templates exist (ClickUp, Jotform, Process Street) but none is asset-specific for pads, branches or storage, which is an opening for Land Logic.

#### Cited findings
- Critical path defined in a retail-center construction spec as "the longest continuous chain of activities through the network schedule that establishes the minimum overall Project duration and contains no float"; milestone is "a key or critical point in time for reference or measurement" — City of Portland (ME) Pinetree Shopping Center spec, https://parcelsfolder.portlandmaine.gov/Files/263A/263A%20A004/pdf%20050194%20&%20193/01320FL_.pdf
- Build schedules with the critical path method to see which activities control the timeline — https://thedigitalprojectmanager.com/project-management/real-estate-project-management/
- Generic templates: real estate development task plan (Gantt, critical path) — https://clickup.com/p/templates/project-management/real-estate-development-project-management-tasks-template ; retail park development task plan — https://clickup.com/p/templates/project-management/retail-park-development-project-management-tasks-plan ; RACI matrix for real estate developers — https://clickup.com/templates//raci-matrix/real-estate-developers ; Jotform development timeline board — https://www.jotform.com/board-templates/real-estate-development-timeline-template ; Process Street timeline template — https://www.process.st/templates/real-estate-development-timeline-template/
- CBRE retail project management includes schedule and milestone management, cost consultancy and construction administration — https://cbre.com/services/design-and-build/project-and-program-management/retail-investor-project-and-program-management
- Lender-published development checklist (Aug 2025) — https://pathwaylending.org/wp-content/uploads/2025/08/Pathway-to-Development_Checklist.pdf
- A municipal EDP development-process flow (May 2025) is a public example of a jurisdiction's stage/gate view — https://denisontx.org/wp-content/uploads/2025/05/EDP-Development-Process.pdf

#### Inferences
- Land Logic should ship opinionated, asset-type templates (grocery pad, bank branch, storage) whose tasks are pre-wired to jurisdiction steps (rezoning, site plan, driveway, E&SC, PCSO, building permit) and to third-party report lead times, with RACI roles matching the participant list (broker, developer, retailer RE manager, civil, land-use attorney, surveyor, environmental, GC, lender).

#### Gaps
- No public retail-pad or storage-specific milestone checklist was found.

### KQ6. Preconstruction and construction-phase management; handoffs to support rather than replace

#### Takeaway
Preconstruction centers on GC selection and a GMP contract lenders require before sizing a construction loan; construction is governed by draw requests against a draw schedule and lien waivers (the leading cause of draw delays); closeout runs punch list -> final inspections -> certificate of occupancy -> retainage release. These are mature, document-heavy workflows owned by GCs, lenders and inspectors — the platform should ingest and track, not re-implement.

#### Cited findings
- AIA owner-developer construction contract guide (contract families for developers) — https://learn.aiacontracts.com/guides/owner-developer-construction-contracts/
- A GMP has the CM commit to a capped price; the CMAR "assumes the risk for delivering the project within the budget"; lenders generally want a licensed GC on a GMP contract before sizing the loan; GMP/fixed price "reduces cost uncertainty and protects the lender" — CLS CRE, https://clscre.com/blog/construction-loan-process-explained.html
- Construction loans are "drawn down in stages as construction progresses"; typical loan-to-cost 55–75%, LTV capped ~70–75% — Aspire, https://aspireapp.com/en-us/blog/commercial-construction-loans (fintech explainer)
- "Lien waivers are the leading cause of draw delays on commercial construction loans industrywide" — Built/Bisnow, https://www.bisnow.com/studio-b/national/construction-development/construction-project-operations-capital-built-technologies
- Loan docs include a detailed draw schedule, construction timeline and milestone requirements; post-close draw policies — Land Gorilla, https://landgorilla.com/cre/policies-procedures-cre-post-close/
- Lender construction-loan document checklist — Live Oak Bank, https://resources.liveoak.bank/hubfs/construction-loans/Combined-Docs.pdf ; AGC Guide to Construction Financing — https://agc.org/sites/default/files/Images/Construction%20Markets/AGC%20Guide%20to%20Construction%20Financing%202nd%20Edition-FINAL%20%282%29.pdf
- Closeout: punch list from the substantial-completion walkthrough; unresolved items delay final inspections and retainage — Procore, https://procore.com/library/construction-closeout ; final inspection by the local building authority "is usually the last requirement for obtaining a certificate of occupancy" — https://www.procore.com/library/final-inspection ; temporary CO keeps closeout moving — https://www.procore.com/library/certificate-of-occupancy
- "the lender will probably not release retainage (up to 10% of contract amount) until the certificate of substantial completion and certificate of occupancy are received" — LISC, https://lisc.org/charter-schools/understanding-your-needs/construction/project-close-out-and-occupancy
- Seven-step closeout guide — Autodesk, https://www.autodesk.com/blogs/construction/project-closeout/
- Retainage held for liens is separate from amounts withheld for punch list work (Sept 2025 state guidance) — Louisiana FPC, https://www.doa.la.gov/media/eabli3t3/16_pre-close_out_conference-9-2025.docx
- Owner-side closeout manual (2025) — William & Mary DCM Ch. 14, https://www.wm.edu/offices/architect/design-construction/references/_documents/dcm-and-addenda/2025-dcm-chapters/2025-dcm-14_construction-project-closeout_rev1026.pdf

#### Inferences
- Handoffs to support, not replace: (a) design-to-bid (plans/specs -> GC bids -> GMP), (b) GMP-to-lender (budget, schedule, contracts -> loan sizing), (c) monthly draw (pay app + lien waivers + inspection -> funding), (d) inspections/CO (jurisdiction portals), (e) closeout package (as-builts, warranties, O&M) -> owner/tenant delivery. The platform should hold the milestone, the document and the status, and integrate with Procore/lender draw systems rather than compete with them.

#### Gaps
- No bank-branch or storage-specific preconstruction schedule benchmarks beyond the vendor figures in KQ2.

### KQ7. North Carolina / Charlotte-region specifics

#### Takeaway
Charlotte offers crisp, citable gates: rezoning "four to six months at a minimum" with 16-application monthly intake; commercial site plan review after entitlement, electronic via Accela, 2.5-cycle goal, $500 expedite; NCDOT driveway permits 6–8+ weeks after city review, TIA threshold 3,000 daily trips; E&SC plans required at 1 acre disturbed, submitted 30 days before disturbance, run by Mecklenburg's delegated program; PCSO manual effective June 5, 2023; LUESA Express OnSchedule permits within two business days of approval.

#### Cited findings — zoning and rezoning
- "The time frame for rezoning is dependent upon the complexity of the rezoning petition, but generally the process takes four to six months at a minimum." — City of Charlotte rezoning application packet (July 1, 2026), https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-07-01-2026.pdf
- Planning staff accepts up to 16 rezoning applications each month; four meetings follow acceptance; conditional petitions need a second community meeting held no more than six months before the public hearing — same packet and April 2026 edition, https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-2026-04-09.pdf
- Conditional rezoning (site plan required, site-specific conditions) for sites under 10 acres; Tier 3 for 10+ acres — Rezoning Glossary (July 16, 2026), https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Glossary-2026-07-16.pdf
- Older estimate: minimum 3–4 months, possibly 6+ (2020) — Poyner Spruill Rezoning 101, https://www.poynerspruill.com/wp-content/uploads/2020/08/Rezoning-101-Presentation.pdf (dated; superseded by 2026 packet)
- The UDO took effect June 1, 2023 and was designed to reduce the need for conditional rezonings — Walker Consultants, https://walkerconsultants.com/what-does-charlottes-new-udo-mean-for-you/ ; example petition page format — https://www.charlottenc.gov/Growth-and-Development/Planning-and-Development/Rezoning/2025/2025-047

#### Cited findings — site plan and building permit
- Commercial site plans "are to be submitted for review and approval to Land Development after land entitlement"; Accela "Required Submittal Verification Application" determines whether review is needed (grading of one acre is a trigger); LUESA handles floodplain permits; CATS reviews projects near its corridors — https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review
- "Land Development Division requires electronic submittal of plans and no paper plans will be accepted"; fees due at initial submittal; stated goal of commercial plan approval in 2.5 review cycles on average; comments returned as redlines in Accela — https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/Detailed-Review
- Expedited review: "An additional fee of $500 will be assessed in addition to the standard sketch plan review fees" — https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/AppsFees/Expedited-Commercial-Plan-Review
- Building permits can be filed concurrently but "cannot be issued by Code Enforcement until commercial plan approval has been granted by City Land Development Division, and/or the required holds on the building permits are released" — https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/Building-Permits
- Commercial zoning-only review via CLTZR application in Accela; major changes after approval trigger more city review — https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/Construction-Phase/Commercial-Zoning
- Mecklenburg LUESA Express OnSchedule: "Permits will be issued within 2 business days of plan approval"; premium fee; partial express may not qualify — https://code.mecknc.gov/plan-review/commercial/express-onschedule ; standard OnSchedule: "Most OnSchedule Plan Reviews entail no more than eight hours of review time for each trade" — https://code.mecknc.gov/plan-review/commercial/on-schedule ; Preliminary OnSchedule meeting lead time 1–2 weeks — https://code.mecknc.gov/plan-review/commercial/preliminary-on-schedule ; small commercial program targets review within five days of acceptance — https://code.mecknc.gov/plan-review/small-commercial ; A/E pass-rate incentive program — https://code.mecknc.gov/AE-Pass-Rate-Incentives-Program

#### Cited findings — NCDOT access and traffic
- "No fee is charged by NCDOT for applying for a driveway permit"; a construction inspection fee applies; status trackable on NCDOT Connect — NCDOT Driveway Permit FAQ, https://connect.ncdot.gov/municipalities/Utilities/UtilitiesDocuments/Driveway%20Permit%20-%20FAQ.pdf
- In Charlotte the city reviews the commercial plan first, then the applicant delivers plan sets and the city-signed application to the NCDOT district office; "the NCDOT approval process may take six to eight weeks or longer" — https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/Driveway-Permits
- Fayetteville requires a $50 check to NCDOT and two wet-signed applications with two full plan sets; site plan approval "does not guarantee approval of a Driveway Permit" — https://fayettevillenc.gov/city-services/development-services/planning-zoning/udo-administrative-manual/development-review-procedures/driveway-permit
- "NCDOT's TIA trip threshold is 3,000 daily trips"; many municipalities are stricter; TIA may be required at District Engineer discretion — NCDOT TIA Checklist Instructions (2017), https://connect.ncdot.gov/resources/safety/Teppl/TEPPL%20All%20Documents%20Library/NCDOT%20TIA%20Checklist%20Instructions%207-21-2017.pdf ; background on driveway permits and the 2003 "Policy on Street and Driveway Access" — UNC SOG, https://canons.sog.unc.edu/2014/01/what-you-need-to-know-about-driveway-permits-and-road-access-part-i/
- Local thresholds are lower: Henderson County 1,000+ VPD or 100+ peak-hour trips — https://www.hendersoncountync.gov/code-document/42-135-traffic-impact-study ; Holly Springs full TIA at 1,000+ daily trips — https://www.hollyspringsnc.gov/DocumentCenter/View/996/200-Traffic-Study-Policy-Sup-19 ; Charlotte TIS process and guidelines — https://www.charlottenc.gov/files/sharedassets/city/v/1/growth-and-development/documents/smp/tisprocessandguildlines.pdf
- Pending: NC Senate Bill 388 (2025) includes a 10-business-day permit review provision — enactment status **unverified** — https://www.ncleg.gov/Sessions/2025/Bills/Senate/PDF/S388v1.pdf

#### Cited findings — erosion control and stormwater
- Mecklenburg County runs a delegated local E&SC program requiring a plan for "total land disturbance of 1 acre or more"; one 2024 example application was received 11/20/2023 and approved 12/4/2023 (single data point) — NCDEQ Q2 2024 local program review, https://deq.nc.gov/energy-mineral-and-land-resources/land-resources/sedimentation-control-commission/q2-2024-lp-review-mecklenburg/download
- Statewide: an E&SC plan "must be submitted at least 30 days before land disturbance begins" on sites over one acre — NCDEQ FAQ, https://deq.nc.gov/about/divisions/energy-mineral-and-land-resources/erosion-and-sediment-control/erosion-and-sediment-faqs ; applications and fees via the AccessDEQ portal — https://www.deq.nc.gov/about/divisions/energy-mineral-and-land-resources/erosion-and-sediment-control/erosion-and-sediment-control-forms ; NCDEQ E&SC express review guidance — https://www.deq.nc.gov/energy-mineral-and-land-resources/erosion-and-sediment-control/esc-express-review-guidance-document/open ; City of Charlotte E&SC page — https://www.charlottenc.gov/Services/Stormwater/Stormwater-Regulations/Erosion-and-Sedimentation-Control
- Charlotte Post-Construction Stormwater Regulations Administrative Manual, "June 2023 Version, Effective Date June 5, 2023", with a commercial/multi-family/non-residential section — https://www.charlottenc.gov/files/sharedassets/city/services/stormwater/documents/regulations/post-construction-administrative-manual-city-of-charlotte-udo.pdf ; PCSO page with permit flow chart and forms — https://www.charlottenc.gov/Services/Stormwater/Stormwater-Regulations/PCSO

#### Inferences
- A Charlotte-specific template can be fully wired today: rezoning (4–6+ months, monthly intake cap) -> site plan (Accela, 2.5 cycles) + concurrent building permit (LUESA) + NCDOT driveway (6–8+ weeks after city review) + E&SC (1-acre trigger, 30-day lead) + PCSO -> permits -> construction -> CO. Each is a trackable gate with a published owner and portal.

#### Gaps
- No published standard OnSchedule turnaround in days; no Charlotte Water capacity/will-serve process found; Mecklenburg E&SC review SLA and fee not found.

## Numbers and prices

| Item | Value | As-of date | URL |
|---|---|---|---|
| PSA due diligence period (land, FL example) | 60–90 days | 2021 | https://beckerlawyers.com/wp-content/uploads/2021/06/Practical-Guidance-Commercial-Real-Estate-Development-FL.pdf |
| Unconditional site plan approval, grocery-anchored | 15–18 months | undated | https://chainstoreage.com/real-estate/best-practices-developing-grocery-anchored-centers |
| Phase I ESA cost | $1,000–$3,200 | undated | https://www.transect.com/insights/phase-1-esa |
| Phase I ESA cost / time | $2,000–$6,000; 2–4 weeks | undated | https://dealroom.net/blog/environmental-due-diligence |
| Phase I ESA turnaround | 10–15 business days | 2023-03-15 | https://www.fehrgraham.com/about-us/blog/phase-i-environmental-site-assessment-cost-fg |
| Phase II ESA | $5,000 and up; 3–5 weeks | undated / undated | https://www.transect.com/insights/phase-1-esa ; https://www.intertek.com/building/due-diligence/ |
| Geotechnical report | $8–12k (anecdotal) | undated | https://seandsweeney.substack.com/p/you-need-third-party-reports |
| ALTA survey | $2,000–$8,000+; 2–4 weeks | 2025–2026 | https://altalandsurvey.com/how-much-does-an-alta-survey-cost/ |
| ALTA survey (alt.) | $1,200–$3,000 | 2026 | https://latestcost.com/alta-survey-cost-price-budget-planning/ |
| Wetland delineation | $700–$850 (<5 ac); $15,000–$25,000 (large) | undated | https://oneanddoneprep.com/wetland-delineation-cost/ |
| Wetland delineation (alt.) | $4,000–$10,000 | 2026 | https://latestcost.com/wetland-delineation-cost-pricing/ |
| Simple TIA consultant cost | "starts at a few thousand dollars" | 2015 | https://ced.sog.unc.edu/2015/10/traffic-impact-analysis-reducing-the-uncertainty-of-development |
| Austin TIA review fee, 5,001–15,000 trips/day | $31,035 | current listing (verify) | https://austintexas.gov/node/58633 |
| NCDOT TIA threshold | 3,000 daily trips | 2017 doc | https://connect.ncdot.gov/resources/safety/Teppl/TEPPL%20All%20Documents%20Library/NCDOT%20TIA%20Checklist%20Instructions%207-21-2017.pdf |
| Charlotte rezoning duration | 4–6 months minimum | 2026-07-01 | https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-07-01-2026.pdf |
| Charlotte rezoning intake cap | 16 applications/month | 2026 | https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-2026-04-09.pdf |
| Charlotte site plan review goal | 2.5 review cycles avg | current page | https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/Detailed-Review |
| Charlotte expedited review fee | +$500 | current page | https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/AppsFees/Expedited-Commercial-Plan-Review |
| NCDOT driveway permit (Charlotte) | 6–8 weeks or longer; no NCDOT application fee | current page | https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/Driveway-Permits |
| E&SC plan trigger / lead time | 1 acre disturbed; submit 30 days before | 2024 / current | https://deq.nc.gov/energy-mineral-and-land-resources/land-resources/sedimentation-control-commission/q2-2024-lp-review-mecklenburg/download ; https://deq.nc.gov/about/divisions/energy-mineral-and-land-resources/erosion-and-sediment-control/erosion-and-sediment-faqs |
| Charlotte PCSO manual effective date | June 5, 2023 | 2023 | https://www.charlottenc.gov/files/sharedassets/city/services/stormwater/documents/regulations/post-construction-administrative-manual-city-of-charlotte-udo.pdf |
| LUESA Express OnSchedule permit issuance | within 2 business days of approval | current page | https://code.mecknc.gov/plan-review/commercial/express-onschedule |
| Austin site plan overrun | +3.5 months beyond 4-month cycle | 2015 | https://repositories.lib.utexas.edu/bitstream/2152/32194/1/SHANNON-MASTERSREPORT-2015.pdf |
| Permit delay share of city speed gap | 30–43% | 2026-11-30 | https://www.anderson.ucla.edu/sites/default/files/document/2026-12/UCLA_Economic_Letter-Kung-Gabriel_11.30.26_FNL.pdf |
| Utility damage delays | ~30% of projects | 2024 | https://www.nationalacademies.org/read/27860/chapter/3 |
| Aldi / Lidl traffic minimum | >20,000 VPD | current pages | https://corporate.aldi.us/real-estate/property-requirements ; https://lidl.com/assets/siterequirements.pdf |
| Grocery parcel size | ~1–3 acres; 0.9 ac/15k sf; 1.8 ac/30k sf | undated | https://www.seattle.gov/documents/departments/opcd/ongoinginitiatives/delridgeactionplan/n-delridge-store-analysis.pdf |
| New Food Lion store size | ~42,000 sf | 2026-01 | https://www.yahoo.com/news/articles/food-lion-plans-four-carolinas-094708509.html |
| Food Lion 2026 openings | 10 (4 in Q1 + 6 later; Charlotte Oct 7) | 2026-09-15 | https://theshelbyreport.com/2026/09/15/food-lion-adding-6-more-stores-reaching-10-new-in-26/ |
| Chase branch sites (2014) | 0.65 to just over 1 acre; 20-yr ground lease + 4x5 | 2014-12-03 | https://globest.com/2014/12/03/net-lease-tenant-profile-chase-bank/?amp=1 |
| Bank pad listings | 0.74–1.27 ac; 36,000–58,000 VPD | 2025–2026 | https://www.crexi.com/properties/2437930/texas-pnc-bank-solutions-center ; https://www.loopnet.com/Listing/2200-US-Highway-27-Clermont-FL/37999045 |
| Chase recent land buys | 0.32 ac (3,432 sf); 0.85 ac (3,000 sf); 1.02 ac | 2024-11 to 2025-02 | https://www.jaxdailyrecord.com/news/2025/feb/26/chase-to-build-in-atlantic-north-opens-in-college-park ; https://richmondbizsense.com/2024/11/20/chase-bank-lining-up-next-branch-in-chesterfield-county |
| Bank branch total project cost | ~$2.9M incl. soft costs and FF&E | 2026 | https://marketintelligence.turnerandtownsend.com/us-retail-banking-report-26/schedule-and-cost |
| Bank branch new-build timeline (vendor) | 14–18 months | 2023 | https://blog.dbsi.com/branch-transformation-blog/faq-building-a-branch-of-the-future |
| Bank construction cost escalation | 4–7%/yr | 2026 | https://www.jll.com/en-us/insights/retail-bank-branch-construction-cost-guide |
| Public Storage land minimum | 2+ acres; conversions 40,000–150,000 GSF | current page | https://publicstorage.com/real-estate/real-estate.html |
| Extra Space acquisition benchmark | 75,000 pop in 3 miles; ~75,000 NRSF | current page | https://www.extraspace.com/inside-exr/third-party-management/extra-space-storage-acquisitions-program/ |
| Storage trade-area population | >30,000 strong; >20,000 acceptable | undated / 2024 | https://www.insideselfstorage.com/feasibility/solving-the-puzzle-of-self-storage-site-selection ; https://digital.modernstoragemedia.com/messenger/issue/april-2024ck/intricate-demand-dynamics |
| Storage traffic target | 15,000–20,000 cars/day | undated | https://www.insideselfstorage.com/site-selection/how-to-confidently-and-successfully-navigate-the-self-storage-site-selection-process |
| Storage yield | 13,000–15,000 sf/acre; 5 ac -> 65–75k NRSF | undated | https://www.insideselfstorage.com/site-selection/using-site-specific-and-market-driven-characteristics-to-choose-the-right-self-storage-parcel |
| Storage supply per capita | ~8 sf equilibrium; ~9.5 sf national avg; 12+ in top markets | undated / 2026-04-07 | https://www.radiusplus.com/latest/stop-letting-sq-ft-per-capita-fool-you-what-top-self-storage-developers-measure-instead/ |
| Storage construction cost | $50–65/sf single-story; $90–120 multi; site dev $4.25–$8/sf | 2025-12-08 | https://www.storable.com/resources/learn/storage-facility-construction-cost/ |
| Storage lease-up | up to 36 months to 85% (50k sf) | 2025-12-08 | https://www.storable.com/resources/learn/storage-facility-construction-cost/ |
| Storage vertical cost increase | ~28% (2021–2025) | 2025 | https://www.insideselfstorage.com/suppliers-products/tractiq-and-arco-murray-release-self-storage-construction-data |
| Construction loan sizing | LTC 55–75%; LTV 70–75% | undated | https://aspireapp.com/en-us/blog/commercial-construction-loans |
| Retainage | up to 10% held until substantial completion + CO | undated | https://lisc.org/charter-schools/understanding-your-needs/construction/project-close-out-and-occupancy |
| Lease completion (one landlord program) | median 35 days; grocery anchors ~50 days | undated | https://www.icsc.com/news-and-views/icsc-exchange/landlords-speed-store-openings-by-tailoring-leases |
| Storage REIT acquisition process | 60–120 days | 2011 | https://www.insideselfstorage.com/self-storage-investing-real-estate/self-storage-reits-2011-overview-acquisitions-dominate-the-market-expect-more-of-the-same-this-year |

## Implications for Land Logic

1. **Model the lifecycle as gated stages with a persistent parcel record.** Every source describes LOI -> PSA/diligence -> entitlement -> closing -> precon -> construction -> closeout with documents as gate artifacts. The core data object should be the parcel/project, and each stage should add typed documents (LOI, PSA, Phase I, ALTA, geotech, wetlands, TIA, rezoning petition, site plan, driveway permit, E&SC approval, PCSO permit, building permit, GMP, draw packages, CO, closeout set) with status, owner and due date. (KQ1, KQ6)
2. **Build a buyer-criteria engine first; it is the packager's product.** Aldi/Lidl (>20,000 VPD, grocery zoning, retail node, density within 2 miles), bank pads (0.3–1.3 ac, hard corner, 36k–58k VPD, drive-thru circulation, daytime population, 5-minute drive time), storage (2+ ac, 20–30k+ pop in 3 miles, 15–20k VPD, ~8–9.5 sf/capita check, 13–15k sf/acre yield) are all computable from parcel geometry, AADT, Census/ACS, zoning and competitor layers the team's Esri background makes tractable. Ship profiles for Food Lion-type grocer, bank branch and storage on day one, editable per client because Food Lion's actual sheet is private. (KQ2)
3. **Auto-generate the offering memorandum/site package from the record.** OM structure is stable (summary, highlights, property facts, zoning vs. FLU, utilities at lot line and capacity, aerials/survey, comps, disclaimers). A one-click "package for buyer X" export (PDF/PPTX, and later a shareable web room) directly serves segment 1 and the "present inside the app" need of segment 2. Include the committee-ready site score and trade-area analysis. (KQ3)
4. **Treat information loss as the enemy: jurisdiction playbooks and completeness checks.** Each extra review round costs ~2 months; silos between acquisition, design and permitting are the named cause. Encode per-jurisdiction submittal checklists (starting with Charlotte/Mecklenburg/NCDOT/NCDEQ), require utility will-serve/capacity records before "Selection" closes, and surface diligence findings (wetlands, RECs, easements, access constraints) as constraints in the test-fit and site-plan stages. (KQ4)
5. **Ship asset-type schedule templates with real lead times.** Pre-populate critical paths: Charlotte rezoning 4–6+ months (monthly intake cap of 16), site plan 2.5 cycles, NCDOT driveway 6–8+ weeks after city review, E&SC 30-day lead at 1 acre, Phase I 2–4 weeks, ALTA 2–4 weeks, bank build 14–18 months, storage lease-up to 36 months. Make these parameters per jurisdiction so the "nimble" promise holds outside Charlotte. (KQ5, KQ7)
6. **Integrate with, do not replace, construction-phase systems.** GMP, draws, lien waivers, inspections, CO and retainage live in GC/lender/jurisdiction tooling (Procore, lender draw platforms, Accela). Land Logic should track milestones and documents and pull status via integrations/exports, which also satisfies segment 2's "output to existing infrastructure" requirement. (KQ6)
7. **Tiering map.** "Permit research intelligence" = jurisdiction playbooks, thresholds (3,000-trip TIA, 1-acre E&SC), fee schedules and portal status tracking; "test-fit automation" = yield checks against buyer prototypes (e.g., 42,000 sf grocer at 6/1,000 parking, 1-acre bank pad with 3 drive-thru lanes, 13–15k sf/acre storage). Both sit naturally above a free/base parcel-and-criteria tier. (KQ2, KQ7)
8. **Natural-language front end maps cleanly onto these objects.** "Find me 2–4 acre corners on roads over 25,000 VPD inside Mecklenburg zoned for grocery with no wetlands flags" and "what is blocking the Statesville pad?" are queries over the parcel record, criteria engine and gate statuses described above; the data model, not the UI, is what makes that possible.

## Open questions

- Food Lion / Ahold Delhaize actual site criteria (acreage, parking, VPD, co-tenancy, competition radius) — only available via paid retailer-requirements service or broker relationship. Who on the founder's prospect side can share the current sheet?
- Bank branch minimums (acreage, VPD, household/daytime population) — no bank publishes them; need interviews with bank real estate managers or a net-lease broker.
- Extra Space and CubeSmart land criteria (vs. acquisition criteria) — not published.
- Charlotte Water capacity/will-serve process and typical timing — not found.
- Mecklenburg County E&SC review SLA and fee schedule; LUESA standard OnSchedule turnaround in days — not published in retrieved pages.
- Whether NC S388 (10-business-day permit review) was enacted and what it covers — unverified.
- Local Charlotte-market 2026 bids for Phase I, ALTA, geotech, wetlands and TIA to replace the vendor ranges above.
- Retailer real estate committee cadence and days from package to decision — no public data.
- Bank branch build timeline beyond vendor (DBSI) figure; T&T 2026 report may have month counts behind the excerpt.
- Quantitative evidence on rework caused by handoff information loss — only qualitative sources found.

## Sources

1. https://developer.com/cre-development-process
2. https://legal.thomsonreuters.com/en/insights/documents/commercial-real-estate-development-key-elements-Ie79ccf076a3611e698dc8b09b4f043e0
3. https://legal.thomsonreuters.com/en/insights/articles/negotiating-commercial-real-estate-purchase-sale-agreements
4. https://beckerlawyers.com/wp-content/uploads/2021/06/Practical-Guidance-Commercial-Real-Estate-Development-FL.pdf
5. https://millmanland.com/company-news/real-estate-development-process/
6. https://www.prologis.com/what-we-do/resources/commercial-real-estate-development
7. https://pathwaylending.org/wp-content/uploads/2025/08/Pathway-to-Development_Checklist.pdf
8. https://chainstoreage.com/real-estate/best-practices-developing-grocery-anchored-centers
9. https://www.icsc.com/uploads/event_documents/Workshop_06_Retail_PSA_Materials.pdf
10. https://go.buildout.com/hubfs/Buildout%20Gated%20Resources/BO-Transaction_Mgmt_Playbook.pdf
11. https://www.transect.com/insights/phase-1-esa
12. https://dealroom.net/blog/environmental-due-diligence
13. https://www.fehrgraham.com/about-us/blog/phase-i-environmental-site-assessment-cost-fg
14. https://www.dillon.ca/esa/
15. https://www.intertek.com/building/due-diligence/
16. https://www.intertek.com/blog/2026/01-31-six-environmental-due-diligence-truths/
17. https://longmontcolorado.gov/wp-content/uploads/2024/12/Definitions-of-Assessments-Surveys-Plans.pdf
18. https://seandsweeney.substack.com/p/you-need-third-party-reports
19. https://altalandsurvey.com/how-much-does-an-alta-survey-cost/
20. https://altalandsurvey.com/?p=12065
21. https://latestcost.com/alta-survey-cost-price-budget-planning/
22. https://oneanddoneprep.com/wetland-delineation-cost/
23. https://latestcost.com/wetland-delineation-cost-pricing/
24. https://ced.sog.unc.edu/2015/10/traffic-impact-analysis-reducing-the-uncertainty-of-development
25. https://austintexas.gov/node/58633
26. https://wginc.com/what-is-a-traffic-impact-study/
27. https://corporate.aldi.us/real-estate/property-requirements
28. https://lidl.com/assets/siterequirements.pdf
29. https://www.seattle.gov/documents/departments/opcd/ongoinginitiatives/delridgeactionplan/n-delridge-store-analysis.pdf
30. https://crehq.com/?p=24786
31. https://www.yahoo.com/news/articles/food-lion-plans-four-carolinas-094708509.html
32. https://theshelbyreport.com/2026/01/15/food-lion-plans-four-store-openings-across-the-carolinas
33. https://www.grocerydive.com/news/food-lion-new-stores-north-carolina-south-carolina-first-quarter-2026/809986/
34. https://theshelbyreport.com/2026/09/15/food-lion-adding-6-more-stores-reaching-10-new-in-26/
35. https://www.grocerydive.com/news/food-lion-grows-store-footprint-carolinas-georgia-grocery/830604/
36. https://newsroom.foodlion.com/news-releases/news-release-details/food-lion-announces-continued-growth-new-stores-across-carolinas
37. https://jobs.rowanedc.com/companies/food-lion-3/jobs/80589526-real-estate-site-development-manager
38. https://www.supermarketnews.com/independents-regional-grocers/locating-the-location
39. https://www.safegraph.com/?p=1429
40. https://www.icsc.com/uploads/retailer_central/2016PND_retailercentral.pdf
41. https://globest.com/2014/12/03/net-lease-tenant-profile-chase-bank/?amp=1
42. https://www.crexi.com/properties/2437930/texas-pnc-bank-solutions-center
43. https://www.crexi.com/properties/2626026/florida-truist-jacksonville-fl-msa
44. https://www.loopnet.com/Listing/2200-US-Highway-27-Clermont-FL/37999045
45. https://www.crexi.com/properties/2616182/south-carolina-fifth-third-bank-ground-lease-affluent-charleston-site
46. https://richmondbizsense.com/2024/11/20/chase-bank-lining-up-next-branch-in-chesterfield-county
47. https://www.businessreport.com/realestate/chase-bank-buys-vacant-site-near-burbank-to-open-another-branch?amp=1
48. https://www.jaxdailyrecord.com/news/2025/feb/26/chase-to-build-in-atlantic-north-opens-in-college-park
49. https://media.chase.com/news/chase-celebrates-major-milestone-in-its-multi-billion-dollar-retail-expansion
50. https://news.yahoo.com/chase-bank-details-plan-add-103000848.html
51. https://www.bankingdive.com/news/jpmorgan-chase-160-branch-openings-2026/812460/
52. https://www.northmarq.com/sites/default/files/docs/Viewpoint-Retail-Bank-Growth-Jul2026.pdf
53. https://thefinancialbrand.com/news/banking-branch-transformation/retail-branch-strategies-banking-site-selection-73428
54. https://rentalrealestate.com/blog/what-branch-site-selection-strategy-covers-before-ground-breaks/
55. https://www.prosightfa.org/insights/betting-the-branch-and-the-dog-ten-things-to-consider-when-opening-a-branch/
56. https://thesiliconreview.com/2026/11/how-credit-unions-choose-the-right-site-for-a-new-branch-location
57. https://marketintelligence.turnerandtownsend.com/us-retail-banking-report-26/schedule-and-cost
58. https://www.jll.com/en-us/insights/retail-bank-branch-construction-cost-guide
59. https://blog.dbsi.com/branch-transformation-blog/faq-building-a-branch-of-the-future
60. https://blog.dbsi.com/hubfs/Q3-23%20Fusion%20Guide%20Budget%20Season-082123.pdf
61. https://bankingjournal.aba.com/2016/10/branch-costs-and-size-are-changing/
62. https://publicstorage.com/real-estate/real-estate.html
63. https://www.extraspace.com/inside-exr/third-party-management/extra-space-storage-acquisitions-program/
64. https://www.insideselfstorage.com/self-storage-investing-real-estate/self-storage-reits-2011-overview-acquisitions-dominate-the-market-expect-more-of-the-same-this-year
65. https://www.cubesmart.com/self-storage-management/faqs/
66. https://www.insideselfstorage.com/site-selection/using-site-specific-and-market-driven-characteristics-to-choose-the-right-self-storage-parcel
67. https://www.insideselfstorage.com/feasibility/solving-the-puzzle-of-self-storage-site-selection
68. https://www.insideselfstorage.com/site-selection/how-to-confidently-and-successfully-navigate-the-self-storage-site-selection-process
69. https://www.modernstoragemedia.com/msm-exclusives/is-it-a-great-site-factors-to-consider-before-developing-self-storage
70. https://digital.modernstoragemedia.com/messenger/issue/april-2024ck/intricate-demand-dynamics
71. https://www.radiusplus.com/latest/stop-letting-sq-ft-per-capita-fool-you-what-top-self-storage-developers-measure-instead/
72. https://www.storable.com/resources/learn/storage-facility-construction-cost/
73. https://www.insideselfstorage.com/suppliers-products/tractiq-and-arco-murray-release-self-storage-construction-data
74. https://www.thepricer.org/cost-to-build-storage-units/
75. https://assets.cushmanwakefield.com/-/pmedia/212745/0/buffalo-creek_6710-cr-78_om-ta.pdf
76. https://images.loopnet.ca/d2/e7j1HPa76YJmp3dsMBdLS7YpQdINbMxn66-gzs67EII/OM%20%20Lakeside%20Village%20Dev%20Site%20%202550%20W%20400%20S%20%20Springville%20UT%20%20Northmarq.pdf
77. https://images.loopnet.ca/d2/9wstnEJ2a5eaqbLCBK-yqK8CeY3HtWVvHfb-DbDxFkI/OM%20%20SkyRim%20Development%20Site%20%20Hurricane%20UT%20%20Sept%202025.pdf
78. https://matthews.com/wp-content/uploads/2025/03/LAND-FOR-AUCTION-Houston-TX-OM1.pdf
79. https://images1.loopnet.com/d2/nFPjtbIMO13_HS56e-LnZoEclQXHiBitIQBCda9FVTw/Marketing%20BrochureFlyer.pdf
80. https://trustlands.utah.gov/wp-content/uploads/2024/10/RFP-Land-Offering-Affordable-Housing-Washington-County.pdf
81. https://www.landwatch.com/api/documents/5768096043/RiversideMobileHomeEstatesOM.pdf
82. https://www.growthfactor.ai/resources/blog/letter-of-intent-commercial-real-estate
83. https://www.wealthmanagement.com/real-estate/considerations-for-retail-landlords-when-negotiating-letters-of-intent
84. https://www.icsc.com/news-and-views/icsc-exchange/landlords-speed-store-openings-by-tailoring-leases
85. https://phillipsedison.com/acquisitions
86. https://commercialobserver.com/2026/03/milrose-insights-on-permitting-delays-quietly-derailing-development-timelines-across-u-s-markets/
87. https://rebusinessonline.com/?p=321848
88. https://www.testfit.io/blog/permitting-the-hidden-deal-killer-most-developers-underprice
89. https://repositories.lib.utexas.edu/bitstream/2152/32194/1/SHANNON-MASTERSREPORT-2015.pdf
90. https://ternercenter.berkeley.edu/wp-content/uploads/pdfs/Goggin_Permitting_Timelines_July_2018.pdf
91. https://files.hawaii.gov/dbedt/economic/reports/building_permit_delays.pdf
92. https://www.anderson.ucla.edu/sites/default/files/document/2026-12/UCLA_Economic_Letter-Kung-Gabriel_11.30.26_FNL.pdf
93. https://www.commercialsearch.com/news/is-entitlement-risk-reshaping-industrial-development/?f=yes
94. https://www.nationalacademies.org/read/27860/chapter/3
95. https://www.in.gov/dot/div/contracts/standards/GIFE/AWPSECTION%2014.pdf
96. https://www.energycentral.com/energy-biz/post/the-visibility-gap-delaying-utility-construction-projects-qBftOl0BDnL7hnQ
97. https://www.chicagobooth.edu/research/fama-miller/finance-research/funding/2024-25-research-funding/delay-tactics
98. https://parcelsfolder.portlandmaine.gov/Files/263A/263A%20A004/pdf%20050194%20&%20193/01320FL_.pdf
99. https://thedigitalprojectmanager.com/project-management/real-estate-project-management/
100. https://clickup.com/p/templates/project-management/real-estate-development-project-management-tasks-template
101. https://clickup.com/p/templates/project-management/retail-park-development-project-management-tasks-plan
102. https://clickup.com/templates//raci-matrix/real-estate-developers
103. https://www.jotform.com/board-templates/real-estate-development-timeline-template
104. https://www.process.st/templates/real-estate-development-timeline-template/
105. https://cbre.com/services/design-and-build/project-and-program-management/retail-investor-project-and-program-management
106. https://denisontx.org/wp-content/uploads/2025/05/EDP-Development-Process.pdf
107. https://learn.aiacontracts.com/guides/owner-developer-construction-contracts/
108. https://clscre.com/blog/construction-loan-process-explained.html
109. https://aspireapp.com/en-us/blog/commercial-construction-loans
110. https://www.bisnow.com/studio-b/national/construction-development/construction-project-operations-capital-built-technologies
111. https://landgorilla.com/cre/policies-procedures-cre-post-close/
112. https://resources.liveoak.bank/hubfs/construction-loans/Combined-Docs.pdf
113. https://agc.org/sites/default/files/Images/Construction%20Markets/AGC%20Guide%20to%20Construction%20Financing%202nd%20Edition-FINAL%20%282%29.pdf
114. https://procore.com/library/construction-closeout
115. https://www.procore.com/library/final-inspection
116. https://www.procore.com/library/certificate-of-occupancy
117. https://lisc.org/charter-schools/understanding-your-needs/construction/project-close-out-and-occupancy
118. https://www.autodesk.com/blogs/construction/project-closeout/
119. https://www.doa.la.gov/media/eabli3t3/16_pre-close_out_conference-9-2025.docx
120. https://www.wm.edu/offices/architect/design-construction/references/_documents/dcm-and-addenda/2025-dcm-chapters/2025-dcm-14_construction-project-closeout_rev1026.pdf
121. https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-07-01-2026.pdf
122. https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-2026-04-09.pdf
123. https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Glossary-2026-07-16.pdf
124. https://www.poynerspruill.com/wp-content/uploads/2020/08/Rezoning-101-Presentation.pdf
125. https://walkerconsultants.com/what-does-charlottes-new-udo-mean-for-you/
126. https://www.charlottenc.gov/Growth-and-Development/Planning-and-Development/Rezoning/2025/2025-047
127. https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review
128. https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/Detailed-Review
129. https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/AppsFees/Expedited-Commercial-Plan-Review
130. https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/Building-Permits
131. https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/Construction-Phase/Commercial-Zoning
132. https://code.mecknc.gov/plan-review/commercial/express-onschedule
133. https://code.mecknc.gov/plan-review/commercial/on-schedule
134. https://code.mecknc.gov/plan-review/commercial/preliminary-on-schedule
135. https://code.mecknc.gov/plan-review/small-commercial
136. https://code.mecknc.gov/AE-Pass-Rate-Incentives-Program
137. https://connect.ncdot.gov/municipalities/Utilities/UtilitiesDocuments/Driveway%20Permit%20-%20FAQ.pdf
138. https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/Driveway-Permits
139. https://fayettevillenc.gov/city-services/development-services/planning-zoning/udo-administrative-manual/development-review-procedures/driveway-permit
140. https://connect.ncdot.gov/resources/safety/Teppl/TEPPL%20All%20Documents%20Library/NCDOT%20TIA%20Checklist%20Instructions%207-21-2017.pdf
141. https://canons.sog.unc.edu/2014/01/what-you-need-to-know-about-driveway-permits-and-road-access-part-i/
142. https://www.hendersoncountync.gov/code-document/42-135-traffic-impact-study
143. https://www.hollyspringsnc.gov/DocumentCenter/View/996/200-Traffic-Study-Policy-Sup-19
144. https://www.charlottenc.gov/files/sharedassets/city/v/1/growth-and-development/documents/smp/tisprocessandguildlines.pdf
145. https://www.ncleg.gov/Sessions/2025/Bills/Senate/PDF/S388v1.pdf
146. https://deq.nc.gov/energy-mineral-and-land-resources/land-resources/sedimentation-control-commission/q2-2024-lp-review-mecklenburg/download
147. https://deq.nc.gov/about/divisions/energy-mineral-and-land-resources/erosion-and-sediment-control/erosion-and-sediment-faqs
148. https://www.deq.nc.gov/about/divisions/energy-mineral-and-land-resources/erosion-and-sediment-control/erosion-and-sediment-control-forms
149. https://www.deq.nc.gov/energy-mineral-and-land-resources/erosion-and-sediment-control/esc-express-review-guidance-document/open
150. https://www.charlottenc.gov/Services/Stormwater/Stormwater-Regulations/Erosion-and-Sedimentation-Control
151. https://www.charlottenc.gov/files/sharedassets/city/services/stormwater/documents/regulations/post-construction-administrative-manual-city-of-charlotte-udo.pdf
152. https://www.charlottenc.gov/Services/Stormwater/Stormwater-Regulations/PCSO

## Verification (adversarial pass)

Independent re-check run 2026-12-27 via web search (WebFetch unavailable; page excerpts only). Fourteen decision-relevant claims were tested against primary sources, with the aim of refuting them. Verdicts: confirmed = independently supported by a primary source; needs_nuance = true in part but the note overstates, generalizes or misdates it; refuted = the note is wrong as written; unverified = no independent support found.

### Verdicts

1. **Aldi criteria (>20,000 VPD, grocery zoning, community/regional shopping district)** — **confirmed**. Aldi's page also states ±22,000 sf with a minimum of 95 dedicated parking spaces, 2.5-acre pads for purchase, 103 ft frontage, signalized full-access intersection preferred, and dense population within 3 miles (not 2); the page is roughly three years old. https://corporate.aldi.us/real-estate/property-requirements
2. **Lidl criteria (>20,000 VPD, dense population within 2 miles, grocery zoning, established retail)** — **needs_nuance**. The lidl.com PDF could not be retrieved; the criteria trace to Lidl's 2016 US launch (then 3.5 acres, 36,000 sf, 150 spaces, 3-mile density) revised in 2017 to a 2-mile radius and 100 spaces, and an undated Lidl brochure cites a 2-acre minimum for a 25,000–36,000 sf store. Treat the 2-mile and acreage figures as 2016–2017 vintage until the current PDF is opened. https://www.supermarketnews.com/new-stores/lidl-details-site-plans-for-u-s-expansion
3. **Public Storage: 2+ acres ground-up, 40,000–150,000 GSF conversions, "only REIT that acquires land and develops"** — **needs_nuance**. The acreage and conversion ranges appear only on Public Storage's marketing page (no filing confirms them); the "only REIT" line is vendor marketing and should not be repeated as fact. Year-end 2025 results do confirm an active development pipeline (3.5M NRSF, $609.9M). https://www.publicstorage.com/real-estate/real-estate.html
4. **Charlotte rezoning: "four to six months at a minimum"; 16 applications/month cap** — **confirmed**. Both figures are in the April and July 2026 packets; older (2014, 2020) sources said 3–4 months, so the city's own estimate has lengthened. https://ww.charmeck.org/docs/Rezoning/Landing%20Page/Rezoning-Application-Packet-07-01-2026.pdf
5. **Charlotte commercial plan review goal of 2.5 review cycles** — **confirmed**, with a material omission: each standard cycle is 15 business days, so the 2.5-cycle goal implies roughly 38 business days of city review time plus applicant resubmittal time; the expedited program shortens cycles two and three to 5–10 business days and excludes projects requiring NCDOT review. https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/Detailed-Review
6. **Charlotte expedited review surcharge of $500** — **unverified**. The cited page could not be surfaced; city fee schedules found show an optional expedited fee of $1,445 (FY2024, marked "temporarily suspended as of 7/1/2023"), a $560 expedited presubmittal meeting, and older $2,500/$5,000 RTAP expedited amounts, and no FY2026 schedule was found. Do not budget $500. https://www.charlottenc.gov/files/sharedassets/city/v/2/growth-and-development/documents/dev-center-fees/fy24_commercial-plan-fee-schedule.pdf
7. **NCDOT driveway permit 6–8+ weeks after city review; no NCDOT application fee; TIA threshold 3,000 daily trips** — **needs_nuance**. The 6–8 week estimate is the City of Charlotte's, on a page roughly 1,600 days old, not a current NCDOT SLA; the 3,000-trip threshold is confirmed in NCDOT's 2017 checklist and by UNC SOG but local thresholds (1,000 trips) are stricter; a construction inspection fee applies even though the application is free. https://www.charlottenc.gov/Growth-and-Development/Getting-Started-on-Your-Project/Commercial-Plan-Review/Driveway-Permits
8. **Food Lion new stores "approximately 42,000 sf"; 10 openings in 2026** — **needs_nuance**. The 42,000 sf figure was a spokesperson's description of one store (a former Bi-Lo in Field Plaza, Greenville SC), not a prototype size; Food Lion did not disclose square footage for its other 2026 openings. The 10-store count is confirmed, and later 2026 coverage says Food Lion will exceed it with five converted Winn-Dixie stores in Georgia. https://www.foxcarolina.com/2026/02/04/new-food-lion-store-coming-greenville/
9. **Bank branch total project cost ~$2.9M (Turner & Townsend 2026)** — **needs_nuance**. $2.9M is a blended average of ground-up (~$3.9M) and tenant-improvement (~$1.9M) new branches, inclusive of construction, FF&E and soft costs, from a consortium dataset that excludes retrofits; for a pad-site branch use ~$3.9M. https://marketintelligence.turnerandtownsend.com/us-retail-banking-report-26/schedule-and-cost
10. **Self-storage construction $50–65/sf single-story, $90–120/sf multi-story, site work $4.25–8/sf (Storable)** — **needs_nuance**. The single-story and site-work ranges are confirmed but are Storable relaying Mako Steel and The Parham Group; Storable's own newer startup guide gives $85–110/sf multi-story; all figures exclude land. https://www.storable.com/resources/storage-facility-construction-cost/
11. **"30–43% of the difference between slowest and fastest US cities attributed to permit delays" credited to UCLA Anderson (Kung & Gabriel, Nov 30, 2026)** — **refuted** (misattribution). The 30–43% figure comes from the D'Amico, Soltas and Wang working paper (60 cities, >1M permits, 2000–2025); the Kung–Gabriel UCLA Economic Letter is about 818 Los Angeles Planning Commission decisions. Cite the Princeton/Chicago Booth working paper, and label it unreviewed. https://www.chicagobooth.edu/review/slow-permit-slow-build
12. **Utility facility damage delayed contractors on ~30% of projects (National Academies 2024)** — **needs_nuance**. The 30% is a secondhand citation of an unnamed earlier study inside the NCHRP literature review (Report 27859), not a finding of the 27860 Guide; the Guide's own data are that inaccurate/incomplete utility data drive 23% of utility-relocation change orders and utility delays are 21% of all delays. https://www.nationalacademies.org/read/27859/chapter/11
13. **NC Senate Bill 388 (10-business-day NCDOT permit completeness review) — status**
 — **needs_nuance**. The bill was filed March 24, 2025, referred to Senate Rules on March 25, 2025, and no further action or enactment was found through the 2025 enacted-legislation summaries; treat it as not law. https://lrs.sog.unc.edu/node/559461
14. **Grocery-anchored "unconditional site plan approval can take 15–18 months" (Chain Store Age)** — **unverified**. The Chain Store Age article could not be located; the only corroboration found is a Bisnow South Florida piece quoting a 15–18 month minimum for site plan approvals in that market, so the figure is regional, not national. https://www.bisnow.com/news/south-florida/industrial/supermarket-strain-11299

Also spot-checked and **confirmed** against primary pages: Extra Space acquisition screen (75,000 people and $75,000 average household income within 3 miles, ~75,000 NRSF "ideally") https://www.extraspace.com/inside-exr/third-party-management/extra-space-storage-acquisitions-program/ ; NCDEQ E&SC plan at >1 acre submitted 30 days before disturbance (fee now $119/acre as of July 1, 2025; express program exception) https://www.deq.nc.gov/about/divisions/energy-mineral-and-land-resources/erosion-and-sediment-control/erosion-and-sediment-faqs ; Charlotte UDO effective June 1, 2023 https://www.charlottenc.gov/Growth-and-Development/Planning-and-Development/Planning/Unified-Development-Ordinance and PCSO manual effective June 5, 2023 ; LUESA Express OnSchedule permits "in most cases" within 2 business days (not guaranteed; partial reviews excluded) https://code.mecknc.gov/plan-review/commercial/express-onschedule ; Chase 1,000th expansion branch (July 31, 2025, opened in Charlotte) and 160+ branches planned for 2026 (Feb 18, 2026) https://media.chase.com/news/chase-to-open-more-than-160-branches-in-over-30-states-in-2026.

### Claims to treat with caution

- The $500 Charlotte expedited fee: unverified and contradicted by every fee schedule found; remove or re-source before it appears in the vision document.
- The UCLA Anderson attribution for 30–43%: wrong author and study; fix the citation.
- "~42,000 sf new Food Lion" is one conversion store, not a prototype; do not hard-code it into the test-fit profile without a broker-confirmed prototype.
- Lidl criteria are 2016–2017 vintage and were revised once already; the current PDF must be opened before encoding.
- Public Storage "only REIT that acquires land and develops" is vendor marketing.
- All third-party report prices (Phase I $1,000–$3,200 from Transect, geotech $8–12k from one blog, ALTA and wetlands from cost-guide sites) are vendor or low-authority figures; independent 2026 guides cluster Phase I at $2,000–$6,000 for commercial sites. Replace with Charlotte bids.
- Storage supply per capita: Radius+ says ~9.5 sf national average, but RentCafe uses ~7, GlobeSt ~4 and StorageCafe ~11 depending on method; there is no agreed national figure, so the criteria engine should let the client set the benchmark.
- Storable's multi-story range conflicts with Storable's own newer guide ($85–110/sf).
- The T&T $2.9M branch cost is a blend; ground-up is ~$3.9M.
- The 15–18 month site plan figure is corroborated only for South Florida.
- The National Academies 30% utility-delay statistic is a secondhand citation of an unnamed study.
- NCDOT 6–8 week driveway timing comes from a stale City page; no current NCDOT SLA was found.
- Dated sources still presented as current: Chase 2014 site profile, 2017 NCDOT TIA checklist, 2015 UNC TIA cost, 2011 Extra Space acquisition timing, 2016 ICSC retailer compendium.
- Items in the notes carrying no URL of their own: the 42,000 sf "new Food Lion" generalization in the Summary and KQ2 takeaway (the cited article covers one store), the "~0.3 acre" low end of bank pads (derived from one Jacksonville outparcel), and the Summary's "8–9.5 sf per capita" composite (two different sources, neither a national series).
- Marketing presented as fact: Public Storage "only REIT", GrowthFactor's LOI-as-committee-signal framing, TestFit's "14 months pencils, 20 months dies", Built/Bisnow "lien waivers are the leading cause of draw delays" (sponsored content), DBSI branch timelines.
