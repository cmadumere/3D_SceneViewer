# 05 — Generative test-fit and feasibility automation: vendors, algorithms, typologies, build-vs-partner

Research date: 27 December 2026. Sources are mostly 2025–2026; older material is flagged. Network constraint: vendor pages were read through search-engine page content, not direct fetches, so wording is as the search tool returned it. Anything I could not confirm is marked **unverified**.

## Summary

"Test-fit automation" in 2026 means a deterministic (mostly non-ML) constraint solver that takes a parcel polygon plus zoning/parking/program parameters and returns a site layout (parking field, drive aisles, building footprints/massing) with a yield table, in seconds, with CAD/BIM export. The market has split into three price bands: enterprise desktop solvers (TestFit Site Solver from $15,000/yr per organisation; its Parking Solver at $195/month), low-cost web feasibility tools (Deepblocks from $99.99/mo, Giraffe Core US$45/mo, Autodesk Forma Site Design $85/mo, Archistar from A$95/mo), and BIM-generation tools aimed at architects (Skema, Snaptrude, Hypar). None of the leaders publishes a general-purpose REST API for third parties to call their solver headlessly: TestFit exposes an MCP connector (announced 28 July 2026) that requires its desktop app; Giraffe and Forma offer iframe SDKs for apps that run *inside their* UIs; Deepblocks, Archistar, Snaptrude and Digital Blue Foam put "API" only in custom enterprise tiers. Retail pads, bank branches and self-storage — Land Logic's first customers — are poorly served: TestFit handles retail only through generic "Pad"/"Plaza" mass presets and has no self-storage typology (its support docs describe workarounds and state multi-level interior storage is unsupported). The core geometry for a first in-house version (setback envelope via negative buffer, parking rows by nested splits, pad placement, yield table) is well understood and covered by open-source libraries (Shapely/GEOS, GeoPandas, momepy, CGAL straight skeleton, Hypar Elements), while the academic literature confirms that tools handle numeric zoning limits well but fail on qualitative/spatial rules, so engineer review and concept-only framing are the norm. Recommended posture: build a narrow, typology-specific "Yield Sketch" engine for retail pad / bank / self-storage in-house, present outputs as concept-level with explicit assumptions, and offer TestFit (via MCP) or Giraffe/Forma as "export to" integrations for customers who already own them rather than embedding a vendor solver as the tier.

## Findings

### KQ1. Vendor landscape: what each generates, inputs, outputs/exports, pricing, API/SDK/embedding

#### Takeaway
Pricing is published for most vendors (table below). True headless APIs are rare; the integration surfaces that exist are (a) TestFit's MCP connector, (b) Giraffe and Forma iframe SDKs for apps hosted inside their UIs, (c) file exports (DXF/SKP/glTF/CSV/RVT). Several vendors' third-party listings conflict on API availability; where the vendor's own page says something, I prefer it.

#### Cited findings — TestFit (Dallas, TX)
- Official pricing: Site Solver "starting price of $15,000 per year per organization, billed annually, with unlimited users"; Site Solver Portfolio "starting at $20,000/year per org"; Parking Solver "$195/month billed monthly"; add-ons "Site Intelligence +$150/mo · Pro Forma +$170/mo · MCP Connection +$100/mo". Parking Solver is a direct purchase; Site Solver tiers go through a sales demo. — [TestFit pricing](https://www.testfit.io/pricing)
- A pricing tracker says Site Solver "rose from $10,000 to $15,000 per year" and lists Parking Solver at "$175 /mo, billed annually" (older/alternate billing term). — [pricingsaas.com](https://pricingsaas.com/companies/testfit)
- Exports: ".dxf (for CAD software)" and ".skp (for sketchup)", plus ".glTF (for saving 3D model views) .csv (for spreadsheets) .pdf"; Revit via "direct add-in". — [TestFit Site Solver](https://www.testfit.io/product/site-solver); [TestFit FAQ](https://support.testfit.io/knowledge/frequently-asked-questions-1) (FAQ page ~538 days old per search tool)
- DXF detail: floor plans "saved out to a layered DXF to an engineering scale of 1:1 where 1 is equal to 1 foot"; SKP saves 3D massing with each floor plate as a component. — [TestFit documentation](https://blog.testfit.io/documentation)
- API: third-party directories state "No, TestFit does not offer an API"; the official pricing page does not mention a traditional API. — [bim-stack.com](https://bim-stack.com/testfit); [TestFit pricing](https://www.testfit.io/pricing)
- MCP: "TestFit announced MCP support on July 28, 2026, and customers could connect Claude, ChatGPT, or other assistants starting August 5." "The AI assistant doesn't generate the geometry or the numbers; it passes along the desired outcome to TestFit's engine." The connector "runs through the desktop app, so that app must be installed and open"; included with Site Solver, add-on for Parking Solver. — [TestFit MCP blog](https://www.testfit.io/blog/testfit-mcp-feasibility-studies-in-plain-language); [No Trust Falls](https://www.testfit.io/news/no-trust-falls-testfits-mcp-keeps-ai-contained-in-reality)
- Typologies: "Higher Density, Lower Density, Parcels, Core-based, Garden Homes, Mass based Buildings, Industrial Buildings, and Datacenter." Retail is handled via mass-based presets: "Pad, which fills the site with parking and adds a single box for retail, and a Plaza preset that adds two retail boxes." — [TestFit typologies](https://www.testfit.io/typologies); [Building Typologies](https://support.testfit.io/knowledge/getting-started/building-typologies)
- Release 2.3 added tagging spaces as "retail, void, conditioned, or unconditioned" and single-loaded layouts. — [TestFit 2.3: Retail Space](https://www.testfit.io/blog/testfit-2-3-retail-space)
- Self-storage: no dedicated typology; workarounds use the Townhomes preset (retention removed, unit sized to storage, endcaps/balconies off) or the "Gurban preset with no building and custom parking stalls standing in for storage units"; "multi-level buildings with interior storage are not supported." — [Self-storage (Lower Density preset)](https://support.testfit.io/knowledge/can-testfit-accomplish-storage-units); [Self-storage with parking](https://support.testfit.io/knowledge/creating-a-self-storage-facility-in-testfit-with-parking-spaces)
- Engine: AEC Magazine — TestFit "is commonly assumed to be based on AI. In fact, it's mostly not AI at all"; a "goals-based solver"; the free tier's parking tool "only works in low-detail mode for custom parking stalls, vertical circulation and building core." — [AEC Magazine: TestFit runs free](https://aecmag.com/concept-design/testfit-runs-free); Engineering.com: the generative design "doesn't use machine learning". — [Engineering.com](https://www.engineering.com/a-first-look-at-testfit-generative-design/)
- Company: founded 2016 in Dallas by Clifton Harness (CEO) and Ryan Griege (CTO); first version "a humble command-line utility"; $20M Series A (2022, Parkway Venture Capital), ~$22M total; headcount reported as 31 (Built In, April 2026), 30 (Zippia), 62 (Latka) — conflicting. — [Built In](https://builtin.com/articles/testfit-gains-20m-real-estate-software-hiring-072722); [Dallas Innovates](https://dallasinnovates.com/dallas-real-estate-startup-testfit-lands-20m-to-make-construction-more-efficient/); [Built In profile](https://builtin.com/company/testfit/faq/stability-growth); [Latka](https://getlatka.com/companies/testfit.io)

#### Cited findings — Deepblocks (Miami, FL)
- Homepage: "Feasibility Studies: Focus 1 city $99.99 per month, Growth 4 cities $299.99 per month, Portfolio 12 cities $499.99 per month"; its DEV page gives "about 2 … about 14 … about 25 cities" at the same prices (conflict between two official pages). "Subscription pricing includes a usage allowance at a subsidized rate. On-demand spending covers usage beyond that allowance." AIM Deal Flow "$499/mo (AIM 2) and $3,999/mo (AIM 16)". "Site Selection, From $99.99/mo, Coming November 2026". — [Deepblocks](https://deepblocks.com/); [Deepblocks pricing](https://deepblocks.com/pricing); [Deepblocks DEV](https://deepblocks.com/dev); [Deal Flow](https://deepblocks.com/deal-flow/)
- API: homepage lists a "Product API"; AIM page says "API integrations… are available on request, and any third-party API costs are passed through to your team." A 2026 review says enterprise API access needs custom pricing; another says "no public API". — [Deepblocks](https://deepblocks.com/); [cresoftware.tech](https://cresoftware.tech/products/deepblocks/); [bestcre.com](https://bestcre.com/deepblocks-review-cre-ai)
- Coverage "US cities only, built on request"; return analysis "does not produce IRR or a multi-year cash flow". — [gridded.pro](https://gridded.pro/en/deepblocks-alternatives); [cresoftware.tech](https://cresoftware.tech/products/deepblocks/)

#### Cited findings — Giraffe (Sydney, AU; US presence)
- Self-serve page: Core "US$45 per month", Teams "US$1,500 per user per year"; Developer page: "$2,250 per user per year for businesses with 5 or fewer staff" (official pages conflict). EULA caps: "Core: 1 user; Teams: 1 – 10 users; Enterprise: unlimited". Industrial page lists "$ 4,990 per seat" 1-year subscription. — [Giraffe self-serve](https://www.giraffe.build/self-serve/); [Giraffe pricing](https://www.giraffe.build/pricing/); [Giraffe developer](https://giraffe.build/); [Giraffe EULA](https://www.giraffe.build/legal/eula/); [Giraffe industrial](https://www.giraffe.build/use-cases/industrial/)
- SDK: "This allows (web) developers to connect their own web app to the Giraffe platform… authentication, hosting, geometries, layers and more." Apps render "in an Iframe on the right of the screen"; npm `@gi-nx/iframe-sdk` and `@gi-nx/iframe-sdk-react`; `rpc.invoke('getLayerContents', …)` returns GeoJSON. Registering custom apps "is an add-on for Enterprise workspaces." — [Giraffe JS SDK](https://help.giraffe.build/en/articles/12038658-the-giraffe-javascript-sdk); [Build Your First App](https://help.giraffe.build/en/articles/12525764-build-your-first-app); [SDK Snippets](https://help.giraffe.build/en/articles/12525746-sdk-snippets); [Create an App](https://help.giraffe.build/en/articles/14421945-create-an-app)
- Trials: two-week free trial of Giraffe Design, no card; no trial for Teams. — [Giraffe self-serve](https://www.giraffe.build/self-serve/)

#### Cited findings — Archistar (Sydney, AU; US launch via Dallas/Austin)
- Pricing: free tier; "paid plans from A$95 a month for one state to A$595 a month nationally"; Professional A$345/mo; annual-billing equivalents A$79.17 / A$287.50 / A$495.83. "The generative 3D AI designer is available on every plan, including Free. Paid plans add unlimited use and export of designs to CAD-compatible file formats". Enterprise "custom enterprise edition (with specific data integrations and API support)". — [Archistar pricing](https://www.archistar.ai/pricing/); [anygen review](https://www.anygen.io/showcase/archistar-review/index.html); [datadrivenaec](https://datadrivenaec.com/tools/archistar)
- US: began "U.S. expansion" in Dallas, planning "Florida, California, North Carolina, Arizona, and Virginia 'in the coming year or so'" (article undated); raised "$11 million in June" for US expansion; City of Austin pilot (2023) then contract (2024) for AI permit assessment; product renamed "AI PreCheck (formerly eCheck)"; "Over 30 cities globally are now piloting or using Archistar". — [Dallas Innovates](https://dallasinnovates.com/australian-proptech-intelligence-platform-archistar-is-beginning-its-u-s-launch-in-dallas/); [PR Newswire 2023](https://www.prnewswire.com/news-releases/archistar-announces-pilot-with-the-city-of-austin-to-accelerate-property-assessment-process-301933816.html); [PR Newswire 2024](https://www.prnewswire.com/apac/news-releases/archistar-secures-contract-with-the-city-of-austin-for-groundbreaking-ai-powered-automated-building-permit-assessment-platform-302269544.html)

#### Cited findings — Autodesk Forma (Site Design)
- US price: "$85 a month", "about $700 a year", "$2,100 for three years" (product page updated within days of 27 Dec 2026); also in AEC Collection "$460 monthly, $3,675 annually, or $11,030 for 3 years". — [Forma Site Design overview](https://www.autodesk.com/products/forma-site-design/overview); [Buy Forma](https://www.autodesk.com/products/forma/buy)
- Extensions: built by hosting an HTML site loaded in an iframe; "default width is 260px"; placements: floating panel, left menu panel, right analysis panel; npm `forma-embedded-view-sdk`; calls like `Forma.geometry.getPathsByCategory`, `Forma.integrateElements.uploadFile` (GLB). — [Embedded views intro](https://aps.autodesk.com/en/docs/forma/v1/embedded-views/introduction); [Tutorial](https://aps.autodesk.com/en/docs/forma/v1/embedded-views/tutorial); [File explorer example](https://aps.autodesk.com/en/docs/forma/v1/embedded-views/examples/file-explorer)
- "Beginning December 16, 2026, the Design and Make Marketplace will be pausing new submissions of Autodesk Forma Site Design extensions"; private development and sharing unaffected. — [Welcome to Forma Site Design](https://aps.autodesk.com/en/docs/forma/v1/overview/welcome-to-forma/)
- Open code: GitHub org hosts `forma-dynamo-extension` and `public-api-examples`. — [github.com/spacemakerai](https://github.com/spacemakerai)
- Note: Autodesk moved Construction Cloud under the "Forma" brand in March 2026 (Forma Build "$1,400 per user per year"); the Forma Cost API (May 2026) belongs to that construction side, not site design. — [helonic.com](https://helonic.com/blog/autodesk-construction-cloud-pricing); [APS blog](https://aps.autodesk.com/blog/autodesk-forma-cost-api-new-enhancements-contracts-and-attributes)

#### Cited findings — Hypar
- Pricing (verified Sept 2026 per reviewer): Professional "$100 a month or $1,000 a year per user"; Studio "volume pricing for 20 or more seats"; free Personal limited to three projects, "not permitted for professional work". Older "$25 a month" figures do not match current docs. — [archpulse](https://www.archpulse.co/tool/hypar); [bimtoolshub](https://bimtoolshub.com/hypar)
- Focus has shifted to interior space planning/test fits; "teams wanting to write their own design logic should look elsewhere". — [archpulse](https://www.archpulse.co/tool/hypar)
- Open source: Hypar Elements, "The smallest useful BIM", C# on .NET, MIT licence, 420 stars; "a very simple hybrid BREP/CSG geometry kernel"; `Elements.Serialization.IFC` serialises a Model to IFC; glTF and JSON targets; NuGet `Hypar.Elements`. — [github.com/hypar-io/Elements](https://github.com/hypar-io/Elements)

#### Cited findings — Skema, Snaptrude, Digital Blue Foam, cove.tool
- Skema: Professional "$199 per month", "Team Starter Pack at $750 per month" (5 seats), enterprise 12+ custom; Nov 2026 listing "$199 a month, 30 day trial"; exports "a construction-document-ready, native Revit model"; Rhino integration; Skema for SketchUp "$349/year … Revit downloads up to 20,000 sq ft" (older). — [aecplustech compare](https://www.aecplustech.com/tools/compare/swapp,skema); [meltflexai](https://www.meltflexai.com/blog/best-ai-space-planning-tools-architects); [skema.ai](https://www.skema.ai/); [Skema Rhino](https://www.skema.ai/blog/skema-delivers-rhino-integration-ushering-in-a-new-era-of-ai-driven-bim-workflows); [datadrivenaec](https://datadrivenaec.com/tools/skema-for-sketchup)
- Snaptrude: free plan; individual ~$50–60/mo; "Organization pricing is $100 per month billed annually"; vs-Revit page shows "Professional $499" and "Organization $1,199" (conflict); native .rvt via Snaptrude Manager; "API access" only in custom Enterprise with SSO/SAML. — [Snaptrude vs Revit](https://www.snaptrude.com/vs/revit); [itechguides](https://www.itechguides.com/best/architectural-design-software/snaptrude/); [archigenai](https://archigenai.com/snaptrude-ai-bim-review-architects-2026.html)
- Digital Blue Foam: Starter "$29 / month with 1 seat"; Business and Enterprise tiers; "Overage: $0.95 per 1,000 tokens"; "API Access & Integrations" in Enterprise (page ~14 months old). Graphisoft partner extension. — [DBF pricing](https://www.digitalbluefoam.com/dbfmass/pricing); [Graphisoft partner page](https://www.graphisoft.com/partner-solutions/digital-blue-foam/)
- cove.tool (now "cove"): no published list pricing; REST API at developers.covetool.com for scripted geometry upload/analysis; drawing.tool launched as a free 3D modeller; energy/daylight/carbon focus, not site layout. — [cove newsroom](https://cove.inc/newsroom/cove-tool-announces-free-drawing-tool/); [apis.io](https://apis.io/providers/cove.tool/); [bimtoolshub](https://bimtoolshub.com/cove-tool)

#### Inferences
- The only vendor whose solver can be driven programmatically by an outside agent today is TestFit (MCP), and it is desktop-bound, so it cannot be used as a server-side engine for a multi-tenant SaaS.
- Giraffe/Forma SDKs let Land Logic appear *inside* those tools, not the reverse; they are channel plays, not embedding options.
- Low-cost web tools (Deepblocks, Giraffe Core, Forma, Archistar) set a price anchor around $45–$100/user/month for "massing + zoning" feasibility; a Land Logic test-fit tier priced above that must deliver typology-specific value (retail/bank/storage) or workflow integration.

#### Gaps
- No vendor terms-of-service text with a liability disclaimer was retrievable; see KQ5.
- Giraffe Teams price ($1,500 vs $2,250) and Deepblocks city counts conflict between the vendors' own pages — unresolved.
- Cove.tool, Skema and Snaptrude API pricing/limits not published.

### KQ2. Sidewalk Labs Delve and discontinued tools: what happened, lessons

#### Takeaway
Delve was not shut down for product reasons that anyone documented; it was folded into Google with the rest of Sidewalk Labs when Alphabet dissolved the unit in December 2021. No founder/user post-mortem specific to Delve was found; lessons must be inferred.

#### Cited findings
- Alphabet announced on 16 December 2021 that it was folding Sidewalk Labs into Google, consolidating "businesses that aren't making money", as CEO Dan Doctoroff stepped down after "a potentially terminal medical diagnosis". — [CNBC](https://www.cnbc.com/2021/12/16/alphabet-to-fold-sidewalk-labs-into-google-as-doctoroff-steps-down.html); [Engadget](https://www.engadget.com/sidewalk-labs-products-google-alphabet-151740698.html)
- Doctoroff's letter: "Starting next year, Sidewalk products Pebble, Mesa, Delve, and Affordable Electrification will join Google"; Canopy Buildings spun out separately. Delve "launched in October 2020, is a tool to help developers, architects and urban designers discover optimal design choices for neighborhood projects." — [Smart Cities Dive](https://www.smartcitiesdive.com/news/sidewalk-labs-to-fold-its-smart-city-products-into-google/611681/); [9to5Google](https://9to5google.com/2021/12/16/sidewalk-labs-google-2/)
- Google's 2022 blog confirms "In December 2021, we announced that Sidewalk Labs would join Google." — [Google blog](https://blog.google/company-news/outreach-and-initiatives/sustainability/how-sidewalk-labs-is-helping-make-cities-more-sustainable-in-2022/)
- Delve's method: explored "millions of design possibilities for a project before spitting out a set of optimal solutions" and "mimics human aesthetic insight". — [ArchDaily, Oct 2020](https://www.archdaily.com/949392/sidewalk-labs-reimagines-urban-planning-with-new-delve-generative-design-tool); [RIBA Journal](https://www.ribaj.com/spec/delve-generative-urban-design-tool-artificial-intelligence-google-sidewalk-labs/)
- Tool directories say Delve "was absorbed into the Google Earth team" and "many of Delve's original generative design capabilities are no longer publicly accessible in the same form" (secondary sources, no official citation). — [datadrivenaec](https://datadrivenaec.com/tools/delve-by-sidewalk-labs); [aecplustech](https://www.aecplustech.com/tools/delve)
- Broader Sidewalk lessons (RICS, about Toronto, not Delve): public consultation, and don't equate "smart" with technology. — [RICS](https://www.rics.org/news-insights/wbef/sidewalk-labs-and-toronto-waterfront)
- Contrast from a surviving vendor: TestFit's CEO said "TestFit is not going to generate the best solution" and frames the product as a feasibility tool, not a design replacement. — [Architect Magazine Q&A](https://www.architectmagazine.com/?p=345648)

#### Inferences
- Delve was a neighbourhood-scale, optimisation-first ("millions of options") tool bundled with a parent that lost strategic patience; the surviving tools (TestFit, Giraffe, Deepblocks) are parcel-scale, deterministic, fast, and sell to a defined buyer (developer/civil engineer). For Land Logic the lesson is to anchor the feature on one parcel, one typology, one decision ("does a 41,000 sf grocery box with 200 cars fit here?") rather than a design-space explorer.

#### Gaps
- No founder or user retrospective on Delve specifically was found; "lessons" above are inferred. Other discontinued tools (e.g. older parcel-feasibility startups) were not surfaced by searches — unverified whether any published post-mortems exist.

### KQ3. How the algorithms work and which open-source libraries help

#### Takeaway
The core pipeline is deterministic computational geometry: parse numeric zoning limits to parameters, offset the parcel for setbacks (negative buffer / straight skeleton), reserve easements and stormwater, place building footprints, fill residual area with parking rows via nested splits, check counts against ratios, and tabulate. Academic reviews and a Forma case study confirm that quantitative rules automate well and qualitative/spatial rules do not.

#### Cited findings
- Case study using Autodesk Forma Site Design under Polish local zoning: tools "correctly interpret quantitative planning parameters expressed as numerical thresholds" but "fail to enforce qualitative and spatial constraints." — [MDPI Urban Science 2025](https://www.mdpi.com/2413-8851/10/5/267)
- Reviews: Jiang et al., Progress in Planning vol. 180 (2024) 100795 covers problem formulation, design generation and decision-making; Chew et al., Automation in Construction (2024) 105638 reviews 85 papers on generative design in the built environment; a June 2025 review covers technical approaches to architectural spatial layouts. — [ScienceDirect (Chew et al.)](https://www.sciencedirect.com/science/article/pii/S0926580524003741); [JAABE 2025 review](https://www.tandfonline.com/doi/full/10.1080/13467581.2025.2512235)
- Parking layout optimisation: "A Branch-and-Cut Algorithm for the Optimal Design of Parking Lots with One-way and Two-way Lanes" (arXiv 2506.09961, code on GitHub, grid-based MIP). — [arXiv](https://arxiv.org/html/2506.09961v3)
- Underground parking layout generation via WaveFunctionCollapse (tile-based constraint propagation). — [ResearchGate](https://www.researchgate.net/publication/375779118_Underground_Parking_Layout_Generation_Based_on_the_WaveFunctionCollapse_Algorithm)
- A Python "Parking-Lot-Generator" repo uses Shapely for surface and garage layouts with curved aisles, setbacks/obstacles, metrics, FastAPI backend, 2D/3D views and CAD export (licence/maturity **unverified**). — [GitHub](https://github.com/lomeliaaron867-cmyk/Parking-Lot-Generator)
- Setbacks in Shapely: buffer "is defined as the Minkowski sum (or difference, for negative distance) of the geometry with a circle"; a mitre-joined negative buffer of a 10×10 square by 2 gives a 6×6 square; buffer by 5 yields empty. Known GEOS edge cases return a polygon instead of empty for some 4-sided inputs. — [Shapely buffer docs](https://shapely.readthedocs.io/en/2.0.6/reference/shapely.buffer.html); [GEOS ticket 1101](https://trac.osgeo.org/geos/ticket/1101); [Shapely issue 2009](https://github-redirect.dependabot.com/shapely/shapely/issues/2009)
- CGAL 2D Straight Skeleton "implements construction of straight skeletons as well as … polygon offsetting and straight skeleton extrusion"; interior offsets for polygons with holes via `create_interior_skeleton_and_offset_polygons_2`; C++ only, no official Python binding found. — [CGAL 6.1 docs](https://doc.cgal.org/6.1/Straight_skeleton_2/index.html)
- momepy: "toolkit for measuring dimensions of morphological elements"; morphological/enclosed tessellation; built on GeoPandas, PySAL; requires shapely>=2. OSMnx: "free, open-source, fully type-annotated package written in pure Python" for street networks and building footprints from OSM, on NetworkX/GeoPandas. — [momepy](https://github.com/u3ks/momepy); [OSMnx paper 2025](https://arxiv.org/pdf/2505.00736)
- Esri CityEngine has no built-in parking rule; community advice is "use multiple (nested) splits to divide your lot into rows and then into parking spots"; community-shared `Parking_Lot.cga` and `Parking_Garage.cga` exist (availability unverified). — [Esri Community](https://community.esri.com/t5/arcgis-cityengine-questions/how-can-i-add-a-parking-lot/td-p/748957); [Esri Community (2015)](https://community.esri.com/t5/arcgis-cityengine-questions/parking-lot/td-p/281183)
- ArcGIS Urban generates buildings "based on adjustable parameters like floor area ratio (FAR), maximum height, setback, and coverage"; capacity metrics (incl. required parking spots) exportable to Excel; a third-party source says it is included in the ArcGIS Professional Plus user type (no Esri list price found). — [Esri 3D scenario modeling](https://www.esri.com/en-us/arcgis/products/arcgis-urban/features/3d-scenario-modeling); [Springer 2021](https://link.springer.com/article/10.1007/s43762-021-00016-9); [bestcre review](https://bestcre.com/esri-arcgis-urban-review-cre-ai/)
- Zoning text to parameters: arXiv 2502.00008 (Feb 2025) used "ChatGPT-4 to extract recurring themes and terms" from US zoning codes and validated LLM classifications against human scoring for setbacks and FAR. Vendor blogs claim "90 to 95 percent" extraction accuracy (**unverified**); a planning source says "a planner or attorney still verifies the interpretation". — [arXiv 2502.00008](https://arxiv.org/html/2502.00008v1); [meltplan glossary](https://www.meltplan.com/glossary/ai-zoning-analysis)
- TestFit's planning assumption: "about 350 square feet per surface stall once its share of drive aisles is included, an assumption rather than a standard." — [TestFit blog](https://www.testfit.io/blog/most-efficient-parking-lot-layout)

#### Inferences (engineering sketch for a v1)
1. Inputs: parcel polygon (county GIS), zoning district → {front/side/rear setbacks, max height, max lot coverage, FAR, parking ratio per 1,000 sf, stacking spaces per drive-thru lane, landscape %/buffer widths}, program (prototype footprint W×D, drive-thru yes/no, dock side), site constraints (easements, floodplain, wetlands, stream buffers, road frontage/curb cuts).
2. Buildable envelope = parcel ∖ (setbacks via mitre negative buffer per edge class) ∖ easements ∖ environmental buffers.
3. Pad placement: orient prototype rectangle to the primary frontage; enumerate a small set of positions (front-loaded, rear-loaded, corner) rather than a continuous search; test drive-thru loop and truck path (WB-67 template) as polyline clearances.
4. Parking: fill residual polygon with rows of 90° stalls (9'×18' typical, 24' aisle — jurisdiction-specific) by nested splits along the long axis; count; compare to ratio; iterate pad position if short.
5. Allowances: subtract stormwater (BMP area as % of impervious, jurisdiction-specific) and required landscape islands/perimeter buffers; produce yield table (GLA, stalls, ratio achieved, impervious %, coverage %, FAR) and flag violations.
6. Self-storage: single-story drive-up = rows of 30–40' deep buildings with 25–30' drive aisles; multi-story = footprint × floors × net-to-gross efficiency (see KQ4 numbers).
- Shapely/GeoPandas (Python) or JSTS/Turf (browser) can implement 1–5; CGAL only if true mitred skeleton offsets are needed; Hypar Elements (C#) or IFC.js/Speckle for BIM/IFC export; glTF for the 3D viewer.

#### Gaps
- No published open-source library implements retail-pad or drive-thru layout end-to-end; the Parking-Lot-Generator repo's licence and maturity are unverified.
- Stormwater/landscape allowance heuristics are jurisdiction-specific; no general published factor was found.

### KQ4. Inputs and outputs retail developers, bank RE teams and self-storage developers expect

#### Takeaway
Retail and bank test-fits are driven by prototype footprints, parking ratios, drive-thru stacking and truck circulation rules that vary by jurisdiction; self-storage is driven by acreage-to-NRSF yield, net-to-gross efficiency and unit mix. Published numbers exist but disagree, so the engine must expose them as editable assumptions.

#### Cited findings — grocery / retail pads
- Food Lion: for its January 2026 Carolinas openings the chain "did not disclose investment totals or square footage"; each follows "Food Lion's current prototype"; a planned Hilton Head store ties to "a lease for a 41,000-square-foot store"; 2026 openings total 10. Older trade article (undated, likely decades old): standard stores "average 33,000 square feet". — [Shelby Report, Jan 2026](https://theshelbyreport.com/2026/01/15/food-lion-plans-four-store-openings-across-the-carolinas); [AOL/Island Packet](https://www.aol.com/articles/food-lion-try-again-hilton-144948116.html); [Supermarket News](https://www.supermarketnews.com/independents-regional-grocers/making-food-lion-roar)
- Parking ratios: one code lists general grocery at "5 spaces for every 1,000 square feet of Floor Area"; Phoenix "4 spaces per 1,000 square feet tenant leasable area, 4.5 spaces per 1,000 square feet for centers greater than 350,000 square feet"; another code tiers 4.5/4.0/3.5 per 1,000 by GFA band; industry summary "4.0 to 5.0 spaces per 1,000 GSF". — [ecode360](https://ecode360.com/37527636); [Phoenix](https://www.phoenix.gov/pddsite/Documents/4.3%20Day%201%20Self%20Cert%20Traffic.pdf); [ecode360 table](https://ecode360.com/28257564); [ARE prep](https://open-exam-prep.com/study-guides/are-ppd/zoning-land-use/parking-access-circulation)
- Publix site development checklist: truck path to rear for "AASHTO WB-67 vehicle, with a minimum inside turning radius of 50 feet"; "48-inch dock height"; truck landing pad slope capped at "2 inches in 60 feet". — [Publix checklist](https://corporate.publix.com/-/media/documents/design-construction-forms/pdf-forms/publix-site-development-checklist.ashx)
- Truck court: "a truck court depth of at least 120 feet is commonly cited as a minimum for efficient semi-trailer operations"; apron rule of thumb "longest possible truck length and multiplying by two, and adding a safety factor of about 5' - 10'". — [Link Logistics](https://www.linklogistics.com/news-insights/industrial-real-estate-101/what-is-a-loading-dock-a-guide-to-types-configurations-and-key-features/); [Blue Giant](https://www.bluegiant.com/architects/planning-and-design/dock-access/)

#### Cited findings — drive-thru stacking (banks, QSR)
- Monroe, NC: "minimum two (2) stacking spaces per dedicated drive-through lane" for banks/pharmacies; "minimum of four (4) stacking spaces for restaurants". — [Monroe NC code](https://codelibrary.amlegal.com/codes/monroe/latest/monroe_nc/0-0-0-69032)
- Lisbon, OH: banks/ATMs 3, restaurants 8 "measured from the first pick-up window"; Oxnard, CA: "stacking for five cars for each window at bank drive-thrus", fast food 3 between order board and window plus 5 behind; St Paul, MN: "four (4) stacking spaces per drive-through lane for banks, credit unions, and fast-food restaurants" (under review 2024); Marshalltown, IA: bank teller lane 5, plus "ten-foot-wide bypass lane"; Salt Lake City requires a bypass lane. — [Lisbon OH](https://codelibrary.amlegal.com/codes/lisbon/latest/lisbon_oh/0-0-0-22500); [Oxnard CA](https://codelibrary.amlegal.com/codes/oxnard/latest/oxnard_ca/0-0-0-79499); [St Paul memo](https://www.stpaul.gov/sites/default/files/2024-03/PC%20memo-%20Drive%20Throughs.pdf); [Marshalltown IA](https://codelibrary.amlegal.com/codes/marshalltown/latest/marshalltown_ia/0-0-0-23229); [Salt Lake City](https://codelibrary.amlegal.com/codes/saltlakecityut/latest/saltlakecity_ut/0-0-0-85837)

#### Cited findings — bank branch footprints
- Micro branches "typically ranging in size from 150 to 1,500 square feet"; example 556 sf with ITM, instant-issue card machine and drive-up ATM (Oct 2025). — [PCBB BID, 7 Oct 2025](https://www.pcbb.com/bid/2025-10-07-small-footprint-big-impact-the-micro-branch-strategy)
- Wells Fargo neighbourhood format "about 1,000 square feet, less than half the size of a typical… 3,000 to 4,000 square feet" (older, 2013–2014 reporting); average new branch "about 2,500 square feet" (date unclear); BMO studio "900± square feet… $450,000 to build". — [American Banker](https://www.americanbanker.com/issues/178_73/first-look-how-wells-fargo-envisions-a-smaller-branch-1058364-1.html); [Financial Brand (BMO)](https://thefinancialbrand.com/news/banking-branch-transformation/bmo-bank-studio-branch-29948); [Turner & Townsend US retail banking report](https://marketintelligence.turnerandtownsend.com/us-retail-banking-report-26/design-strategies)

#### Cited findings — self-storage
- Site size: single-story drive-up "2 to 4 acres for a 60,000 rentable-foot facility" or "four to six acres for 40,000 to 80,000 net rentable square feet"; multi-story "0.75 to 1.5 acres in dense markets", "80,000 or more rentable feet on a single acre", "3–5 story, 80,000–150,000 sq ft facility on 1–2 acre urban infill sites". — [Inside Self-Storage](https://www.insideselfstorage.com/development/building-your-first-self-storage-facility-understanding-development-fundamentals); [WealthManagement](https://www.wealthmanagement.com/real-estate/rising-to-the-challenge-building-a-multi-story-self-storage-facility); [build.inc 2026](https://build.inc/insights/self-storage-development-site-criteria-2026)
- Yield: "14,000–18,000 net rentable square feet per acre for single-story drive-up"; multi-story "20,000–40,000 rentable sqft per acre at 65–70% efficiency". — [selfstoragecosts.com](https://selfstoragecosts.com/design/); [usebuildgrade.com](https://www.usebuildgrade.com/self-storage-cost-calculator)
- Net-to-gross: "84%–86% for single-storey and 70%–72% for multi-storey" vs "80% for drive-up layouts against 73% for interior-corridor climate-controlled". — [storeganise](https://storeganise.com/blog/self-storage-facility-design); [selfstoragecosts.com](https://selfstoragecosts.com/design/)
- Target "approximately 80,000 net rentable square feet", "three stories or less"; unit-mix rent example "5x5 at $2.00, four 5x10s at $1.50, 10x10 at $1.25 and 10x20 at $0.88 per square foot"; supply benchmark "national average is around 7 to 8" NRSF per capita. — [MMCG feasibility](https://www.mmcginvest.com/self-storage-feasibility-study); [Wasatch Structures 2026](https://wasatchstructures.com/resources/feasibility-checklist)
- Cost ranges conflict widely: "$25 to $40 per square foot" single-story vs "$105–$145 per rentable sqft" single-story climate-controlled. — [Forge Buildings](https://forgebuildings.com/building-a-commercial-storage-building/); [usebuildgrade.com](https://www.usebuildgrade.com/self-storage-cost-calculator)

#### Inferences
- Output schema the first customers will expect: pad footprint (sf, dims), GLA/NRSF, stall count and achieved ratio, stacking spaces per lane, truck path pass/fail, impervious and coverage %, outparcel count/sizes for grocery-anchored sites, and for storage: NRSF by story, efficiency %, unit-mix table and NRSF/acre.
- Because codes differ town to town (Monroe NC banks = 2 stacking; Oxnard = 5), the zoning-parameter layer must be jurisdiction-keyed and editable, with provenance to the code section.

#### Gaps
- Food Lion's current prototype footprint is not public; the 41,000 sf figure is a single lease.
- No single 2025–2026 industry average for new bank branch size was found.
- Truck court depth for grocery specifically (vs industrial) not found; 120 ft is an industrial rule of thumb.

### KQ5. Accuracy and trust problems; how vendors present outputs

#### Takeaway
Users praise speed and ease and complain about missing features, limited customisation and irregular small lots; vendors position outputs as feasibility/concept-level with an architect or engineer still in the loop, and TestFit explicitly markets its MCP as keeping AI "contained" to a deterministic engine. No vendor publishes a formal accuracy metric.

#### Cited findings
- G2: 22 reviews, ~4.3 stars; pros "Ease of Use (9 reviews)", "Efficiency (5 reviews)"; cons "Missing Features (5 reviews)", "Limited Capabilities (3 reviews)"; a reviewer says modelling "can still be tricky and cumbersome" and "output data cannot be personalized". — [G2 reviews](https://www.g2.com/products/testfit/reviews); [G2 compare](https://www.g2.com/compare/revit-vs-testfit)
- Capterra (4 reviews, 4.0/5): limits on "combining parking types and on manually placing units and amenity spaces", "minor glitches and crashes that have become less frequent", "difficulty creating floor plans for small urban sites with unusual lot sizes". — [Capterra](https://www.capterra.com/p/232707/TestFit/); [Software Advice](https://www.softwareadvice.com/construction/testfit-profile/)
- A directory lists TestFit accuracy as "Not publicly specified"; TestFit's architect one-pager claims "78% of architects say TestFit increases the accuracy of feasibility studies" (marketing, methodology unknown). — [datadrivenaec](https://datadrivenaec.com/tools/testfit); [TestFit one-pager PDF](https://support.testfit.io/hubfs/MKT-One-Pagers/TestFit-One-Pager-Architects.pdf)
- 2026 TestFit ROI report: civil engineers 47% of respondents; self-reported time savings per feasibility study ~10 hours (civil), 16 (architects), 18 (developers); "All responses gathered are self-reported". — [TestFit 2026 ROI Report](https://support.testfit.io/hubfs/MKT%20-%20Marketing/MKT%20-%20eBook/2026%20TestFit%20ROI%20Report.pdf)
- Positioning: "TestFit doesn't replace the architect, it amplifies their role"; CEO: "TestFit is not going to generate the best solution." — [Substack review](https://daplaahteng.substack.com/p/testfit-designing-at-the-speed-of); [Architect Magazine](https://www.architectmagazine.com/?p=345648)
- MCP framing: "The AI assistant doesn't generate the geometry or the numbers"; headline "No Trust Falls: TestFit's MCP Keeps AI Contained in Reality". — [TestFit news](https://www.testfit.io/news/no-trust-falls-testfits-mcp-keeps-ai-contained-in-reality)
- Architosh (2021, older): "TestFit.io: Architecture needs a better user experience". — [Architosh](https://architosh.com/2021/04/testfit-io-architecture-needs-a-better-user-experience)
- Academic: Forma-based tools "fail to enforce qualitative and spatial constraints" (see KQ3). — [MDPI 2025](https://www.mdpi.com/2413-8851/10/5/267)

#### Inferences
- Trust is won by determinism, visible assumptions (e.g. TestFit's "350 sf per stall… an assumption rather than a standard"), and a clear handoff to licensed professionals; LLMs should drive parameters and narrate results, never draw geometry.

#### Gaps
- No Reddit threads on TestFit/Deepblocks/Giraffe surfaced via search (two attempts); practitioner candour is unrepresented.
- No vendor ToS/disclaimer language retrieved ("not a substitute for…"); treat as unverified.

### KQ6. Build in-house vs integrate a vendor: realistic effort

#### Takeaway
No source quantifies the effort to build a parcel-level parking-and-pad solver; the best calibration points are TestFit's history (command-line utility by two founders in 2016, ~$22M raised, ~30–60 staff a decade later for a multi-typology product) and the fact that the numeric core (buffers, splits, counts) is standard GIS geometry. A narrow v1 is tractable; parity with TestFit across typologies is not a reasonable goal.

#### Cited findings
- TestFit origins: "the first version of TestFit was a humble command-line utility" built by Griege for Harness; formed 2016; Series A $20M in 2022; headcount 31 (Built In, Apr 2026). — [Built In](https://builtin.com/articles/testfit-cto-ryan-griege-innovating-conservative-industry); [Built In profile](https://builtin.com/company/testfit/faq/stability-growth)
- Vendor integration surfaces available today: TestFit MCP (desktop-bound, +$100/mo or included with Site Solver), Giraffe iframe SDK (Enterprise add-on), Forma embedded-view SDK (marketplace submissions paused from 16 Dec 2026), Deepblocks "API integrations… available on request", DBF/Snaptrude/Archistar API in Enterprise tiers only. — see KQ1 sources.
- Open-source building blocks: Shapely 2 buffer/offset; GeoPandas; momepy tessellation; OSMnx context; CGAL straight skeleton (C++); Hypar Elements (MIT, IFC/glTF); branch-and-cut parking MIP code (arXiv 2506.09961). — see KQ3 sources.
- Literature confirms the tractable part is numeric constraints; qualitative constraints need humans. — [MDPI 2025](https://www.mdpi.com/2413-8851/10/5/267)

#### Inferences (effort, my estimate — not sourced)
- v1 "Yield Sketch" (single parcel, 90° surface parking, rectangular pad with configurable drive-thru loop and dock side, setbacks/easements, yield table, DXF/GeoJSON/glTF export): roughly 2–3 engineers for 3–4 months once zoning parameters are available as structured data; the zoning-parameter data layer is the larger and ongoing cost.
- Features that materially raise effort: angled/one-way parking and curved aisles, irregular/multi-frontage lots, grading and stormwater sizing, multi-story massing with cores, cost tables, and BIM-grade exports (RVT/IFC).
- Vendor embedding as *the* tier is not currently feasible (no multi-tenant server API); vendor *interoperability* (import TestFit DXF/CSV, push to Giraffe/Forma via their SDKs) is feasible and cheap.

#### Gaps
- No published engineering-effort benchmarks for site-layout solvers; the estimate above is judgement.

### KQ7. 3D visualisation fit (CesiumJS, ArcGIS Maps SDK, deck.gl, Three.js)

#### Takeaway
CesiumJS (Apache-2.0) is the usual choice for terrain + 3D Tiles globes; deck.gl (MIT) is a layer library best paired with MapLibre for extruded footprints and analytics; ArcGIS Maps SDK for JavaScript SceneView suits teams already in Esri, with ArcGIS Location Platform offering a free tier and pay-as-you-go. Given the team's 2017 ArcGIS 3D scene work, Esri is the lowest-friction start, but licensing cost per session/user at scale needs modelling.

#### Cited findings
- "CesiumJS is a full 3D engine that draws a WGS84 ellipsoid with terrain, a camera and a clock; global terrain, 3D Tiles and time dynamic scenes are where Cesium becomes necessary." — [giscarta comparison](https://giscarta.com/blog/mapping-libraries-a-practical-comparison)
- deck.gl "is usually paired with MapLibre for the basemap"; it "does not provide textured building models or global 3D building data out of the box". — [pistack comparison, June 2026](https://www.pistack.xyz/posts/2026-06-15-self-hosted-3d-geospatial-visualization-cesiumjs-deck-gl-kepler/)
- ArcGIS Maps SDK for JavaScript: "Enterprise-grade 3D via SceneView with deep ArcGIS integration and analysis widgets." Cesium Apache-2.0, deck.gl MIT; a listed "CesiumJS pricing starting at $149/mo" likely refers to Cesium ion hosting (**unverified**). — [awesomedataviz](https://awesomedataviz.com/compare/cesium-vs-deck-gl/); [giscarta 3D tools](https://giscarta.com/blog/5-gis-tools-for-3d-gis-visualization-in-2025)
- ArcGIS Location Platform: "each subscription includes a free tier — 250 MB feature service storage and 250 MB tile, file, and attachment storage (applied daily)"; "If your application uses more than the free tier in a given billing cycle, service access will be disabled unless you enable pay-as-you-go"; session-based basemap pricing added Oct 2025. — [ArcGIS Location Platform FAQ](https://location.arcgis.com/faq/); [pricing](https://location.arcgis.com/pricing/); [Esri announcement](https://www.esri.com/about/newsroom/announcements/esri-arcgis-location-platform-adds-session-usage-pricing-for-basemaps)
- ArcGIS Urban already renders zoning envelopes and generated buildings in 3D from FAR/height/setback/coverage parameters. — [Esri](https://www.esri.com/en-us/arcgis/products/arcgis-urban/features/3d-scenario-modeling)
- Export formats that feed any of these viewers: TestFit glTF; Forma GLB upload via SDK; Hypar Elements glTF/IFC. — [TestFit Site Solver](https://www.testfit.io/product/site-solver); [Forma file explorer example](https://aps.autodesk.com/en/docs/forma/v1/embedded-views/examples/file-explorer); [Hypar Elements](https://github.com/hypar-io/Elements)

#### Inferences
- Emit glTF/GLB (buildings) + GeoJSON (parking, pads, setbacks) from the solver so the same output renders in ArcGIS SceneView now and could move to CesiumJS/MapLibre+deck.gl later if Esri per-session costs or enterprise "PaaS" deployments make open-source preferable.

#### Gaps
- No per-request price for 3D scene layer hosting on ArcGIS Location Platform was retrieved; use the estimator on the pricing page.

## Numbers and prices

| Item | Value | As-of date | URL |
|---|---|---|---|
| TestFit Site Solver | Starting $15,000/yr per org, unlimited users, billed annually | Dec 2026 (search) | https://www.testfit.io/pricing |
| TestFit Site Solver Portfolio | Starting $20,000/yr per org | Dec 2026 | https://www.testfit.io/pricing |
| TestFit Parking Solver | $195/month billed monthly | Dec 2026 | https://www.testfit.io/pricing |
| TestFit add-ons | Site Intelligence +$150/mo; Pro Forma +$170/mo; MCP Connection +$100/mo | Dec 2026 | https://www.testfit.io/pricing |
| TestFit Site Solver price history | $10,000 → $15,000/yr; Parking Solver $175/mo billed annually | 2026 (tracker) | https://pricingsaas.com/companies/testfit |
| TestFit MCP launch | Announced 28 Jul 2026; available 5 Aug 2026 | Jul 2026 | https://www.testfit.io/blog/testfit-mcp-feasibility-studies-in-plain-language |
| TestFit parking assumption | ~350 sf per surface stall incl. aisles | undated blog | https://www.testfit.io/blog/most-efficient-parking-lot-layout |
| TestFit funding / staff | $20M Series A 2022; ~$22M total; 31 employees (Built In) | Apr 2026 | https://builtin.com/company/testfit/faq/stability-growth |
| TestFit reviews | G2 22 reviews ~4.3; Capterra 4 reviews 4.0 | Dec 2026 | https://www.g2.com/products/testfit/reviews |
| Deepblocks Feasibility Studies | Focus $99.99/mo (1 city); Growth $299.99 (4); Portfolio $499.99 (12) | Dec 2026 | https://deepblocks.com/ |
| Deepblocks DEV page city counts | ~2 / ~14 / ~25 cities at same prices (conflict) | Dec 2026 | https://deepblocks.com/dev |
| Deepblocks AIM Deal Flow | $499/mo (AIM 2); $3,999/mo (AIM 16) | Dec 2026 | https://deepblocks.com/deal-flow/ |
| Deepblocks Site Selection | From $99.99/mo, "Coming November 2026" | Dec 2026 | https://deepblocks.com/pricing |
| Giraffe Core | US$45/month | Dec 2026 | https://www.giraffe.build/self-serve/ |
| Giraffe Teams | US$1,500/user/yr (self-serve page) vs $2,250/user/yr ≤5 staff (developer page) | Dec 2026 | https://www.giraffe.build/pricing/ ; https://giraffe.build/ |
| Giraffe seat caps | Core 1; Teams 1–10; Enterprise unlimited | Dec 2026 | https://www.giraffe.build/legal/eula/ |
| Giraffe industrial seat | $4,990 per seat, 1-yr | Dec 2026 | https://www.giraffe.build/use-cases/industrial/ |
| Archistar plans | Free; A$95/mo (one state) to A$595/mo (national); Professional A$345/mo; annual A$79.17/A$287.50/A$495.83 | Dec 2026 | https://www.archistar.ai/pricing/ |
| Archistar US funding | $11 million raised "in June" for US expansion (article undated) | undated | https://dallasinnovates.com/australian-proptech-intelligence-platform-archistar-is-beginning-its-u-s-launch-in-dallas/ |
| Autodesk Forma Site Design | $85/month; ~$700/yr; $2,100/3 yr | Dec 2026 | https://www.autodesk.com/products/forma-site-design/overview |
| Autodesk AEC Collection | $460/mo; $3,675/yr; $11,030/3 yr | Dec 2026 | https://www.autodesk.com/products/forma-site-design/overview |
| Forma marketplace pause | New Site Design extension submissions paused from 16 Dec 2026 | Dec 2026 | https://aps.autodesk.com/en/docs/forma/v1/overview/welcome-to-forma/ |
| Forma embedded view default width | 260px | Dec 2026 | https://aps.autodesk.com/en/docs/forma/v1/embedded-views/introduction |
| Hypar Professional | $100/mo or $1,000/yr per user; Studio 20+ seats | verified Sep 2026 | https://www.archpulse.co/tool/hypar |
| Hypar Elements | MIT, C#, 420 stars | Dec 2026 | https://github.com/hypar-io/Elements |
| Skema | Professional $199/mo; Team Starter $750/mo (5 seats); SketchUp ext. $349/yr | Nov 2026 / older | https://www.meltflexai.com/blog/best-ai-space-planning-tools-architects |
| Snaptrude | Org $100/mo billed annually (reviews) vs "Professional $499 / Organization $1,199" (vendor page) | 2026 | https://www.snaptrude.com/vs/revit |
| Digital Blue Foam | Starter $29/mo 1 seat; overage $0.95 per 1,000 tokens; API in Enterprise | page ~14 months old | https://www.digitalbluefoam.com/dbfmass/pricing |
| Sidewalk Labs fold-in | Announced 16 Dec 2021; Delve launched Oct 2020 | Dec 2021 | https://www.cnbc.com/2021/12/16/alphabet-to-fold-sidewalk-labs-into-google-as-doctoroff-steps-down.html |
| Food Lion Hilton Head | 41,000 sf lease; 10 openings in 2026 | 2026 | https://www.aol.com/articles/food-lion-try-again-hilton-144948116.html ; https://theshelbyreport.com/2026/01/15/food-lion-plans-four-store-openings-across-the-carolinas |
| Grocery parking ratios | 5/1,000 (one code); Phoenix 4/1,000, 4.5 >350k sf; industry 4.0–5.0/1,000 GSF | various | https://www.phoenix.gov/pddsite/Documents/4.3%20Day%201%20Self%20Cert%20Traffic.pdf |
| Publix truck/dock | WB-67; 50 ft inside radius; 48-in dock; slope 2 in/60 ft | current checklist | https://corporate.publix.com/-/media/documents/design-construction-forms/pdf-forms/publix-site-development-checklist.ashx |
| Truck court | ≥120 ft commonly cited minimum | undated | https://www.linklogistics.com/news-insights/industrial-real-estate-101/what-is-a-loading-dock-a-guide-to-types-configurations-and-key-features/ |
| Drive-thru stacking, Monroe NC | Banks 2/lane min; restaurants 4 | current code | https://codelibrary.amlegal.com/codes/monroe/latest/monroe_nc/0-0-0-69032 |
| Drive-thru stacking, others | Lisbon OH banks 3 / restaurants 8; Oxnard CA banks 5/window; St Paul 4/lane | current/2024 | https://codelibrary.amlegal.com/codes/lisbon/latest/lisbon_oh/0-0-0-22500 |
| Bank micro-branch size | 150–1,500 sf; example 556 sf | Oct 2025 | https://www.pcbb.com/bid/2025-10-07-small-footprint-big-impact-the-micro-branch-strategy |
| Wells Fargo formats | ~1,000 sf neighbourhood vs 3,000–4,000 sf typical | 2013–14 (older) | https://www.americanbanker.com/issues/178_73/first-look-how-wells-fargo-envisions-a-smaller-branch-1058364-1.html |
| Self-storage single-story site | 2–4 acres / 60,000 RSF; or 4–6 acres / 40–80k NRSF | 2025–26 | https://www.insideselfstorage.com/development/building-your-first-self-storage-facility-understanding-development-fundamentals |
| Self-storage yield | 14,000–18,000 NRSF/acre single; 20,000–40,000 multi at 65–70% | 2026 | https://selfstoragecosts.com/design/ ; https://www.usebuildgrade.com/self-storage-cost-calculator |
| Self-storage net-to-gross | 84–86% single / 70–72% multi; or 80% vs 73% | 2025–26 | https://storeganise.com/blog/self-storage-facility-design |
| Self-storage target | ~80,000 NRSF; ≤3 stories | 2026 | https://www.mmcginvest.com/self-storage-feasibility-study |
| ArcGIS Location Platform free tier | 250 MB feature storage + 250 MB tile/file storage; pay-as-you-go beyond | 2025–26 | https://location.arcgis.com/faq/ |
| CesiumJS / deck.gl licences | Apache-2.0 / MIT | 2026 | https://awesomedataviz.com/compare/cesium-vs-deck-gl/ |

## Implications for Land Logic

1. **Do not plan to embed a vendor solver as the "test-fit automation" tier.** No leader offers a multi-tenant server API; TestFit's MCP requires its desktop app, and Giraffe/Forma SDKs host *your* app inside *their* UI. Embedding would also make the tier's unit economics hostage to $15,000/yr-per-org (TestFit) or per-seat vendor pricing.
2. **Build a narrow "Yield Sketch" engine for the first three typologies** (grocery/retail pad with outparcels, bank/QSR drive-thru pad, single- and multi-story self-storage). These are exactly where TestFit is weakest (generic Pad/Plaza presets; no storage typology; multi-level interior storage unsupported), so differentiation is real and the geometry is tractable with Shapely/GeoPandas (or JSTS/Turf client-side) plus a yield table.
3. **Make the zoning-parameter layer the strategic asset.** Codes differ town to town (Monroe NC banks need 2 stacking spaces; Oxnard needs 5). Store parameters jurisdiction-keyed with citation to the code section, let an LLM *propose* extractions from ordinance text (arXiv 2502.00008 shows GPT-4 extraction validated against humans) and require human confirmation before they feed geometry. This also feeds the "permit research intelligence" tier.
4. **Keep AI out of the geometry.** Follow TestFit's "No Trust Falls" pattern: natural language sets parameters and narrates results; a deterministic engine draws. Expose every assumption (sf/stall, aisle width, stacking count, efficiency %) as editable, and label outputs "concept-level yield study — not for permitting; requires licensed civil/architect review."
5. **Export first, integrate second.** Emit DXF (layered, 1 unit = 1 ft like TestFit), GeoJSON, CSV yield table, PDF board, and glTF/GLB. Add "send to TestFit via MCP", "open in Giraffe" (iframe SDK, Enterprise add-on) and "push to Forma" (embedded-view SDK; GLB upload) as integrations for enterprise clients who already own those tools — cheap, and a credible answer to "we already use X."
6. **Price the tier against the anchors.** Web feasibility tools cluster at $45–$100/user/month (Giraffe Core $45, Forma $85, Hypar $100, Deepblocks $99.99); TestFit's enterprise solver is $15k–$20k/yr per org. A Land Logic test-fit add-on in the $100–$300/seat/month band is defensible only if bundled with site data, portfolio packaging and permit intelligence.
7. **3D: start on ArcGIS Maps SDK SceneView** (team strength; free tier; ArcGIS Urban already proves the zoning-envelope visual), but design the solver output as glTF + GeoJSON so a CesiumJS or MapLibre+deck.gl viewer can be swapped in for the "PaaS"/self-hosted segment where Esri per-session costs or licensing reviews bite.
8. **Scope v1 realistically.** Rectangular pads, 90° surface parking, drive-thru loop and WB-67 truck path checks, setbacks/easements/buffers, impervious and coverage %, storage NRSF by story. Defer angled/curved parking, grading, stormwater sizing, multi-story cores, cost tables and RVT/IFC until customers ask. TestFit took a decade and ~$22M to reach its typology breadth; parity is not the target.
9. **Watch for the Delve failure mode.** Design-space explorers ("millions of options") at neighbourhood scale were not what the market kept paying for; the survivors answer one parcel, one prototype, one question in seconds.

## Open questions

- Does TestFit intend a server-side (non-desktop) MCP or REST endpoint? If so, partner economics could change.
- Deepblocks "Product API": is there documentation and is it callable for feasibility (massing) or only data? Also which city-count schedule is correct (1/4/12 vs ~2/~14/~25)?
- Giraffe Teams price: $1,500 or $2,250 per user per year? Does the Enterprise add-on for custom apps have a published fee?
- What are TestFit's, Giraffe's and Deepblocks' actual terms-of-service disclaimers (none retrieved)?
- Food Lion's current prototype footprint and parking expectation (41,000 sf is one lease, not a spec); the prospect can supply this directly.
- Which NC jurisdictions (Mecklenburg/Charlotte UDO, surrounding counties) publish machine-readable zoning parameters, and what stormwater/landscape allowance factors do local civil engineers use for concept yield?
- Is there an actively maintained open-source straight-skeleton or offset library in Python/JS adequate for setback envelopes, or is Shapely mitre buffer sufficient for v1?
- What is the per-session/per-user cost of ArcGIS SceneView + hosted 3D scene layers at Land Logic's projected usage (use location.arcgis.com estimator)?
- Did anyone from the Delve team publish a retrospective, and did later Google Earth features absorb its methods (secondary sources only)?

## Sources

1. https://www.testfit.io/pricing
2. https://pricingsaas.com/companies/testfit
3. https://www.testfit.io/product/site-solver
4. https://support.testfit.io/knowledge/frequently-asked-questions-1
5. https://blog.testfit.io/documentation
6. https://bim-stack.com/testfit
7. https://www.testfit.io/blog/testfit-mcp-feasibility-studies-in-plain-language
8. https://www.testfit.io/news/no-trust-falls-testfits-mcp-keeps-ai-contained-in-reality
9. https://www.testfit.io/typologies
10. https://support.testfit.io/knowledge/getting-started/building-typologies
11. https://www.testfit.io/blog/testfit-2-3-retail-space
12. https://support.testfit.io/knowledge/can-testfit-accomplish-storage-units
13. https://support.testfit.io/knowledge/creating-a-self-storage-facility-in-testfit-with-parking-spaces
14. https://aecmag.com/concept-design/testfit-runs-free
15. https://www.engineering.com/a-first-look-at-testfit-generative-design/
16. https://www.testfit.io/blog/most-efficient-parking-lot-layout
17. https://builtin.com/articles/testfit-gains-20m-real-estate-software-hiring-072722
18. https://builtin.com/articles/testfit-cto-ryan-griege-innovating-conservative-industry
19. https://builtin.com/company/testfit/faq/stability-growth
20. https://dallasinnovates.com/dallas-real-estate-startup-testfit-lands-20m-to-make-construction-more-efficient/
21. https://getlatka.com/companies/testfit.io
22. https://www.g2.com/products/testfit/reviews
23. https://www.g2.com/compare/revit-vs-testfit
24. https://www.capterra.com/p/232707/TestFit/
25. https://www.softwareadvice.com/construction/testfit-profile/
26. https://datadrivenaec.com/tools/testfit
27. https://support.testfit.io/hubfs/MKT-One-Pagers/TestFit-One-Pager-Architects.pdf
28. https://support.testfit.io/hubfs/MKT%20-%20Marketing/MKT%20-%20eBook/2026%20TestFit%20ROI%20Report.pdf
29. https://www.architectmagazine.com/?p=345648
30. https://daplaahteng.substack.com/p/testfit-designing-at-the-speed-of
31. https://architosh.com/2021/04/testfit-io-architecture-needs-a-better-user-experience
32. https://deepblocks.com/
33. https://deepblocks.com/pricing
34. https://deepblocks.com/dev
35. https://deepblocks.com/deal-flow/
36. https://cresoftware.tech/products/deepblocks/
37. https://bestcre.com/deepblocks-review-cre-ai
38. https://gridded.pro/en/deepblocks-alternatives
39. https://www.giraffe.build/self-serve/
40. https://www.giraffe.build/pricing/
41. https://giraffe.build/
42. https://www.giraffe.build/legal/eula/
43. https://www.giraffe.build/use-cases/industrial/
44. https://help.giraffe.build/en/articles/12038658-the-giraffe-javascript-sdk
45. https://help.giraffe.build/en/articles/12525764-build-your-first-app
46. https://help.giraffe.build/en/articles/12525746-sdk-snippets
47. https://help.giraffe.build/en/articles/14421945-create-an-app
48. https://www.archistar.ai/pricing/
49. https://www.anygen.io/showcase/archistar-review/index.html
50. https://datadrivenaec.com/tools/archistar
51. https://dallasinnovates.com/australian-proptech-intelligence-platform-archistar-is-beginning-its-u-s-launch-in-dallas/
52. https://www.prnewswire.com/news-releases/archistar-announces-pilot-with-the-city-of-austin-to-accelerate-property-assessment-process-301933816.html
53. https://www.prnewswire.com/apac/news-releases/archistar-secures-contract-with-the-city-of-austin-for-groundbreaking-ai-powered-automated-building-permit-assessment-platform-302269544.html
54. https://www.autodesk.com/products/forma-site-design/overview
55. https://www.autodesk.com/products/forma/buy
56. https://aps.autodesk.com/en/docs/forma/v1/embedded-views/introduction
57. https://aps.autodesk.com/en/docs/forma/v1/embedded-views/tutorial
58. https://aps.autodesk.com/en/docs/forma/v1/embedded-views/examples/file-explorer
59. https://aps.autodesk.com/en/docs/forma/v1/overview/welcome-to-forma/
60. https://github.com/spacemakerai
61. https://helonic.com/blog/autodesk-construction-cloud-pricing
62. https://aps.autodesk.com/blog/autodesk-forma-cost-api-new-enhancements-contracts-and-attributes
63. https://www.archpulse.co/tool/hypar
64. https://bimtoolshub.com/hypar
65. https://github.com/hypar-io/Elements
66. https://www.aecplustech.com/tools/compare/swapp,skema
67. https://www.meltflexai.com/blog/best-ai-space-planning-tools-architects
68. https://www.skema.ai/
69. https://www.skema.ai/blog/skema-delivers-rhino-integration-ushering-in-a-new-era-of-ai-driven-bim-workflows
70. https://datadrivenaec.com/tools/skema-for-sketchup
71. https://www.snaptrude.com/vs/revit
72. https://www.itechguides.com/best/architectural-design-software/snaptrude/
73. https://archigenai.com/snaptrude-ai-bim-review-architects-2026.html
74. https://www.digitalbluefoam.com/dbfmass/pricing
75. https://www.graphisoft.com/partner-solutions/digital-blue-foam/
76. https://cove.inc/newsroom/cove-tool-announces-free-drawing-tool/
77. https://apis.io/providers/cove.tool/
78. https://bimtoolshub.com/cove-tool
79. https://www.cnbc.com/2021/12/16/alphabet-to-fold-sidewalk-labs-into-google-as-doctoroff-steps-down.html
80. https://www.engadget.com/sidewalk-labs-products-google-alphabet-151740698.html
81. https://www.smartcitiesdive.com/news/sidewalk-labs-to-fold-its-smart-city-products-into-google/611681/
82. https://9to5google.com/2021/12/16/sidewalk-labs-google-2/
83. https://blog.google/company-news/outreach-and-initiatives/sustainability/how-sidewalk-labs-is-helping-make-cities-more-sustainable-in-2022/
84. https://www.archdaily.com/949392/sidewalk-labs-reimagines-urban-planning-with-new-delve-generative-design-tool
85. https://www.ribaj.com/spec/delve-generative-urban-design-tool-artificial-intelligence-google-sidewalk-labs/
86. https://datadrivenaec.com/tools/delve-by-sidewalk-labs
87. https://www.aecplustech.com/tools/delve
88. https://www.rics.org/news-insights/wbef/sidewalk-labs-and-toronto-waterfront
89. https://www.mdpi.com/2413-8851/10/5/267
90. https://www.sciencedirect.com/science/article/pii/S0926580524003741
91. https://www.tandfonline.com/doi/full/10.1080/13467581.2025.2512235
92. https://arxiv.org/html/2506.09961v3
93. https://www.researchgate.net/publication/375779118_Underground_Parking_Layout_Generation_Based_on_the_WaveFunctionCollapse_Algorithm
94. https://github.com/lomeliaaron867-cmyk/Parking-Lot-Generator
95. https://shapely.readthedocs.io/en/2.0.6/reference/shapely.buffer.html
96. https://trac.osgeo.org/geos/ticket/1101
97. https://github-redirect.dependabot.com/shapely/shapely/issues/2009
98. https://doc.cgal.org/6.1/Straight_skeleton_2/index.html
99. https://github.com/u3ks/momepy
100. https://arxiv.org/pdf/2505.00736
101. https://community.esri.com/t5/arcgis-cityengine-questions/how-can-i-add-a-parking-lot/td-p/748957
102. https://community.esri.com/t5/arcgis-cityengine-questions/parking-lot/td-p/281183
103. https://www.esri.com/en-us/arcgis/products/arcgis-urban/features/3d-scenario-modeling
104. https://link.springer.com/article/10.1007/s43762-021-00016-9
105. https://bestcre.com/esri-arcgis-urban-review-cre-ai/
106. https://arxiv.org/html/2502.00008v1
107. https://www.meltplan.com/glossary/ai-zoning-analysis
108. https://theshelbyreport.com/2026/01/15/food-lion-plans-four-store-openings-across-the-carolinas
109. https://www.aol.com/articles/food-lion-try-again-hilton-144948116.html
110. https://www.supermarketnews.com/independents-regional-grocers/making-food-lion-roar
111. https://ecode360.com/37527636
112. https://www.phoenix.gov/pddsite/Documents/4.3%20Day%201%20Self%20Cert%20Traffic.pdf
113. https://ecode360.com/28257564
114. https://open-exam-prep.com/study-guides/are-ppd/zoning-land-use/parking-access-circulation
115. https://corporate.publix.com/-/media/documents/design-construction-forms/pdf-forms/publix-site-development-checklist.ashx
116. https://www.linklogistics.com/news-insights/industrial-real-estate-101/what-is-a-loading-dock-a-guide-to-types-configurations-and-key-features/
117. https://www.bluegiant.com/architects/planning-and-design/dock-access/
118. https://codelibrary.amlegal.com/codes/monroe/latest/monroe_nc/0-0-0-69032
119. https://codelibrary.amlegal.com/codes/lisbon/latest/lisbon_oh/0-0-0-22500
120. https://codelibrary.amlegal.com/codes/oxnard/latest/oxnard_ca/0-0-0-79499
121. https://www.stpaul.gov/sites/default/files/2024-03/PC%20memo-%20Drive%20Throughs.pdf
122. https://codelibrary.amlegal.com/codes/marshalltown/latest/marshalltown_ia/0-0-0-23229
123. https://codelibrary.amlegal.com/codes/saltlakecityut/latest/saltlakecity_ut/0-0-0-85837
124. https://www.pcbb.com/bid/2025-10-07-small-footprint-big-impact-the-micro-branch-strategy
125. https://www.americanbanker.com/issues/178_73/first-look-how-wells-fargo-envisions-a-smaller-branch-1058364-1.html
126. https://thefinancialbrand.com/news/banking-branch-transformation/bmo-bank-studio-branch-29948
127. https://marketintelligence.turnerandtownsend.com/us-retail-banking-report-26/design-strategies
128. https://www.insideselfstorage.com/development/building-your-first-self-storage-facility-understanding-development-fundamentals
129. https://www.wealthmanagement.com/real-estate/rising-to-the-challenge-building-a-multi-story-self-storage-facility
130. https://build.inc/insights/self-storage-development-site-criteria-2026
131. https://selfstoragecosts.com/design/
132. https://www.usebuildgrade.com/self-storage-cost-calculator
133. https://storeganise.com/blog/self-storage-facility-design
134. https://www.mmcginvest.com/self-storage-feasibility-study
135. https://wasatchstructures.com/resources/feasibility-checklist
136. https://forgebuildings.com/building-a-commercial-storage-building/
137. https://giscarta.com/blog/mapping-libraries-a-practical-comparison
138. https://www.pistack.xyz/posts/2026-06-15-self-hosted-3d-geospatial-visualization-cesiumjs-deck-gl-kepler/
139. https://awesomedataviz.com/compare/cesium-vs-deck-gl/
140. https://giscarta.com/blog/5-gis-tools-for-3d-gis-visualization-in-2025
141. https://location.arcgis.com/faq/
142. https://location.arcgis.com/pricing/
143. https://www.esri.com/about/newsroom/announcements/esri-arcgis-location-platform-adds-session-usage-pricing-for-basemaps

## Verification (adversarial pass)

Second-pass fact check run 27 December 2026 by an independent agent. Method: for each decision-relevant claim, an attempt was made to refute it with separate searches, preferring vendor, government, arXiv and GitHub primary pages. Vendor pages were read through search-engine page content (direct fetches fail in this environment), so wording is as the search tool returned it. Verdicts: confirmed / refuted / needs_nuance / unverified.

| # | Claim in notes | Verdict | Correction or nuance | Source relied on |
|---|---|---|---|---|
| 1 | TestFit Site Solver from $15,000/yr per org, unlimited users; Portfolio from $20,000/yr | confirmed | Matches the pricing page and the Site Solver product page; FAQ confirms per-organisation pricing. One TestFit page notes Site Solver is "not currently available in your region" for some visitors, so availability is sales-gated. | https://www.testfit.io/pricing |
| 2 | Parking Solver "$195/month billed monthly" | needs_nuance | It is $195/month **per user** (notes and Summary omit "per user"); the product page says month-to-month with no annual contract, but the self-serve purchase page says "billed annually" — vendor pages conflict on the billing term. With Site Intelligence and Pro Forma the self-serve bundle is $515/mo. | https://www.testfit.io/product/parking-solver ; https://www.testfit.io/parking-solver-self-serve |
| 3 | TestFit MCP announced 28 Jul 2026, usable 5 Aug 2026, runs through the desktop app, included with Site Solver, +$100/mo add-on for Parking Solver | confirmed | Dates, desktop requirement and plan placement match TestFit's press release, blog and support centre. Caveat: every source is TestFit's own; the Dallas Innovates coverage is only summarised on TestFit's site. | https://www.testfit.io/blog/testfit-mcp-feasibility-studies-in-plain-language ; https://support.testfit.io/knowledge/mcp |
| 4 | TestFit has no self-storage typology; "multi-level buildings with interior storage are not supported" | confirmed | Both support articles say this and describe the Gurban (stalls-as-units) and Townhomes workarounds. Caveat: the typologies support page is ~437 days old and the release log lists a 5.21 release "May 2026 (est.)", so re-check before using this as a competitive claim in a pitch. | https://support.testfit.io/knowledge/creating-a-self-storage-facility-in-testfit-with-parking-spaces |
| 5 | TestFit founded 2016 in Dallas; $20M Series A (Parkway, 2022); ~$22M total; headcount 31 / 30 / 62 | needs_nuance | Series A ($20M, 26 Jul 2022, Parkway Venture Capital, $22M total) and the $2M Parkway seed (Jan 2020) are confirmed by the GlobeNewswire release; "2016" is only indirect (SiliconANGLE called the company "six years old" in July 2022). Headcount is worse than the notes say: LeadIQ (May 2026) and Dealroom put it at ~165, LinkedIn 11–50, Built In 31. Treat headcount as unverified (30–166). | https://mcadcafe.com/nbc/articles/1/1940423/TestFit-Announces-$20-Million-Investment-by-Parkway-Venture-Capital ; https://leadiq.com/c/testfit/5a1db4292300005300add63a |
| 6 | GitHub "Parking-Lot-Generator" uses Shapely for surface and garage layouts with curved aisles, setbacks/obstacles, metrics, FastAPI backend, 2D/3D views and CAD export | **refuted** | The repository exists but is a 4-commit, 0-star Python **desktop** sketching app ("for sketching roads and parking on a piece of land") built with Shapely; the README says it "doesn't save or export anything". No FastAPI, no CAD export, no licence file, no garage mode. It is not a usable building block. | https://github.com/lomeliaaron867-cmyk/Parking-Lot-Generator |
| 7 | Deepblocks Feasibility Studies $99.99 / $299.99 / $499.99 for 1 / 4 / 12 cities; DEV page says ~2 / ~14 / ~25 | needs_nuance | Prices confirmed on all Deepblocks pages. The city-count "conflict" is most likely staleness: the homepage metadata is ~1,196 days old, while the current /dev, /pricing and /aim pages all use approximate counts (~2 / ~14 / ~25) with a usage allowance and on-demand overage; the pricing page says a requested city counts toward the plan as soon as Deepblocks starts building it. Site Selection "Coming November 2026" is still shown as coming on 27 Dec 2026. | https://deepblocks.com/dev ; https://deepblocks.com/pricing |
| 8 | Giraffe Core US$45/mo; Teams US$1,500/user/yr vs $2,250/user/yr (≤5 staff); custom apps are an Enterprise add-on | confirmed | Core $45 and both Teams figures are on Giraffe's own pages; the help-centre upgrade article gives no price, so the $1,500 vs $2,250 conflict remains unresolved. "Create an App" is an Enterprise add-on requested via the account manager; the iFrame app itself is available on Team and Enterprise. | https://www.giraffe.build/self-serve/ ; https://help.giraffe.build/en/articles/14421945-create-an-app |
| 9 | Autodesk Forma Site Design $85/mo, ~$700/yr, $2,100/3 yr; marketplace pausing new Site Design extension submissions from 16 Dec 2026 | needs_nuance | $85 is the month-to-month rate; Autodesk's headline is "starting at $59/month" (the annual plan spread monthly, $700/12). The buy page shows unrendered price placeholders. The pause is confirmed by an APS blog post but is described as temporary (no reopen date); existing listings stay live and updatable, private extensions and data-provider integrations are unaffected. | https://www.autodesk.com/products/forma-site-design/overview ; https://aps.autodesk.com/blog/whats-changing-autodesk-forma-site-design-extension-submissions |
| 10 | Archistar: free tier; A$95/mo one state to A$595/mo national; Professional A$345; generative designer on every plan; "$11 million in June" (undated); Austin contract 2024 | needs_nuance | Pricing confirmed, with additions: Basic (A$95) and Professional (A$345) each cover **one state**, extra users are A$50/mo each, Professional removes the site-size limit. The $11M raise is from **June 2022** (NAB Ventures, AirTree, Skip Capital, Skyfield) alongside the Snaploader acquisition — not recent. The Austin contract (Council item Aug 2024, announced Oct 2024) is up to 5 years, not to exceed $6,000,000, scoped to single-family residential pre-check. | https://www.archistar.ai/pricing/ ; https://www.archistar.ai/blog/archistar-raises-11m-to-expand-internationally-and-acquires-snaploader/ ; https://www.austintexas.gov/node/96266 |
| 11 | Hypar Professional $100/mo or $1,000/yr per user; Studio 20+ seats; Hypar Elements MIT, C#, 420 stars, IFC/glTF | confirmed | Hypar's own docs give $100/user/month or $83/month billed annually ($1,000/yr); Personal limited to 3 projects and not licensed for professional work; Studio is for 20+ seats with no published price. GitHub confirms MIT, "The smallest useful BIM", 420 stars, Elements.Serialization.IFC and glTF. | https://docs.hypar.io/pricing-and-purchasing ; https://github.com/hypar-io/Elements |
| 12 | arXiv 2502.00008 "used ChatGPT-4 to extract recurring themes and terms from US zoning codes and validated LLM classifications against human scoring for setbacks and FAR" (used in Implication 3 as evidence that GPT-4 extraction of zoning parameters works) | needs_nuance | The paper (Salazar-Miranda & Talen, "Zoning in American Cities: Are Reforms Making a Difference?") classifies >2,000 places' codes for alignment with **form-based-code principles using semantic embeddings (BigBird)**; ChatGPT-4 is used only to extract recurring themes from setback/FAR paragraphs. It does not demonstrate LLM extraction of numeric zoning parameters for geometry. The closer precedent is Bartik, Gupta & Milo (NBER) on LLM classification of housing regulations. Implication 3 overstates the support. | https://web3.arxiv.org/abs/2502.00008 ; https://conference.nber.org/conf_papers/f205452/f205452.pdf |
| 13 | Food Lion: "a planned Hilton Head store ties to a lease for a 41,000-square-foot store"; 2026 openings total 10 | needs_nuance | The Hilton Head store (93 Mathews Dr, former Sam's Club) is no longer planned — a 20-year lease was signed 9 Oct 2026 and the store **opened 11 Nov 2026**. The 2026 total is now **15**, after Food Lion agreed (Nov 2026) to acquire five Georgia Winn-Dixie stores, opening 16 Dec 2026. 41,000 sf remains a single lease figure, not a prototype spec. | https://newsroom.foodlion.com/news-releases/news-release-details/food-lion-acquire-five-winn-dixie-stores-southern-georgia ; https://theshelbyreport.com/2026/11/18/new-food-lion-hilton-head-island-store-brings-area-total-to-22/ |
| 14 | Self-storage yield 14,000–18,000 NRSF/acre single-story; 20,000–40,000 NRSF/acre multi-story at 65–70% efficiency | needs_nuance | Inside Self-Storage practitioner articles put drive-up-only at ~14,000–15,000 NRSF/acre and mixed single-story at 13,000–15,000; the 17,500–18,000+ upper end comes from builder/vendor parcel guides assuming 40–45% site coverage. The multi-story 20,000–40,000 range is one cost-calculator's own arithmetic, not market data; an ISS example (3-story on 1.5 acres ≈ 75,000 NRSF) implies ~50,000/acre. Treat all as editable assumptions, not benchmarks. | https://www.insideselfstorage.com/self-storage-construction/site-design-layout-and-unit-mix-making-the-right-choices-for-your-self-storage-development ; https://www.usebuildgrade.com/self-storage-cost-calculator |

Also spot-checked and confirmed (no correction needed): Monroe NC §8.4.5 stacking (banks/pharmacies 2 per lane, restaurants 4; 10×20 ft spaces; Director may approve reductions) — https://codelibrary.amlegal.com/codes/monroe/latest/monroe_nc/0-0-0-69032 ; Publix checklist WB-67 / 50 ft inside radius / 48-in dock / 2 in per 60 ft (document dated Oct 2020; full Site Development Manual only released for approved sites) — https://corporate.publix.com/-/media/documents/design-construction-forms/pdf-forms/publix-site-development-checklist.ashx ; MDPI Urban Science 10(5):267 Forma/Polish zoning case study (single site in Włocławek; parking requirements are among the provisions the tool could not enforce) — https://www.mdpi.com/2413-8851/10/5/267 ; Alphabet folding Sidewalk Labs into Google 16 Dec 2021 with Delve one of four products moved — https://www.cnbc.com/2021/12/16/alphabet-to-fold-sidewalk-labs-into-google-as-doctoroff-steps-down.html ; ArcGIS Location Platform 250 MB feature + 250 MB tile/file free tier, pay-as-you-go off by default, no built-in usage cap — https://location.arcgis.com/help/billing/ ; G2 22 reviews / 4.3 — https://www.g2.com/products/testfit/reviews ; Skema Professional $199/mo (the $750 Team Starter Pack's billing period is not stated in the page snippet) — https://www.skema.ai/pricing ; arXiv 2506.09961 branch-and-cut parking paper (Thomas & Rambha, June 2025; one-way layouts fit ~18.6% more stalls) — https://arxiv.org/pdf/2506.09961.

### Claims to treat with caution

- **Parking-Lot-Generator repo (KQ3, KQ6 "open-source building blocks")**: the description in the notes is wrong; do not cite it as a starting point. Remove it from any build-vs-partner slide.
- **arXiv 2502.00008 as evidence for LLM zoning-parameter extraction (Implication 3)**: it is an embeddings-based form-based-code study; cite Bartik/Gupta/Milo (NBER) or run your own pilot instead. The "90–95% extraction accuracy" vendor figure (meltplan) remains unverified marketing.
- **TestFit headcount (KQ1, KQ6)**: 31 vs ~165 — the "~30–60 staff" calibration point in KQ6 may be a factor of 3–5 low. Do not use it to size the build effort.
- **TestFit Parking Solver "$195/month"**: per user, and billing term conflicts between TestFit's own pages; the Summary and price table should say "per user".
- **Price anchors in Implication 6 ("$45–$100/user/month")**: Deepblocks' $99.99 is a per-plan price with a city/usage allowance, not per user; Forma's comparable annual-plan figure is $59/mo (not $85); Giraffe Core is single-user only. The cluster is directionally right but mixes pricing bases.
- **Deepblocks "1/4/12 cities"**: likely stale homepage copy; use the approximate ~2/~14/~25 schedule from the current pages and expect usage-based overage.
- **Archistar "$11 million in June"**: 2022, not recent; the Austin deal is a ≤$6M, 5-year, single-family residential pre-check contract — relevant to the permit-intelligence tier as a comparable, not as proof of commercial site-plan automation.
- **Food Lion figures (KQ4)**: Hilton Head is open (Nov 2026); 2026 openings are 15 not 10; the 41,000 sf is one lease. Get the prototype footprint from the prospect.
- **Self-storage NRSF/acre and efficiency numbers (KQ4)**: mostly from cost-calculator and vendor sites (selfstoragecosts.com, usebuildgrade.com, storeganise, Forge Buildings); present as defaults the user edits, never as industry standards.
- **Vendor-only sourcing**: TestFit MCP dates/behaviour, "No Trust Falls" framing, the 78% architect accuracy figure and the 2026 ROI report are TestFit marketing; the self-storage "unsupported" statement sits on a ~14-month-old support page. Re-verify immediately before any external use.
- **Forma marketplace pause**: temporary and does not block private extensions, so it is a weak argument against a Forma integration; the stronger argument remains that embedded views host Land Logic inside Forma, not the reverse.
- **Items with no URL or judgement-only**: KQ6 effort estimate (2–3 engineers, 3–4 months) is explicitly unsourced; CityEngine `Parking_Lot.cga` availability, Delve "absorbed into Google Earth", and the "CesiumJS $149/mo" figure are flagged unverified in the notes and stayed unverified here. CGAL "no official Python binding" is correct, but unofficial wrappers exist (a Sverchok node wrapping the CGAL skeleton offset; pySVCGAL for extrusion); scikit-geometry was not confirmed by search.
