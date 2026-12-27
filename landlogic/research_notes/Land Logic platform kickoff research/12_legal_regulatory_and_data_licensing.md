# 12. Legal, regulatory and data-licensing considerations for Land Logic (US)

Research date: 27 December 2026. Sources are 2025-2026 unless marked older. Nothing here is legal advice; it is a map of the terrain for the engineering and product team, to be checked by counsel before contracts are signed. Items the researcher could not confirm from a primary source are marked **unverified**.

## Summary

Land Logic's legal exposure clusters into five design-shaping facts. (1) Every third-party data and map vendor Land Logic is likely to use (Regrid, ATTOM, CoStar, Placer.ai, Esri, Google, Mapbox, Nearmap) forbids, by default, exactly the things a multi-tenant SaaS wants to do with their data: cache it, store it offline, build derived datasets, and let customers export it to third parties. Those rights exist but only under negotiated OEM, redistribution or "data-reseller" agreements, so the data layer must be built with per-source entitlement tracking, attribution, and deletion-on-termination from day one, and the "PaaS / dedicated" tier for large enterprises collides head-on with Google and Mapbox terms that assume online, Google- or Mapbox-hosted use. (2) AI-generated zoning, permit, feasibility and cost guidance creates ordinary negligent-misrepresentation exposure (Moffatt v. Air Canada shows a company owns its bot's words), and if the product drifts into sealed-plan territory it hits North Carolina's Chapter 89C licensing regime, whose Board adopted AI guidelines in July 2025 that keep the licensee fully responsible; the product must therefore be positioned as decision support for professionals with human review, explicit "not legal/engineering/survey advice" framing, and provenance links to the ordinance text. (3) The state AI-law landscape has moved under the team's feet: Colorado's 2024 AI Act was repealed and replaced in May 2026 by SB 26-189 (effective 1 January 2027, litigation pending), Texas TRAIGA took effect 1 January 2026, California's CCPA ADMT rules bite 1 January 2027, Utah's act sunsets 1 July 2027, and a December 2025 federal executive order created an AI Litigation Task Force to attack state laws. All of these are aimed at "consequential decisions" about consumers (housing, lending, employment); a B2B site-selection tool is largely outside them unless it is used to score tenants, borrowers or applicants, which Land Logic should contractually prohibit. (4) Owner-of-record and contact data is "publicly available" under the CCPA only while used compatibly with the government's purpose; selling or enriching it edges toward data-broker registration (California DROP obligations since 1 August 2026, Texas, Oregon, Vermont, Connecticut, New Jersey registries) and, in New Jersey, Daniel's Law litigation with $1,000 per-violation damages. (5) Enterprise buyers will expect SOC 2 Type II, a VPAT/ACR against WCAG 2.1 AA, a DPA, an AI addendum (about 20% of SaaS deals now negotiate AI-specific terms per Common Paper's 2026 benchmark of 16,140 agreements), a 1x-fees liability cap with a data-breach supercap, and tech E&O plus cyber of at least $1M to $5M, with AI-output coverage confirmed by endorsement because carriers are adding AI exclusions.

## Findings

### Q1. Data vendor licences: parcel, demographic, listing and mobility data (Regrid, ATTOM, LightBox, CoStar, Placer.ai, Esri)

**Takeaway.** Default click-through and subscription licences from all six vendors prohibit resale, sublicensing, redistribution to third parties, offline caching and derivative datasets unless separately approved; several now also prohibit AI training. Rights suitable for a multi-tenant SaaS exist only in negotiated OEM/"data-reseller" or enterprise agreements, which are gated and not publicly priced.

Regrid (parcel boundaries and attributes)
- Regrid's API/Tileserver terms allow caching of parcel records returned by the API but require destruction at termination: "Customer may cache or store the parcel records retrieved or collected by the API, but Customer must destroy all parcel records on termination"; tile data may not be cached or stored offline "without written approval from Company" — https://regrid.com/terms/api
- The same terms limit derivative use of parcel geometries to "the web and mobile applications"; any other derivative work requires written approval and "additional fees may apply" — https://regrid.com/terms/api
- The Data Store (one-time purchase) licence runs one year from purchase, after which the licensee must stop using or delete the data; attribution is required on public-facing pages; the licensee "shall not ... use the Data for the purposes of reselling, sublicensing, or making the data available to third parties, or building a product that competes with Regrid" — https://app.regrid.com/store/license
- The Data Store licence bars feeding the data into AI models for training or fine-tuning, with an exception for internal use that does not reproduce substantial portions of the data; a checkout page says the data may not be uploaded to public AI services but may be used with a licensee's own proprietary AI system — https://app.regrid.com/store/license ; https://app.regrid.com/orders/cart
- Regrid's data-reseller EULA prohibits bulk redistribution of raw parcel data and restricts redistribution of assessment information; disputes go to Wayne County, Michigan under Michigan law — https://regrid.com/terms/data-eula
- Regrid lists per-end-user-licence pricing on the ArcGIS Marketplace, i.e. Esri users can license Regrid inside ArcGIS — https://esri.com/en-us/arcgis-marketplace/listing/products/38b244b66af14159acbe8fe544123429
- Regrid's researcher/academic terms are non-commercial only with the same no-redistribution rule — https://regrid.com/terms/researchers-academics

ATTOM (property, permit, ownership data)
- ATTOM's public API legal page ("ATTOM Site Terms V07052018", dated 2018, so older) limits use to "internal evaluation only" to decide whether to enter a later data licence; it prohibits redistribution of any portion of the products, building databases from the data, and caching ATTOM content from the API for more than twenty-four hours — https://api.developer.attomdata.com/legal
- ATTOM Nexus terms likewise restrict use to evaluation and prohibit redistributing, selling or sublicensing the Licensed Information or using it in production systems — https://nexus.attomdata.com/termsofuse
- ATTOM's website terms say any use of downloaded data "is subject to the terms of a separate license agreement between you and ATTOM Data Solutions" and that the site licence "does not include the right for you to modify, resell, or make derivative works" — https://www.attomdata.com/terms-of-use/
- ATTOM's bulk-licensing marketing pages describe "Flexible Permitted Uses" and running your own calculations on bulk files, and a 2026 ATTOM post advertises "clear usage rights that support scaling, redistribution, and monetization"; these are marketing statements, and the actual permitted uses are in the signed licence, which is not public — https://www.attomdata.com/solutions/bulk-data-licensing/faqs/ ; https://www.attomdata.com/news/attom-insights/best-apis-real-estate/
- ATTOM sells nationwide building-permit data via API, bulk and cloud, relevant to the permit-intelligence tier — https://www.attomdata.com/data/property-data/nationwide-building-permit-data/

LightBox (parcels, SmartFabric, zoning)
- LightBox publishes a 2025 Master Services Agreement PDF (effective 2025-01-01) but the indexed text is fragmentary; no public parcel/SmartFabric licence terms were found (**gap**) — https://www.lightboxre.com/wp-content/uploads/securepdfs/2025/01/2025.01.01-Master-Services-Agreement-Secured.pdf
- LightBox's parcel API and SmartFabric share the LightBox identifier, and parcel boundaries are the "base layer" of SmartFabric — https://developer.lightboxre.com/apis/parcels
- LightBox publishes third-party data-supplier credits and licence terms (e.g., BuildingFootprintUSA), showing that pass-through attribution obligations flow to customers — https://www.lightboxre.com/?p=12811
- LightBox says its zoning data "links directly to the corresponding jurisdictional ordinance document", a provenance pattern worth copying — https://lightboxre.com/zoning-data/

CoStar / LoopNet (listings, comps)
- CoStar's 2023 License Agreement Terms permit a licensee to include "CoStar Excerpts" in client materials only if they are "supportive of the substance of the Client Materials" and "do not independently form a substantial part of" them, with CoStar credited as source — https://www.costar.com/sites/costar.com.na/files/2025-02/CoStar%20-%20License%20Agreement%20Terms%20and%20Conditions%20(7-28-2023).pdf
- CoStar terms bar uploading, posting or otherwise giving access to the licensed product "through the internet, listing services, or any other data sharing arrangement not restricted exclusively to Licensee and the Authorized Users"; each user needs an assigned passcode and may not share it; Authorized Users are limited to employees or exclusive contractors of the licensee — https://www.costar.com/sites/costar.com.na/files/2023-11/Product%20Terms%20and%20Conditions%20%28US%29%20LIVE%20%286-1-2022%29%20%2B%20STR.pdf ; https://www.costar.com/CoStarTerms-and-Conditions
- CoStar's STR benchmarking terms exclude "consultants, business intelligence solution providers, revenue management software providers" from Authorized Users, i.e. third-party software platforms are expressly outside the licence — https://www.costar.com/sites/costar.com.na/files/2023-11/Product%20Terms%20and%20Conditions%20%28US%29%20LIVE%20%286-1-2022%29%20%2B%20STR.pdf
- CoStar litigates aggressively: in June 2025 a court found CREXi copied and cropped thousands of CoStar's copyrighted images from LoopNet; on 30 July 2025 CoStar sued Zillow over almost 47,000 photographs; in October 2025 CRMLS's REcore venture sued CoStar alleging use of MLS data to train AI models in breach of licence terms — https://www.costargroup.com/press-room/legal/litigation-crexi ; https://www.realestatenews.com/2025/10/21/crmls-venture-sues-costar-homes-com-over-unpaid-fees ; https://www.rismedia.com/2025/10/27/court-report-crmls-and-costar-reconcile-supreme-court-affirms-fair-use-in-floor-plans/
- CREXi's antitrust counterclaims (that CoStar restricts competition by limiting access to its platform) were revived by the Ninth Circuit and the Supreme Court declined CoStar's appeal in March 2026; a 2026 class action challenges CoStar's standard customer agreements as restraints — https://propmodo.com/crexis-antitrust-case-against-costar-moves-forward-after-supreme-court-decision/ ; https://dicellolevitt.com/wp-content/uploads/2026/04/Antitrust-Class-Action-Complaint-Against-CoStar-Group.pdf

Placer.ai (mobility / foot traffic)
- Placer's Terms of Service grant a "limited, revocable, non-exclusive, non-sublicensable, non-transferable license" — https://placer.ai/terms-of-service/
- Placer's License Agreement bars using, licensing, sub-licensing or distributing Placer Data "or data derived from it" for listed purposes — https://www.placer.ai/placer-license-agreement/1
- Placer's services agreement (labelled "v2 draft") prohibits selling or distributing Research Data as a standardized or syndicated product, bars using Placer Data to train or improve AI models, and applies restrictions "whether direct or indirect, or combined with other data" — https://www.placer.ai/services-agreement-v2-draft
- Placer's DPA says Placer may not sell or share customer personal data; its privacy FAQ states data is aggregate and that paid access is limited to vetted businesses — https://www.placer.ai/data-processing-addendum ; https://www.placer.ai/company/privacy-faq

Esri data (Demographics, Business Analyst)
- Business Analyst guidelines: you may not use the data to "compile, store, scrape, download, or enhance a compilation that is resold, redistributed, or provided to a third party for revenue-generating purposes"; reports, maps and infographics may be shared for viewing via Experience Builder, Dashboards and StoryMaps; attribution to Esri or its licensors is required — https://doc.arcgis.com/en/business-analyst/web/data-best-practices.htm
- Esri Demographics terms: only the named user who originally consumed the data may access or use it; customers may not publicly provide representations that let a third party scrape, compile or enhance their own dataset; additional rights are available from Esri Data Sales; permitted use is governed by Section 4.0 of the Esri Master Agreement (E204CW) plus the Data Attributions terms — https://www.esri.com/en-us/legal/terms/data-attributions ; https://doc.arcgis.com/EN/ESRI-DEMOGRAPHICS/REFERENCE/terms-use.htm
- Esri's third-party data page lists per-dataset limits, some "non-commercial purposes or internal use only" — https://esri.com/legal/third-party-data

OEM / partner licences
- Esri Partner Network Policies (effective 6 January 2026) cover Technology, Startup, Member, Gold and Platinum programs; the licence terms are in the "Esri Partner Network License Use Guide", available only inside the Partner Community (gated) — https://www.esri.com/content/dam/esrisites/en-us/media/pdf/esri-partner-network-policies.pdf
- Esri's startup graduation guide states "OEM/Sublicense authorization is required for value-added content or solutions deployed using ArcGIS Online/Enterprise technology via a fee-based sales model" — https://www.esri.com/content/dam/esrisites/en-us/media/misc/private/startup-graduation-epn-program-requirement-guide.pdf
- Esri's benefits matrix says that, with approval, partners have the ability to OEM ArcGIS capabilities for their products; Startup supplemental policies (effective August 2024) route OEM discussions through the partner manager — https://www.esri.com/content/dam/esrisites/en-us/media/misc/private/esri-partner-network-benefits-matrix.pdf ; https://www.esri.com/content/dam/esrisites/en-us/media/misc/private/epn-supplemental-policies-for-startup-program.pdf
- Nearmap offers "Partner production licenses" for "commercial internal use and resale to Customers as provided in the applicable Program Addenda", with destruction of all Products on expiry, a template for how imagery vendors structure reseller rights — https://www.nearmap.com/legal/production-license-terms-and-conditions
- Precisely's licence for Mapbox tiles (a reseller) allows offline caching only if each device fills its own cache via direct requests and only one user consumes cached content, showing how resellers narrow upstream terms — https://www.precisely.com/legal/licensing/mapbox-tiles-06-2021/

Inferences
- "Display inside our app" is the only right Land Logic gets by default from all of these vendors; "export to the customer's own systems" (segment 2) and "dedicated deployment" (segment 3) each require explicit redistribution/OEM rights and will carry fees and attribution duties.
- The CoStar "excerpt" rule means a broker-customer could paste CoStar comps into a Land Logic report only under their own CoStar licence; Land Logic should not ingest CoStar data server-side without an enterprise agreement.
- AI-training prohibitions (Regrid, Placer, CRMLS/REcore dispute) mean Land Logic's model-training and RAG indexes must be scoped per data source; an "internal proprietary AI system" carve-out exists in Regrid's terms but not clearly elsewhere.

Gaps
- No public price or template for Regrid, ATTOM, LightBox, CoStar or Placer OEM/redistribution agreements was found; all are negotiated.
- LightBox parcel/zoning licence terms could not be read.

### Q2. Map and imagery platform terms (Google Maps Platform, Mapbox, Esri, Nearmap): caching, offline, derived datasets, private/on-prem deployments

**Takeaway.** Google permits only narrow, time-boxed caching (30 days for coordinates, indefinite for place IDs), forbids using most Google Maps Content on non-Google maps, and prohibits tracing or extracting data from imagery. Mapbox and Esri permit offline use only through their own SDK/package mechanisms and forbid bulk tile harvesting or redistribution. Esri's Location Platform treats "Resultant Output" as single-user, single-request, visualization-only. None of these terms contemplate an on-prem/air-gapped third-party deployment; that path needs Esri Enterprise, Nearmap/other imagery licences, or open data.

Google Maps Platform
- Map Tiles API policies prohibit "pre-fetch, index, store, or cache any Content except under the limited conditions stated in the terms"; non-visualization uses are prohibited, including "image analysis, machine interpretation, object detection, geodata extraction or resale, and offline uses"; Place IDs are exempt and may be stored — https://developers.google.com/maps/documentation/tile/policies
- Service Specific Terms: Geocoding API latitude/longitude may be cached "for up to 30 consecutive calendar days, after which Customer must delete"; formatted_address can be cached indefinitely only "to support direct, End User facing functionality"; Directions API coordinates may be cached up to 30 days; cached data must be "logically isolated to the specific End User" — https://cloud.google.com/maps-platform/terms/maps-service-terms
- Geocoding, Directions and Distance Matrix content "must not" be used "in conjunction with a non-Google map"; Places UI Kit is the exception and may be used with a non-Google map — https://cloud.google.com/maps-platform/terms/maps-service-terms ; https://developers.google.com/maps/documentation/places/web-service/policies
- Terms of Service Section 3 prohibits using Core Services to create or augment an advertising product or a listings/directory service, tracing or digitizing roadways and building outlines from satellite imagery, building 3D models from 45-degree imagery, and building terrain models from Elevation API values — https://cloud.google.com/maps-platform/terms
- Google's terms are versioned and differ for EEA accounts; the archive shows revisions dated 2026-06-02, 2026-06-04 and 2026-06-10 — https://cloud.google.com/archive/maps-platform/terms/maps-service-terms-20260602 ; https://cloud.google.com/archive/maps-platform/terms/maps-service-terms-20260610

Mapbox
- Mapbox satellite imagery: "Tracing or extracting features for commercial use is prohibited" and imagery "can be cached locally for performance purposes only for no more than 30 days" — https://www.mapbox.com/imagery
- Mapbox docs: terms "do not allow developers or end users to redistribute offline maps downloaded from Mapbox servers"; only Mapbox-hosted tilesets work offline; the SDK caps unique tile packs at 750 per device — https://docs.mapbox.com/android/maps/guides/offline/concepts/ ; https://docs.mapbox.com/help/dive-deeper/mobile-offline/
- Mapbox's Boundaries dataset "may be accessed only through Mapbox Offered Products, not as a data file" — https://www.mapbox.com/legal/marketplace-terms
- Mapbox's Dash App terms (a separate product) ban copying, storing, caching or retaining content "obtained or derived from the Service" and building competing products; the general ToS and Product Terms were not fully retrievable (**gap**) — https://www.mapbox.com/legal/dash-app-terms ; https://www.mapbox.com/legal/product-terms
- Mapbox has a separate US Government terms set, relevant if public-sector customers are targeted — https://www.mapbox.com/legal/usg-tos

Esri (ArcGIS Online, ArcGIS Location Platform)
- ArcGIS Online ToU summary (updated 21 April 2025): basemap data "may only be taken offline using Esri Content Packages"; prohibited: "systematically harvesting basemap tiles through any method other than using Esri Content Packages" and "redistributing basemap tiles"; attribution required — https://content.esri.com/arcgisonline/docs/tou_summary.pdf
- E300 Product-Specific Terms (current version dated 10 November 2026): "programmatic use of session tokens (e.g., exporting volumes of basemap tiles) is not permitted"; Location Platform API keys must be generated through a Location Platform account, not ArcGIS Online — https://www.esri.com/content/dam/esrisites/en-us/media/legal/product-specific-terms-of-use/e300.pdf
- ArcGIS Location Platform Agreement: "Neither Customer nor Application Users may store, cache, use, upload, distribute, or sublicense Resultant Output in violation of Esri's or a third party's rights"; "Customer and Application Users may only use Resultant Output from a single request to serve a single Application User within the Customer Application"; no scraping/extracting of Resultant Output, with exceptions for header-permitted pre-caching and stored geocodes/routes for internal business use; on termination, clear client-side caches — https://www.esri.com/content/dam/esrisites/en-us/media/legal/platform/platform-legal.pdf
- Esri's deployment guide says offline distribution with some app types requires contacting Esri Sales — https://location.arcgis.com/help/deployment/
- Esri's Location Platform SLA is published separately — https://www.esri.com/content/dam/esrisites/en-us/media/legal/referenced-files/service-level-agmt-arcgis-platform.pdf

Imagery (Nearmap as exemplar)
- Nearmap US Products Agreement: licence is "limited, non-exclusive, non-transferrable ... for the Term"; Section 2.1 bars using imagery to build "a database of imageries for resale, distribution, sublicense, or other commercial purposes, or for mass downloads or bulk feeds" (document hosted by a county, dated 2023, so older) — https://www.yellowstonecountymt.gov/BOCCDocs/2026/BOCCREG/20260505_1568/16397_nearmap-products-agreement_website_us230215_nea_(2).pdf
- Nearmap AU/NZ product-specific terms allow "Permitted ML" on vertical imagery within Esri ArcGIS products and use of "Permitted ML Outputs for its internal business purposes" — https://cf.nmws.nearmap.com/legal/product-specific-terms
- Historic precedent: Nearmap told OpenStreetMap in 2011 that OSM "may not accept or use any additions or edits ... derived from nearmap.com PhotoMaps", and OSM concluded derived vectors must be assumed to be derivative works (older, 2011) — https://lists.openstreetmap.org/pipermail/talk/2011-June/058808.html ; https://wiki.openstreetmap.org/wiki/Nearmap

Inferences
- A "PaaS/dedicated" deployment that is air-gapped or on-prem cannot use Google Maps Platform or Mapbox-hosted basemaps as designed; Esri ArcGIS Enterprise with Content Packages, or an open basemap (OpenStreetMap/Overture) plus separately licensed imagery, is the realistic path.
- AI features that "read" imagery (e.g., detecting pads, parking, tree cover) are prohibited on Google tiles and Mapbox imagery; they need imagery licensed for ML (Nearmap-style "Permitted ML" or Maxar/Vexcel enterprise terms).
- Any geocode/route cache must carry a TTL (30 days for Google) and be partitioned per end user.

Gaps
- Mapbox's current general Product Terms text on caching/derived data was not retrievable; Maxar and Vexcel terms were not researched.

### Q3. Liability for AI-generated zoning, permit, feasibility and cost guidance; professional-licensing boundaries; E&O insurance

**Takeaway.** Companies are liable for what their AI tells customers (Moffatt v. Air Canada, CA$650.88 but precedent-setting), and courts give weight to whether the vendor disclaimed accuracy and pointed to authoritative sources. Zoning-data vendors uniformly disclaim accuracy and push verification to the user. In North Carolina, offering engineering or surveying services without a licence is unlawful for "any ... corporation", and NCBELS's July 2025 AI guidelines keep licensees fully responsible for AI-assisted work. Tech E&O plus cyber at $1M-$5M is the enterprise norm, but AI-output coverage must be confirmed by endorsement because ISO introduced generative-AI exclusions for 2026 CGL forms and carriers are adding AI exclusions.

AI-output liability and disclaimers
- Moffatt v. Air Canada (BC Civil Resolution Tribunal, 14 February 2024, older): Air Canada was liable for negligent misrepresentation by its website chatbot and ordered to pay CA$650.88 damages plus CA$36.14 interest and CA$125 fees; the tribunal rejected the argument that the chatbot was "a separate legal entity responsible for its own actions" and held customers "should not have to double-check information found on one part of the website with another part" — https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot ; https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-february/bc-tribunal-confirms-companies-remain-liable-information-provided-ai-chatbot/
- Commentators attribute the loss partly to Air Canada's failure to disclaim chatbot accuracy or to emphasize the paramountcy of its written policies, and recommend contractually limiting liability for reliance on AI output — https://www.pinsentmasons.com/out-law/news/air-canada-chatbot-case-highlights-ai-liability-risks ; https://mcmillan.ca/insights/a-word-of-caution-company-liable-for-misrepresentations-made-by-chatbot/
- Zoneomics' terms: information is "for general information only", the company disclaims "any warranty of its accuracy, completeness, or usefulness", users must establish their own "procedures and checkpoints for data accuracy", and data may not be republished, redistributed or resold without written authorization; its FAQ nonetheless claims "an accuracy rate of over 95%" — https://www.zoneomics.com/terms-of-use ; https://www.zoneomics.com/faqs/the-zoning-apis?faq=24
- PropertyZoned: "This information is not legal advice and should not be relied upon for specific property decisions without consulting a licensed attorney or contacting your local planning department directly" — https://propertyzoned.com/terms
- Government zoning tools disclaim too: Chicago's zoning map is distributed "as is", without warranties of any kind; NYC DCP, Philadelphia and LA publish similar disclaimers — https://gisapps.chicago.gov/ZoningMapWeb/terms.html ; https://www.nyc.gov/site/planning/data-maps/disclaimer-web-based-products.page ; https://phila.gov/zoning-summary-generator/terms.html
- Construction-estimating vendors: ConstructConnect's takeoff addendum says output "is an estimate and may be incomplete or inaccurate" and customers must verify before relying on it for a bid or contract; others label outputs "rough order of magnitude estimates" and exclude "incorrect estimate, budget, or cost-control output" from liability — https://www.constructconnect.com/takeoff-addendum ; https://costflowai.com/legal/terms/
- FTC finalized an order against DoNotPay in February 2025 prohibiting deceptive "AI lawyer" claims with monetary relief, so marketing an AI as a substitute for a professional is itself an enforcement risk — https://www.thomsonreuters.com/en-us/posts/government/ai-impacts-unauthorized-practice-of-law

Unauthorised practice of law (UPL)
- NCSC white paper (August 2025): "The patchwork of Unauthorized Practice of Law (UPL) regulation poses significant barriers to the deployment and wide-scale adoption of AI tools"; it recommends state bars and supreme courts lead reform — https://www.ncsc.org/sites/default/files/media/document/AI_UPL_WhitePaper.pdf
- Minnesota State Bar AI working group recommends regulating "legal advice" and "practice of law", not "legal information" (June 2024, older) — https://mnbar.org/docs/default-source/default-document-library/msba-ai-working-group-final-report-and-recommendations.pdf
- A California State Bar committee asked the board to work with the legislature and supreme court on whether UPL needs clearer definition and whether legal GenAI products should require licensing; a NYSBA committee's 2026 guidelines include a UPL guideline for public-facing AI (draft status) — https://news.bloomberglaw.com/financial-accounting/california-bar-to-vote-on-ai-guidelines-over-disclosure-billing ; https://nysba.org/wp-content/uploads/2026/10/AIETC-Ethics-Guidelines-2026-10-23-11AM-V7-FINAL.pdf

Engineering, surveying and architecture licensing (North Carolina as the concrete example)
- N.C.G.S. Chapter 89C makes it "unlawful for any person to practice or to offer to practice" engineering or land surveying without a licence, and "person" includes "any natural person, firm, partnership, corporation or other legal entity" — https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/ByChapter/Chapter_89C.html
- 89C-3 defines practice of engineering broadly (consultation, design, construction observation); land surveying includes "locating, relocating, establishing, laying out, or retracing any property line, easement, or boundary of any tract of land" — https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_89C/GS_89C-3.html
- 89C-25 exemptions cover work "as an employee or assistant under the responsible charge of a professional engineer or land surveyor", government employees, and in-house work of manufacturers/utilities not offered to the public as engineering services — https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_89C/GS_89C-25.html
- NCBELS approved "Guidelines on the Use of Artificial Intelligence in Engineering and Surveying Services" on 16 July 2025 (posted 28 July 2025): licensees "maintain complete responsibility for the work, regardless of the degree of AI assistance"; keep records of "calculations, drawings, and data inputs and outputs" to show responsible charge; "AI may assist but does not replace professional judgment" — https://www.ncbels.org/wp-content/uploads/2025/07/Guidelines-on-the-Use-of-Artificial-Intelligence-in-Engineering-and-Surveying-Services-FINAL.pdf ; https://www.ncbels.org/news/
- NCBELS Fall 2025 Bulletin encourages engineers and surveyors of record to review the AI guidelines and reports fraudulent use of licensees' seals by unlicensed individuals — https://www.ncbels.org/wp-content/uploads/2025/12/NC-Bulletin-Fall-2025.pdf
- Board counsel's position (NCDOT presentation): the Board "does not regulate tools but does regulate the practice", and a licensee relying on software may struggle to defend that choice — https://connect.ncdot.gov/resources/Geological/Documents/11_Unmanned%20Aircraft%20Systems%20and%20Surveying_David%20Tuttle.pdf
- Idaho's engineering board issued an AI statement (January 2026) and Engineers and Geoscientists BC published AI practice guidance (2025), showing the pattern is spreading — https://dopl.idaho.gov/wp-content/uploads/2026/01/IPELS-AI-Statement.pdf ; https://www.peo.on.ca/sites/default/files/2025-11/EGBC_Use_of_Artificial_Intelligence_in_Professional_Work.pdf
- Architecture: AIA maintains a 50-state matrix of statutory exemptions to the practice of architecture (2016, older); New York states any architecture services for a NY site must be performed by a licensed person; N.C. Chapter 83A governs architects — https://content.aia.org/sites/default/files/2016-04/StateXStateLawMatrix-Practice-of-Architecture-Statutory-Exemptions.pdf ; https://www.op.nysed.gov/professions/architecture/professional-practice/practice ; https://ncleg.gov/EnactedLegislation/Statutes/PDF/ByChapter/Chapter_83A.pdf
- Valuation: the federal AVM quality-control rule (OCC, Fed, FDIC, NCUA, CFPB, FHFA) took effect 1 October 2025 and applies to mortgage originators and secondary-market issuers, not to site-selection tools, but it sets the expectation that model-based values carry quality-control and nondiscrimination testing — https://www.federalregister.gov/documents/2024/08/07/2024-16197/quality-control-standards-for-automated-valuation-models ; https://www.mayerbrown.com/en/insights/publications/2025/10/mortgage-originators-and-secondary-market-participants-take-note-the-final-rule-on-automated-valuation-models-is-now-effective-and-could-apply-to-you

Tech E&O and cyber insurance
- Vouch benchmarks: about $1M each for E&O, cyber and D&O at seed, roughly $2-3M at Series A/B, $5M at Series C, $10M+ at growth; software companies commonly carry $1-5M cyber, $3-5M when holding more than 1 million personal records; enterprise customers have required $10M-$20M cyber — https://www.vouch.us/blog/how-much-business-insurance-do-ai-companies-need ; https://www.vouch.us/blog/how-much-cyber-insurance-do-i-need
- Standard cyber and tech E&O policies often do not cover AI model failures, inaccurate outputs, or training-data/IP claims without an AI endorsement; a growing share of carriers are adding AI exclusions — https://www.vouch.us/blog/errors-omissions-vs-ai
- Embroker's AI endorsement is included automatically on every eligible Tech E&O/Cyber quote from 5 August 2025 — https://www.embroker.com/blog/embroker-launches-ai-coverage/
- In 2025 ISO introduced optional generative-AI exclusions for 2026 commercial general liability policies — https://www.honigman.com/the-matrix/ai-insurance-gap-what-it-means-for-technology-contracts
- Enterprise procurement typically requires Cyber, Tech E&O, General Liability and Hired & Non-Owned Auto with $1M-$5M minimum limits and the customer named as Additional Insured (vendor source) — https://corgi.insure/saas
- RELM: SLA performance promises can become warranties that fall into excluded "contractual liability" — https://relminsurance.com/tech-eo-for-ai-products-what-it-covers-hallucinations-model-errors-bad-advice-ip-and-training-data-and-contractual-liability/
- MoneyGeek: average E&O for tech/IT businesses with 1-4 employees about $74/month ($888/year) (marketing figure, unverified) — https://www.moneygeek.com/insurance/business/tech-it/errors-and-omissions/

Inferences
- Land Logic's safest positioning is "decision-support for licensed and professional users" with mandatory human review, explicit non-advice framing in-product (not just in the ToS), and ordinance/permit-record provenance links; outputs that could be mistaken for sealed engineering (grading, stormwater sizing, boundary lines) should be labelled conceptual and never carry a seal-like appearance.
- Because NCBELS puts responsibility on the licensee, Land Logic can lean into a "PE/PLS of record" workflow: the customer's engineer reviews and adopts AI test-fits, and Land Logic's logs supply the "data inputs and outputs" record the guidelines ask for.

Gaps
- No US court decision in 2025-2026 on liability for AI-generated real-estate or zoning advice was found; Moffatt remains the leading analogue.
- No state appraisal-board rule on labelling AVM outputs "not an appraisal" was found.

### Q4. US state AI laws 2025-2026 and whether they reach B2B decision-support tools

**Takeaway.** Colorado's 2024 AI Act never took effect; it was delayed to 30 June 2026, then repealed and replaced on 14 May 2026 by SB 26-189 (effective 1 January 2027, subject to x.AI's challenge). Texas TRAIGA took effect 1 January 2026. California's CCPA ADMT regulations apply from 1 January 2027 and AB 2013 training-data disclosure from 1 January 2026. Utah's AI Policy Act was narrowed in May 2025 and sunsets 1 July 2027. All target "consequential/significant decisions" about consumers (housing, lending, employment, education, health, insurance); a B2B land-development tool is outside their core unless used to make decisions about individuals. A 11 December 2025 executive order created a federal AI Litigation Task Force to challenge state laws.

Colorado
- SB25B-004 (passed 26 August 2025, signed 28 August 2025) moved the Colorado AI Act's effective date from 1 February 2026 to 30 June 2026 — https://www.gtlaw.com/en/insights/2025/9/colorado-delays-comprehensive-ai-law-with-further-changes-anticipated ; https://www.akingump.com/en/insights/ai-law-and-regulation-tracker/colorado-postpones-implementation-of-colorado-ai-act-sb-24-205
- SB 26-189 (signed 14 May 2026) repealed and replaced the Act; it "replaces the CAIA's regulation of 'high-risk' artificial intelligence systems with a framework governing 'automated decision making technology' used for 'consequential decisions' about consumers" and drops the duty of care, risk-management program and impact assessments for a notice, explanation and review model — https://www.dwt.com/blogs/privacy--security-law-blog/2026/05/colorado-ai-act-repeal-new-transparency-law ; https://leg.colorado.gov/bills/sb26-189
- SB 26-189 takes effect 1 January 2027 "unless delayed by x.AI's pending legal challenge"; the fiscal note reports a federal court order barring the AG from enforcing the prior act until rulemaking is finished — https://www.nortonrosefulbright.com/en-us/knowledge/publications/18733d31/colorado-enacts-revised-ai-law ; https://leg.colorado.gov/bill_files/115880/download
- Covered domains: education, employment, housing, financial or lending services, insurance, health care, essential government services and public benefits; "materially influences" means a non-de minimis factor that affects the outcome; developers must supply deployers technical documentation (intended uses, training-data categories, known limitations, human-review instructions) and notify of material updates; deployers must give notice, a plain-language explanation within 30 days of an adverse outcome, three-year record keeping, and a trained human reviewer with override authority; AG enforcement under the Consumer Protection Act with a 60-day cure period before 1 January 2030; no new private right of action — https://leg.colorado.gov/bills/sb26-189 ; https://www.nortonrosefulbright.com/en-us/knowledge/publications/18733d31/colorado-enacts-revised-ai-law
- HB 26-1263 (signed 29 May 2026) regulates consumer conversational AI (age estimation, AI disclosure, minor protections), operative 1 January 2027 — https://content.leg.colorado.gov/sites/default/files/r26-580-summary-of-it-and-ai-legislation-accessible.pdf

Texas
- TRAIGA (HB 149) is effective 1 January 2026 per the Texas Attorney General; it applies to anyone who "promotes, advertises or conducts business in Texas, produces a product or service used by Texas residents, or develops or deploys an artificial intelligence system in Texas"; substantive prohibitions cover manipulation of human behavior, social scoring, unlawful discrimination, biometric identification and explicit content; government agencies must disclose AI interaction; AG enforcement — https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/consumer-ai-rights ; https://www.nortonrosefulbright.com/en-us/knowledge/publications/c6c60e0c/the-texas-responsible-ai-governance-act ; https://perkinscoie.com/insights/update/texas-enacts-responsible-artificial-intelligence-governance-act
- An August 2026 tracker lists TRAIGA as "In effect"; one law-firm summary mentioned a 23 December 2025 W.D. Tex. injunction, but a follow-up search indicates that injunction concerned a different Texas law (SB 2420) and no TRAIGA injunction was found. Treat any claim that TRAIGA is enjoined as **unverified/likely incorrect** — https://aigovernance.com/policy/texas-responsible-ai-governance-act ; https://www.hklaw.com/en/insights/publications/2026/02/privacy-and-cybersecurity-legislation-in-texas ; https://ccianet.org/wp-content/uploads/2026/05/CCIA_Order-denying-stay.pdf
- In October 2026 the Texas AG sued OpenAI under the DTPA and SCOPE Act, not under TRAIGA — https://aigovernance.com/news/texas-ag-sues-openai-seeks-court-approval-for-new-model-releases

California
- CPPA finalized CCPA regulations on 23 September 2025 covering ADMT, risk assessments and cybersecurity audits; businesses using ADMT for "significant decisions" must comply from 1 January 2027; "significant decisions" are those resulting in provision or denial of "financial or lending services, housing, education enrollment or opportunities, employment or independent contracting opportunities or compensation, or healthcare services"; ADMT means technology that "replaces, or substantially replaces, human decisionmaking", and a tool that only assists a human reviewer is outside the definition; risk-assessment attestations phase in 1 April 2028 (>$100M revenue), 2029 ($50-100M), 2030 (<$50M) — https://news.bloomberglaw.com/legal-exchange-insights-and-commentary/californias-admt-regulations-reshape-the-ai-business-landscape ; https://www.pwc.com/us/en/services/consulting/risk-regulatory/library/tech-regulatory-policy-developments/ca-policies.html ; https://cppa.ca.gov/regulations/pdf/ccpa_updates_cyber_risk_admt_appr_text.pdf
- AB 2013 (Generative AI Training Data Transparency) took effect 1 January 2026; developers of GenAI systems made available to Californians must post "high-level" training-data documentation including whether it includes personal information; xAI has challenged it — https://www.goodwinlaw.com/en/insights/publications/2026/01/alerts-otherindustries-californias-ab-2013-takes-effect ; https://www.crowell.com/en/insights/client-alerts/californias-ab-2013-requires-generative-ai-data-disclosure-by-january-1-2026
- SB 942 (AI Transparency Act, amended by AB 853) covers large GenAI providers (over 1 million monthly users) producing audiovisual content; operative date after amendment not confirmed here — https://trustarc.com/resource/california-ai-transparency-laws-sb942-ab2013/

Utah
- SB 332 extended the Utah AI Policy Act to 1 July 2027; SB 226 narrowed disclosure duties to cases where a consumer or supplier directly asks whether AI is being used, limited regulated-occupation duties to "high-risk artificial intelligence interaction[s]", and added a safe harbor for clear and conspicuous GenAI disclosure; effective 7 May 2025 — https://www.davispolk.com/insights/client-update/utah-scales-back-reach-generative-ai-consumer-protection-law ; https://le.utah.gov/Session/2025/bills/enrolled/SB0332.pdf ; https://fpf.org/wp-content/uploads/2025/04/Overview-of-Utahs-2025-Enacted-AI-Legislation.pdf
- A 2026 bill (HB 438) would give the Office of AI Policy authority over disclosure standards; enactment not confirmed (**unverified**) — https://le.utah.gov/Session/2026/bills/introduced/HB0438.pdf

Federal
- Executive order signed 11 December 2025 directs the AG to establish an "AI Litigation Task Force" within 30 days to challenge state AI laws, Commerce to publish within 90 days an evaluation identifying "onerous" state AI laws, conditions BEAD non-deployment funds, and calls for a federal framework that "preempts State AI laws"; legal experts expect court challenges and note Congress declined to add preemption to the NDAA — https://www.whitehouse.gov/fact-sheets/2025/12/fact-sheet-president-donald-j-trump-ensures-a-national-policy-framework-for-artificial-intelligence/ ; https://www.npr.org/2025/12/11/nx-s1-5638562/trump-ai-david-sacks-executive-order

Inferences
- Land Logic as a developer/deployer of site-selection AI is not making "consequential decisions" about consumers. The exposure arises only if a customer uses it for tenant screening, borrower scoring, or employment decisions; the customer terms should prohibit those uses and the product should not accept consumer-level personal data as decision inputs.
- Because Colorado SB 26-189 imposes documentation duties on developers whose ADMT is used by deployers for consequential decisions, Land Logic should maintain a model card (intended use, limitations, data categories, human-review instructions) anyway; it doubles as the enterprise "AI addendum" exhibit.
- Utah and Texas disclosure norms make "you are interacting with AI" labelling in the natural-language interface a cheap, cross-state hedge.

### Q5. Privacy obligations: owner-of-record and contact data, B2B users, scraping county records

**Takeaway.** Under the CCPA, government-record data is "publicly available" and not personal information only while used for a purpose compatible with why the government maintains it; the CCPA is the only state law with no B2B/employee exemption (23-24 states now have comprehensive laws). Selling or licensing owner contact data edges toward data-broker registration (California DROP deletion duties since 1 August 2026; Texas, Oregon, Vermont, Connecticut, New Jersey registries) and, in New Jersey, Daniel's Law exposure of $1,000 per violation. Scraping public pages is weak CFAA territory after hiQ but breach-of-contract, copyright and county "no secondary distribution" terms remain live; N.C.G.S. 132-10 lets counties restrict commercial resale of GIS data.

CCPA/CPRA and state laws
- The CCPA's B2B and employee exemptions expired 1 January 2023; "The California Consumer Privacy Act is the only state law with no B2B or employee data exemption" — https://www.truevault.com/learn/ccpa-employee-and-b2b-data ; https://www.digitalcommerce360.com/2026/01/02/privacy-laws-b2b-ecommerce-compliance-2026/
- CCPA "publicly available" includes information "lawfully made available from federal, state, or local government records", but government-record data loses exempt status when used for a purpose incompatible with the purpose for which the government maintains it; the compatibility test is described as unclear — https://www.truevault.com/learn/what-is-publicly-available-information-under-the-ccpa ; https://jdsupra.com/legalnews/ccpa-privacy-faqs-does-personal-17583 ; https://california.public.law/codes/civil_code_section_1798.140
- A 2026 bill (SB 435) would narrow the "publicly available" definition; enactment not confirmed (**unverified**) — https://legiscan.com/CA/text/SB435/2025
- FPF's December 2026 report counts 23 states with comprehensive privacy laws (Florida an edge case); other trackers say 24; Alabama, Louisiana, Oklahoma and Vermont enacted laws in 2026; Indiana, Kentucky and Rhode Island laws took effect 1 January 2026; these laws typically exclude employee and B2B data — https://fpf.org/wp-content/uploads/2026/12/FPF-2026-Anatomy-of-a-State-Comprehensive-Privacy-Law-Report-R2.pdf ; https://www.bytebacklaw.com/2026/06/u-s-state-privacy-law-landscape-expands-to-24-states-what-the-latest-legislative-wave-means-for-businesses/ ; https://www.afslaw.com/perspectives/privacy-counsel/new-year-new-privacy-obligations

Data-broker regimes
- California: brokers register annually with CalPrivacy; from 1 August 2026 must check the DROP platform at least every 45 days and process deletions; fines up to $200 per day per unhonored deletion request; one source cites a $6,000 annual registration fee (figure unverified against the official schedule) — https://cppa.ca.gov/data_brokers ; https://privacy.ca.gov/drop-for-data-brokers/ ; https://www.troutman.com/insights/is-your-business-registered-key-data-broker-deadlines-and-updates-for-2027/
- Texas registration with the Secretary of State at $300 per year; Oregon fines up to $500 per violation per day; Vermont Act 138 (effective 1 January 2027) with a $900 fee plus $20,000 surety bond per one table; Connecticut and New Jersey set up registries in 2026 — https://www.datagrail.io/blog/data-privacy/data-broker-compliance/ ; https://calawyers.org/privacy-law/data-broker-regulation-framework-a-comparative-analysis-of-california-texas-vermont-and-oregon/
- California's SB 361/SB 362 add independent third-party audits for data brokers every three years from 1 January 2028 — https://www.jdsupra.com/legalnews/navigating-california-s-data-broker-1926867/

Daniel's Law (New Jersey)
- The NJ Supreme Court held unanimously (August 2026) that covered officials can sue data brokers that miss the 10-day takedown deadline without proof of intent; statutory damages are $1,000 per violation plus attorneys' fees; Atlas Data Privacy holds assigned claims from tens of thousands of individuals and remits 65 percent of recoveries; a D.N.J. court denied a constitutional challenge on 22 April 2026; the Third Circuit appeal on facial constitutionality appeared still pending — https://newjerseymonitor.com/2026/08/12/nj-supreme-court-daniels-law-ruling/ ; https://ogletree.com/insights-resources/blog-posts/data-brokers-face-slew-of-lawsuits-under-new-jersey-privacy-law/ ; https://www.womblebonddickinson.com/us/node/19821

Scraping and county records
- hiQ v. LinkedIn: the Ninth Circuit held the CFAA's "unauthorized access" prohibition did not reach scraping of public profiles, but LinkedIn ultimately prevailed on breach-of-contract and unfair-competition claims, and a December 2025 stipulated injunction bars hiQ from scraping — https://www.fbm.com/business-litigation/publications/what-recent-rulings-in-hiq-v-linkedin-and-other-cases-say-about-the-legality-of-data-scraping/ ; https://www.haynesboone.com/news/publications/the-shifting-legal-landscape-surrounding-web-scraping.pdf
- Ropes & Gray (May 2026): no appellate court has yet ruled on copyright/DMCA claims against scrapers; pending cases including NYT v. Microsoft will be pivotal — https://www.ropesgray.com/en/insights/alerts/2026/05/web-scraping-in-the-age-of-ai-guidance-for-data-owners-and-scrapers
- N.C.G.S. 132-10: county and city GIS databases "are public records", but the statute lets local governments restrict resale or use "for trade or commercial purposes", with carve-outs for resale at cost by real-estate trade associations/MLSs, use without resale by a licensed professional in practice, and news media — https://ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_132/GS_132-10.html
- Mecklenburg County GIS: "Mecklenburg County does not allow secondary distribution of its GIS data"; users should verify against recorded deeds and plats; Town of Conover: "resale of this data is strictly prohibited in accordance with North Carolina General Statutes 132-10" — https://gis.mecknc.gov/data-center ; https://it.nc.gov/documents/gicc/lgc-gis-disclaimer-examples/open
- Mecklenburg publishes tax parcel ownership data as open data with metadata, i.e. the raw owner-of-record feed exists but under the county's terms — https://maps.mecknc.gov/opendata/metadata/Tax_Parcel_Ownership_Data.html

Inferences
- Land Logic can display owner-of-record data for site-assembly research (a purpose compatible with tax-record maintenance), but building an "owner outreach" CRM with skip-traced phone/email, or selling owner lists to customers, converts it into a data-broker/CCPA sale with registration and deletion duties and NJ Daniel's Law exposure.
- Because the CCPA covers B2B contacts, Land Logic's own user records (brokers, analysts) and prospect lists need a privacy notice, DSAR handling and a DPA even though other states exempt B2B data.
- For county data, license per-county (many are open) rather than scraping assessor websites; store the source licence with each dataset.

### Q6. Accessibility obligations for a commercial SaaS

**Takeaway.** The ADA names no technical standard for private businesses, but 3,117 federal Title III web suits were filed in 2025 (up 27%), courts and settlements point to WCAG 2.1 AA, and WCAG 2.2 AA is best practice. DOJ's 2024 Title II rule requires WCAG 2.1 AA of state and local governments; an April 2026 interim final rule pushed deadlines to 26 April 2027 (populations 50,000+) and 26 April 2028 (smaller entities), and public-sector customers will flow that standard down to vendors. Enterprise RFPs ask for a VPAT/ACR. The EU Accessibility Act applies to services reaching EU consumers from 28 June 2025.

- Federal ADA Title III website suits reached 3,117 in 2025, up 27% from 2,452 in 2024; website cases were 36% of all Title III federal filings (28% prior year); including state courts, one estimate exceeds 5,000 (vendor source) — https://www.levelaccess.com/blog/web-accessibility-lawsuits
- ABA (August 2025): federal ADA enforcement has been deprioritized by the current administration, so private suits are the main driver — https://www.americanbar.org/groups/business_law/resources/business-law-today/2025-august/digital-accessibility-under-title-iii-ada/
- DOJ interim final rule effective 20 April 2026 extended Title II compliance from 24 April 2026 to 26 April 2027 for entities serving 50,000 or more, and from 26 April 2027 to 26 April 2028 for smaller entities and special districts; the WCAG 2.1 AA standard is unchanged; comments through 22 June 2026 — https://www.sog.unc.edu/blogs/coates-canons/deadlines-comply-ada-web-accessibility-requirements-extended-one-year ; https://accessibility.arizona.edu/news/doj-issues-interim-final-rule-title-ii-digital-accessibility-compliance-dates
- UNC School of Government's explainer of the 2024 rule for NC local governments — https://www.sog.unc.edu/blogs/coates-canons/understanding-new-ada-web-accessibility-requirements-state-and-local-governments-2
- Procurement: a VPAT, when completed, becomes an Accessibility Conformance Report (ACR); enterprise procurement checks accessibility at the security questionnaire, the VPAT request and the RFP clause; typical RFP language cites WCAG 2.1 AA and asks for a roadmap; federal buyers apply the Revised 508 Standards and may test vendor claims — https://www.section508.gov/buy/accessibility-in-procurement-solicitation-post-2/ ; https://accessibility.arizona.edu/procurement/accessible-procurement-language ; https://www.cms.gov/data-research/cms-information-technology/section-508-and-cms/contractors-developers/voluntary-product-assessment-template-vpat-information
- EAA: applies from 28 June 2025 to covered services reaching EU consumers with a transition to 28 June 2030 for legacy products; sources disagree whether EN 301 549 currently mandates WCAG 2.1 or 2.2 (a v4.1.1 incorporating WCAG 2.2 was expected in 2026) — https://siteimprove.com/en/blog/the-european-accessibility-act-frequently-asked-questions/ ; https://freemius.com/blog/eu-accessibility-act-software-compliance/

Inferences
- A map-heavy, natural-language UI is both an accessibility risk (canvas maps, drag interactions) and an opportunity: the conversational interface can be the accessible alternative if it is keyboard- and screen-reader-complete. Build to WCAG 2.2 AA, publish a VPAT/ACR, and treat public-sector or university customers as Title II flow-down.

### Q7. IP in AI-generated test-fits and site plans; TestFit's terms; what Land Logic's customer terms should say

**Takeaway.** Purely AI-generated designs are not copyrightable in the US (Copyright Office Part 2 report, 29 January 2025; Thaler v. Perlmutter, D.C. Cir. 18 March 2025; cert denied 2 March 2026), so "ownership" of a test-fit is mainly a contractual allocation plus whatever human-authored arrangement is added. TestFit's terms leave Customer Data with the customer, take an irrevocable licence to use it as "necessary or useful", own Usage Data, take assignment of Feedback, and make the customer responsible for results. Market practice (Common Paper 2026) shows 20% of SaaS deals now negotiate AI-specific terms, chiefly no-training commitments.

Copyrightability
- Copyright Office, "Copyright and Artificial Intelligence, Part 2: Copyrightability" (29 January 2025): works entirely generated by AI are not copyrightable; prompts alone are insufficient; protection may attach where a human selects, arranges or modifies AI output creatively or incorporates it into a larger human-authored work; applicants must disclose AI-generated material; existing law is adequate — https://copyright.gov/newsnet/2025/1060.html ; https://blogs.loc.gov/copyright/2025/02/inside-the-copyright-offices-report-copyright-and-artificial-intelligence-part-2-copyrightability/
- Thaler v. Perlmutter, 130 F.4th 1039 (D.C. Cir. 18 March 2025) upheld refusal to register an AI-generated image for lack of human authorship; cert petition filed 9 October 2025; Supreme Court denied review 2 March 2026 — https://www.supremecourt.gov/docket/docketfiles/html/public/25-449.html ; https://www.hklaw.com/en/insights/publications/2026/03/the-final-word-supreme-court-refuses-to-hear-case-on-ai-authorship

TestFit's terms (comparable)
- "Customer is and will remain the sole and exclusive owner of all right, title and interest in and to all Customer Data", subject to a consent clause (9.4) granting TestFit an irrevocable licence to use Customer Data "as necessary or useful" to perform; TestFit owns Usage Data (9.1) and takes assignment of Feedback IP (9.3); the customer is responsible for results obtained and decisions based on them and must keep its own backups; licence is for the customer's "internal purposes" only; on-prem customers may be audited during the term and six months after — https://www.testfit.io/legal/terms-of-service
- TestFit's Information Security Policy classifies customer IP in its cloud as confidential and retains usage/project information at least 30 days after subscription end; its DPA applies only to EEA/UK/Swiss personal data — https://www.testfit.io/legal/information-security-policy ; https://www.testfit.io/legal/data-processing-addendum
- No TestFit clause on AI model training on customer data or on output licensing beyond the above was found (**gap**) — https://www.testfit.io/legal

Market practice on AI terms
- Common Paper 2026 benchmark (16,140 signed agreements): about one in five CSAs (20%) negotiate an AI-specific edit, up from under 4% in 2024 — https://commonpaper.com/resources/2026-saas-contract-benchmark-report/
- Practitioner guidance: standard "Customer Data" definitions often omit prompts, outputs, embeddings and model weights, weakening deletion duties; a bare "no training" clause may not cover fine-tuning, retrieval indexes and embeddings; recommended terms include a flat no-training prohibition, defining inputs/outputs as customer confidential information, output ownership, output IP indemnity, tenant isolation, and flow-downs to subprocessors and model providers — https://businesslawtoday.org/2026/12/when-vendors-add-ai-creating-a-client-side-ai-addendum/ ; https://www.bakerlaw.com/insights/not-your-mamas-saas-ai-didnt-change-your-saas-contract-it-changed-what-it-means/ ; https://www.datagrail.io/blog/privacy-ai-prompts/create-a-procurement-ready-ai-addendum-using-this-521-word-prompt/
- Zendesk's public AI Services Addendum is a vendor-side template worth modelling — https://www.zendesk.com/dk/company/agreements-and-terms/ai-services-addendum/
- IPO's "Customer Contracting Toolkit for B2B AI Services" (July 2026) offers model clauses — https://ipo.org/wp-content/uploads/2026/07/Customer-Contracting-Toolkit-for-B2B-AI-Services-FINAL.pdf
- Apache Software Foundation guidance: terms where the vendor claims ownership of output are problematic; restrictions that travel with the output matter more than restrictions on service use — https://apache.org/legal/generative-tooling-terms-reviewed.html

Inferences
- Land Logic's customer terms should: assign all rights in Outputs (test-fits, site plans, reports) to the customer as between the parties, while stating that AI-generated portions may not be copyrightable; grant Land Logic a licence to inputs/outputs only to operate and improve the service with an explicit no-training default for enterprise tiers (or opt-in with workspace scoping); define inputs, prompts, outputs, embeddings and derived indexes as Customer Confidential Information with deletion at termination; disclaim that outputs are professional advice; and make the customer responsible for having a licensed professional review anything submitted to a jurisdiction.
- Because segment-1 brokers resell "land potential" packages to their clients (Food Lion, banks, storage), Land Logic's terms must expressly permit downstream distribution of Outputs while excluding third-party data that upstream licences (CoStar, Regrid, Esri) forbid redistributing; the product should mark report sections by redistribution status.

### Q8. Contract artefacts enterprise buyers expect and what they negotiate (MSA, DPA, SLA, security addendum, AI addendum)

**Takeaway.** A 1x-fees general liability cap is near-universal (96% of 16,140 agreements), with supercaps/unlimited carve-outs rising fast (unlimited claims 10.2% in 2026 vs 1.1% in 2025); indemnification appears in 85-90% of deals; SLAs in 26%. Buyers expect SOC 2 Type II (Type I as a bridge), a VPAT, a DPA, cyber and tech E&O certificates with $1M-$5M limits, and increasingly an AI addendum and ISO 42001/NIST AI RMF mapping.

- Common Paper 2026: "99% of SaaS contract agreements include a multiplier cap, with 96% capping at 1x"; 0.5x caps fell from 7% (2024) to 2.5% (2026); increased-cap claims rose from 4.1% (2025) to 6.9% (2026); unlimited claims 10.2% of CSAs in 2026 vs 1.1% in 2025; 2x supercaps (2.7%) overtook 5x (1.7%); covered indemnification claims 85-90%; SLAs 29% (2024) to 26% (2026) — https://commonpaper.com/resources/2026-saas-contract-benchmark-report/
- Vendor benchmarks (less transparent sample): 67% of enterprise SaaS contracts cap at 12 months of fees, 18% at 24 months; data-breach supercaps roughly 2x-5x the general cap; IBM 2025 global average breach cost USD 4.44 million — https://vendorbenchmark.com/guides/liability-cap-benchmark-enterprise-software ; https://www.koleyjessen.com/insights/publications/the-cost-of-a-data-breach-why-lawyers-fight-over-data-breach-indemnities
- SOC 2 Type II cost estimates: $20,000-$50,000+ (Promise.legal); $35,000-$80,000 all-in (ComplyJet); boutique CPA $10K-$15K, established firms $20K-$30K, Big 4 $60K+ (Trycomp); timelines 4.5-6 months (Bastion) to 9-14 months (ComplyJet); observation window 3 months minimum, 6-12 preferred; Type I can unblock a deal in 4-8 weeks; reports valid about 12 months — https://promise.legal/guides/soc2-roadmap ; https://www.complyjet.com/blog/soc-2-for-startups ; https://trycomp.ai/soc-2-cost-breakdown ; https://bastion.tech/learn/soc2/soc2-for-startups/ ; https://iomergent.com/soc-2-for-startups/
- AI governance attestations: ISO/IEC 42001 is appearing in RFPs as an "emerging expectation rather than a settled default"; NIST AI RMF is used as the baseline control set; Gartner advises sourcing leaders to align purchases with the EU AI Act, ISO/IEC 42001:2023 and NIST AI RMF; NIST publishes an AI RMF to ISO 42001 crosswalk — https://www.brightdefense.com/news/iso-42001-moves-from-ai-standard-to-vendor-requirement/ ; https://www.gartner.com/en/documents/7749521 ; https://airc.nist.gov/docs/NIST_AI_RMF_to_ISO_IEC_42001_Crosswalk.pdf
- Vendor-side templates available publicly: Common Paper Cloud Service Agreement; Esri Location Platform SLA; TestFit DPA and Information Security Policy; Placer DPA; LightBox MSA (secured PDF) — https://commonpaper.com/standards/cloud-service-agreement/ ; https://www.esri.com/content/dam/esrisites/en-us/media/legal/referenced-files/service-level-agmt-arcgis-platform.pdf ; https://www.testfit.io/legal/data-processing-addendum ; https://www.placer.ai/data-processing-addendum
- Negotiation themes reported by practitioners: training rights, deletion of embeddings/indexes at termination, model-change notice and change control, subprocessor flow-downs, output IP indemnity, tenant isolation — https://www.reedsmith.com/our-insights/blogs/technology-law-dispatch/102o3ps/when-ai-changes-the-deal-contracting-beyond-legacy-saas/ ; https://www.axiomlaw.com/blog/ai-addendums-contract-clauses-to-negotiate-with-ai-vendors

Inferences
- Segment 3 (large enterprise with security review) will send a security questionnaire, require SOC 2 Type II or a Type I plus roadmap, a VPAT, a DPA with subprocessor list, a 1x cap with a 2x-5x data-breach supercap, insurance certificates, and an AI addendum; the engineering roadmap should budget 6-12 months and roughly $20K-$80K for SOC 2 Type II and design tenant isolation and per-tenant deletion (including vector indexes) so these clauses can be signed truthfully.

## Numbers and prices

| Item | Value | As-of date | URL |
|---|---|---|---|
| Regrid Data Store licence term | 1 year from purchase, then delete | page retrieved Dec 2026 | https://app.regrid.com/store/license |
| ATTOM API evaluation terms: max cache | 24 hours; internal evaluation only | terms dated 2018 | https://api.developer.attomdata.com/legal |
| Google Geocoding/Directions lat-lng cache limit | up to 30 consecutive calendar days | current terms, Dec 2026 | https://cloud.google.com/maps-platform/terms/maps-service-terms |
| Mapbox imagery local cache limit | no more than 30 days; no commercial tracing | page retrieved Dec 2026 | https://www.mapbox.com/imagery |
| Mapbox offline tile-pack cap | 750 unique tile packs per device | docs retrieved Dec 2026 | https://docs.mapbox.com/android/maps/guides/offline/concepts/ |
| Esri ArcGIS Online ToU summary | updated 21 April 2025; offline only via Content Packages | 21 Apr 2025 | https://content.esri.com/arcgisonline/docs/tou_summary.pdf |
| Esri E300 product terms current version | 10 November 2026 | 10 Nov 2026 | https://www.esri.com/content/dam/esrisites/en-us/media/legal/product-specific-terms-of-use/e300.pdf |
| Esri Partner Network Policies effective | 6 January 2026 | 6 Jan 2026 | https://www.esri.com/content/dam/esrisites/en-us/media/pdf/esri-partner-network-policies.pdf |
| Colorado AI Act delay | 1 Feb 2026 to 30 Jun 2026 (SB25B-004, signed 28 Aug 2025) | 28 Aug 2025 | https://www.gtlaw.com/en/insights/2025/9/colorado-delays-comprehensive-ai-law-with-further-changes-anticipated |
| Colorado SB 26-189 signed / effective | 14 May 2026 / 1 Jan 2027 | 14 May 2026 | https://www.dwt.com/blogs/privacy--security-law-blog/2026/05/colorado-ai-act-repeal-new-transparency-law |
| Colorado SB 26-189 explanation deadline / record retention / cure period | 30 days / 3 years / 60 days until 1 Jan 2030 | May 2026 | https://leg.colorado.gov/bills/sb26-189 |
| Texas TRAIGA effective | 1 January 2026 | Dec 2025 | https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/consumer-ai-rights |
| California CCPA ADMT compliance date | 1 January 2027 | regs finalized 23 Sep 2025 | https://news.bloomberglaw.com/legal-exchange-insights-and-commentary/californias-admt-regulations-reshape-the-ai-business-landscape |
| California risk-assessment attestation deadlines | 1 Apr 2028 (>$100M), 1 Apr 2029 ($50-100M), 1 Apr 2030 (<$50M) | Sep 2025 | https://www.pwc.com/us/en/services/consulting/risk-regulatory/library/tech-regulatory-policy-developments/ca-policies.html |
| California AB 2013 effective | 1 January 2026 | Jan 2026 | https://www.goodwinlaw.com/en/insights/publications/2026/01/alerts-otherindustries-californias-ab-2013-takes-effect |
| Utah AI Policy Act sunset | 1 July 2027 (SB 332); amendments effective 7 May 2025 | May 2025 | https://www.davispolk.com/insights/client-update/utah-scales-back-reach-generative-ai-consumer-protection-law |
| Federal EO on state AI laws | signed 11 Dec 2025; Task Force within 30 days; Commerce evaluation within 90 days | 11 Dec 2025 | https://www.whitehouse.gov/fact-sheets/2025/12/fact-sheet-president-donald-j-trump-ensures-a-national-policy-framework-for-artificial-intelligence/ |
| ADA Title III federal web suits | 3,117 in 2025 (+27% vs 2,452 in 2024); 36% of Title III filings | 2025 full year | https://www.levelaccess.com/blog/web-accessibility-lawsuits |
| DOJ Title II deadlines (interim final rule) | 26 Apr 2027 (pop. 50,000+); 26 Apr 2028 (<50,000); IFR effective 20 Apr 2026 | 20 Apr 2026 | https://www.sog.unc.edu/blogs/coates-canons/deadlines-comply-ada-web-accessibility-requirements-extended-one-year |
| EAA application date | 28 June 2025 (transition to 28 June 2030) | Jun 2025 | https://siteimprove.com/en/blog/the-european-accessibility-act-frequently-asked-questions/ |
| Copyright Office Part 2 report | 29 January 2025 | 29 Jan 2025 | https://copyright.gov/newsnet/2025/1060.html |
| Thaler v. Perlmutter | D.C. Cir. 18 Mar 2025; cert denied 2 Mar 2026 | 2 Mar 2026 | https://www.supremecourt.gov/docket/docketfiles/html/public/25-449.html |
| Moffatt v. Air Canada damages | CA$650.88 + CA$36.14 interest + CA$125 fees | 14 Feb 2024 (older) | https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot |
| NCBELS AI guidelines approved | 16 July 2025 (posted 28 July 2025) | Jul 2025 | https://www.ncbels.org/wp-content/uploads/2025/07/Guidelines-on-the-Use-of-Artificial-Intelligence-in-Engineering-and-Surveying-Services-FINAL.pdf |
| Federal AVM quality-control rule effective | 1 October 2025 | Oct 2025 | https://www.federalregister.gov/documents/2024/08/07/2024-16197/quality-control-standards-for-automated-valuation-models |
| Common Paper benchmark sample | 16,140 signed agreements; 96% cap at 1x; unlimited claims 10.2% (2026) vs 1.1% (2025); AI edits 20% vs <4% (2024); SLAs 26% | 2026 report | https://commonpaper.com/resources/2026-saas-contract-benchmark-report/ |
| Data-breach supercap range (vendor benchmark) | 2x-5x general cap; 67% cap at 12 months fees | 2025-2026 | https://vendorbenchmark.com/guides/liability-cap-benchmark-enterprise-software |
| IBM average breach cost | USD 4.44 million | 2025 | https://www.koleyjessen.com/insights/publications/the-cost-of-a-data-breach-why-lawyers-fight-over-data-breach-indemnities |
| SOC 2 Type II cost | $20K-$50K+ (Promise.legal); $35K-$80K (ComplyJet); $10K-$15K boutique to $60K+ Big 4 (Trycomp) | 2025-2026 | https://promise.legal/guides/soc2-roadmap ; https://www.complyjet.com/blog/soc-2-for-startups ; https://trycomp.ai/soc-2-cost-breakdown |
| SOC 2 Type II timeline | 4.5-6 months (Bastion) to 9-14 months (ComplyJet); Type I in 4-8 weeks | 2025-2026 | https://bastion.tech/learn/soc2/soc2-for-startups/ ; https://www.complyjet.com/blog/soc-2-for-startups |
| Insurance limits by stage (Vouch) | ~$1M seed; $2-3M Series A/B; $5M Series C; $10M+ growth; enterprise cyber asks $10M-$20M | 2026 | https://www.vouch.us/blog/how-much-business-insurance-do-ai-companies-need |
| Embroker AI endorsement auto-included | from 5 August 2025 | Aug 2025 | https://www.embroker.com/blog/embroker-launches-ai-coverage/ |
| Avg tech E&O premium, 1-4 employees (MoneyGeek, unverified) | $74/month ($888/year) | 2025 | https://www.moneygeek.com/insurance/business/tech-it/errors-and-omissions/ |
| California DROP | check at least every 45 days from 1 Aug 2026; $200/day per unhonored deletion | Aug 2026 | https://cppa.ca.gov/data_brokers |
| Data-broker fees | Texas $300/yr; Vermont $900 + $20,000 bond (Act 138, eff. 1 Jan 2027); California $6,000/yr (unverified) | 2026 | https://www.datagrail.io/blog/data-privacy/data-broker-compliance/ |
| Daniel's Law statutory damages | $1,000 per violation + fees; Atlas remits 65% to assignors | Aug 2026 | https://ogletree.com/insights-resources/blog-posts/data-brokers-face-slew-of-lawsuits-under-new-jersey-privacy-law/ |
| State comprehensive privacy laws | 23 (FPF, Dec 2026) or 24 (ByteBack, Jun 2026); 4 enacted in 2026 | Dec 2026 | https://fpf.org/wp-content/uploads/2026/12/FPF-2026-Anatomy-of-a-State-Comprehensive-Privacy-Law-Report-R2.pdf |
| CoStar v. Zillow | suit filed 30 Jul 2025 over almost 47,000 photographs | Jul 2025 | https://www.costargroup.com/press-room/legal/litigation-crexi |

## Implications for Land Logic

1. Build a "data entitlement" layer before building features. Every dataset (parcel, zoning, demographics, listings, mobility, imagery, basemap) must carry machine-readable licence metadata: source, tenant(s) entitled, display-only vs exportable, cache TTL (e.g., 30 days for Google coordinates, none for Google tiles, written approval for Regrid tiles), attribution string, AI-training permitted (yes/no/internal-only), and deletion-on-termination duty. Reports and exports should be assembled from this metadata so that a broker's "land potential" package to Food Lion contains only redistributable layers, with CoStar-style "excerpt" limits enforced automatically.
2. Negotiate OEM/redistribution agreements early and price them into tiers. Regrid (API tiers plus written derivative/offline approval), ATTOM (bulk licence with explicit display and derived-product rights), Esri (Partner Network, OEM/sublicense authorization, Location Platform for basemaps/geocoding), and an imagery vendor with ML-permitted terms. Assume CoStar and Placer are "bring your own licence" integrations, not server-side ingests, until an enterprise agreement says otherwise.
3. Decide the basemap strategy per deployment tier. Multi-tenant SaaS: Esri Location Platform or Google/Mapbox under standard terms, with per-user cache isolation and TTLs. Dedicated/"PaaS" for segment 3: ArcGIS Enterprise with Content Packages and/or an open basemap (OSM/Overture) plus licensed imagery; do not promise Google or Mapbox basemaps in an on-prem or air-gapped deployment.
4. Position AI output as decision support for professionals, in the UI and the contract. Label zoning, permit, feasibility and cost outputs with confidence, as-of date and a link to the ordinance or permit record; show "AI-generated, verify with the jurisdiction" inline, not only in the ToS (Moffatt). Never render anything that looks like a sealed drawing; call test-fits "conceptual" and route anything submitted to a jurisdiction through the customer's PE/PLS/architect of record. Keep per-project logs of inputs, prompts, outputs and versions so licensees can meet NCBELS-style documentation duties.
5. Draft customer terms with: customer ownership of Outputs (with a notice that AI-only portions may be uncopyrightable); inputs, prompts, outputs, embeddings and indexes defined as Customer Confidential Information; no-training default for enterprise tiers and workspace-scoped opt-in otherwise; prohibited uses including tenant screening, lending, employment or any "consequential decision" about an individual (keeps Land Logic outside Colorado SB 26-189, California ADMT and TRAIGA's core); professional-review requirement; 1x-fees cap with a 2x-5x data-breach/confidentiality supercap; and an AI addendum exhibit (model card: intended use, limitations, data categories, human-review instructions, subprocessor/model-provider list, change-notice commitment).
6. Treat owner-of-record data as a research display, not a product. Show it for assemblage analysis (compatible with the government's purpose); do not sell owner lists, do not append skip-traced contacts without a privacy review; if the roadmap includes owner outreach, plan for data-broker registration (CA, TX, OR, VT, CT, NJ), DROP deletion processing, and a Daniel's Law takedown workflow. Apply CCPA notice/DSAR handling to Land Logic's own B2B user and prospect data.
7. Prefer licensed county/state open data to scraping. Store each county's terms (e.g., Mecklenburg "no secondary distribution", N.C.G.S. 132-10 commercial-use limits) with the dataset; where a county forbids redistribution, serve it display-only.
8. Make accessibility a first-class requirement: WCAG 2.2 AA target, keyboard- and screen-reader-complete conversational interface as the accessible alternative to the map canvas, a maintained VPAT/ACR, and Title II flow-down readiness for public-sector or university customers.
9. Plan the security/compliance runway: SOC 2 Type I within the first enterprise sales cycle, Type II within 6-12 months (budget roughly $20K-$80K), tenant isolation with per-tenant deletion including vector indexes, a published subprocessor list, and NIST AI RMF mapping (ISO 42001 as a later differentiator for segment 3).
10. Buy tech E&O plus cyber with an explicit AI-output endorsement, starting around $1M-$2M per line and scaling to $5M as enterprise contracts demand; review SLA language so uptime or accuracy promises do not become excluded contractual liability.
11. Add "you are interacting with AI" labelling and an escalation-to-human path in the natural-language UI; it satisfies Utah's safe harbor and Texas/Colorado disclosure norms cheaply and reassures older users.
12. Track three moving targets quarterly: Colorado SB 26-189 litigation and AG rulemaking before 1 January 2027; the federal AI Litigation Task Force and any preemption statute; and DOJ's Title II rule (further changes expected after the April 2026 IFR).

## Open questions

- What exactly do Regrid, ATTOM, LightBox, CoStar and Placer OEM/redistribution agreements cost and permit (display, export, derived products, AI use, dedicated deployments)? None are public; needs direct vendor conversations under NDA.
- What does the Esri Partner Network License Use Guide say about sublicensing ArcGIS Online/Location Platform capabilities and third-party data (Regrid via ArcGIS Marketplace) inside a startup's fee-based product? Gated behind the Partner Community.
- What are Mapbox's current Product Terms on caching and derived data for the Maps/Tilesets APIs (not Dash)? Not retrievable in this environment.
- Which imagery vendors (Nearmap, Maxar, Vexcel, EagleView) will license imagery for ML-derived features in a SaaS, and at what price?
- Is TRAIGA enjoined anywhere? One law-firm note implied a 23 December 2025 W.D. Tex. injunction, but evidence points to a different statute; confirm on the docket.
- Will Colorado SB 26-189 take effect 1 January 2027 given x.AI's challenge, and what will the AG's disclosure rules say?
- Has California SB 435 (narrowing "publicly available") been enacted, and has SB 942/CAITA's operative date shifted?
- Does any state appraisal board require AVM-style land-value outputs to be labelled "not an appraisal", and does NC's Appraisal Board treat software-generated land values as broker price opinions or appraisals?
- Where is the line between an unlicensed "conceptual site plan" and the practice of engineering/surveying/architecture in NC and neighbouring states (SC, GA, VA, TN) for AI test-fits that include grading, stormwater, parking counts or setbacks? Needs board advisory opinions.
- What AI-output coverage wording do the main tech E&O carriers (Coalition, At-Bay, Vouch, Embroker, BOXX) actually offer in 2026, and what exclusions apply to "advice" products?
- Will the Third Circuit uphold Daniel's Law, and how many other states adopt similar address-protection statutes that reach owner-of-record displays?
- What does the DOJ do with the Title II rule after the April 2026 interim final rule, and will any federal Title III web standard emerge?

## Sources

- https://regrid.com/terms/api
- https://app.regrid.com/store/license
- https://app.regrid.com/orders/cart
- https://regrid.com/terms/data-eula
- https://regrid.com/terms/researchers-academics
- https://regrid.com/terms/subscription
- https://esri.com/en-us/arcgis-marketplace/listing/products/38b244b66af14159acbe8fe544123429
- https://api.developer.attomdata.com/legal
- https://nexus.attomdata.com/termsofuse
- https://www.attomdata.com/terms-of-use/
- https://www.attomdata.com/solutions/bulk-data-licensing/faqs/
- https://www.attomdata.com/news/attom-insights/best-apis-real-estate/
- https://www.attomdata.com/data/property-data/nationwide-building-permit-data/
- https://www.lightboxre.com/wp-content/uploads/securepdfs/2025/01/2025.01.01-Master-Services-Agreement-Secured.pdf
- https://developer.lightboxre.com/apis/parcels
- https://www.lightboxre.com/?p=12811
- https://lightboxre.com/zoning-data/
- https://www.costar.com/sites/costar.com.na/files/2025-02/CoStar%20-%20License%20Agreement%20Terms%20and%20Conditions%20(7-28-2023).pdf
- https://www.costar.com/sites/costar.com.na/files/2023-11/Product%20Terms%20and%20Conditions%20%28US%29%20LIVE%20%286-1-2022%29%20%2B%20STR.pdf
- https://www.costar.com/CoStarTerms-and-Conditions
- https://www.costargroup.com/press-room/legal/litigation-crexi
- https://www.realestatenews.com/2025/10/21/crmls-venture-sues-costar-homes-com-over-unpaid-fees
- https://www.rismedia.com/2025/10/27/court-report-crmls-and-costar-reconcile-supreme-court-affirms-fair-use-in-floor-plans/
- https://propmodo.com/crexis-antitrust-case-against-costar-moves-forward-after-supreme-court-decision/
- https://dicellolevitt.com/wp-content/uploads/2026/04/Antitrust-Class-Action-Complaint-Against-CoStar-Group.pdf
- https://placer.ai/terms-of-service/
- https://www.placer.ai/placer-license-agreement/1
- https://www.placer.ai/services-agreement-v2-draft
- https://www.placer.ai/data-processing-addendum
- https://www.placer.ai/company/privacy-faq
- https://doc.arcgis.com/en/business-analyst/web/data-best-practices.htm
- https://www.esri.com/en-us/legal/terms/data-attributions
- https://doc.arcgis.com/EN/ESRI-DEMOGRAPHICS/REFERENCE/terms-use.htm
- https://esri.com/legal/third-party-data
- https://www.esri.com/content/dam/esrisites/en-us/media/pdf/esri-partner-network-policies.pdf
- https://www.esri.com/content/dam/esrisites/en-us/media/misc/private/startup-graduation-epn-program-requirement-guide.pdf
- https://www.esri.com/content/dam/esrisites/en-us/media/misc/private/esri-partner-network-benefits-matrix.pdf
- https://www.esri.com/content/dam/esrisites/en-us/media/misc/private/epn-supplemental-policies-for-startup-program.pdf
- https://www.nearmap.com/legal/production-license-terms-and-conditions
- https://www.precisely.com/legal/licensing/mapbox-tiles-06-2021/
- https://developers.google.com/maps/documentation/tile/policies
- https://cloud.google.com/maps-platform/terms/maps-service-terms
- https://developers.google.com/maps/documentation/places/web-service/policies
- https://cloud.google.com/maps-platform/terms
- https://cloud.google.com/archive/maps-platform/terms/maps-service-terms-20260602
- https://cloud.google.com/archive/maps-platform/terms/maps-service-terms-20260610
- https://www.mapbox.com/imagery
- https://docs.mapbox.com/android/maps/guides/offline/concepts/
- https://docs.mapbox.com/help/dive-deeper/mobile-offline/
- https://www.mapbox.com/legal/marketplace-terms
- https://www.mapbox.com/legal/dash-app-terms
- https://www.mapbox.com/legal/product-terms
- https://www.mapbox.com/legal/usg-tos
- https://content.esri.com/arcgisonline/docs/tou_summary.pdf
- https://www.esri.com/content/dam/esrisites/en-us/media/legal/product-specific-terms-of-use/e300.pdf
- https://www.esri.com/content/dam/esrisites/en-us/media/legal/platform/platform-legal.pdf
- https://location.arcgis.com/help/deployment/
- https://www.esri.com/content/dam/esrisites/en-us/media/legal/referenced-files/service-level-agmt-arcgis-platform.pdf
- https://www.yellowstonecountymt.gov/BOCCDocs/2026/BOCCREG/20260505_1568/16397_nearmap-products-agreement_website_us230215_nea_(2).pdf
- https://cf.nmws.nearmap.com/legal/product-specific-terms
- https://lists.openstreetmap.org/pipermail/talk/2011-June/058808.html
- https://wiki.openstreetmap.org/wiki/Nearmap
- https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot
- https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-february/bc-tribunal-confirms-companies-remain-liable-information-provided-ai-chatbot/
- https://www.pinsentmasons.com/out-law/news/air-canada-chatbot-case-highlights-ai-liability-risks
- https://mcmillan.ca/insights/a-word-of-caution-company-liable-for-misrepresentations-made-by-chatbot/
- https://www.zoneomics.com/terms-of-use
- https://www.zoneomics.com/faqs/the-zoning-apis?faq=24
- https://propertyzoned.com/terms
- https://gisapps.chicago.gov/ZoningMapWeb/terms.html
- https://www.nyc.gov/site/planning/data-maps/disclaimer-web-based-products.page
- https://phila.gov/zoning-summary-generator/terms.html
- https://www.constructconnect.com/takeoff-addendum
- https://costflowai.com/legal/terms/
- https://www.thomsonreuters.com/en-us/posts/government/ai-impacts-unauthorized-practice-of-law
- https://www.ncsc.org/sites/default/files/media/document/AI_UPL_WhitePaper.pdf
- https://mnbar.org/docs/default-source/default-document-library/msba-ai-working-group-final-report-and-recommendations.pdf
- https://news.bloomberglaw.com/financial-accounting/california-bar-to-vote-on-ai-guidelines-over-disclosure-billing
- https://nysba.org/wp-content/uploads/2026/10/AIETC-Ethics-Guidelines-2026-10-23-11AM-V7-FINAL.pdf
- https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/ByChapter/Chapter_89C.html
- https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_89C/GS_89C-3.html
- https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_89C/GS_89C-25.html
- https://www.ncbels.org/wp-content/uploads/2025/07/Guidelines-on-the-Use-of-Artificial-Intelligence-in-Engineering-and-Surveying-Services-FINAL.pdf
- https://www.ncbels.org/news/
- https://www.ncbels.org/wp-content/uploads/2025/12/NC-Bulletin-Fall-2025.pdf
- https://connect.ncdot.gov/resources/Geological/Documents/11_Unmanned%20Aircraft%20Systems%20and%20Surveying_David%20Tuttle.pdf
- https://dopl.idaho.gov/wp-content/uploads/2026/01/IPELS-AI-Statement.pdf
- https://www.peo.on.ca/sites/default/files/2025-11/EGBC_Use_of_Artificial_Intelligence_in_Professional_Work.pdf
- https://content.aia.org/sites/default/files/2016-04/StateXStateLawMatrix-Practice-of-Architecture-Statutory-Exemptions.pdf
- https://www.op.nysed.gov/professions/architecture/professional-practice/practice
- https://ncleg.gov/EnactedLegislation/Statutes/PDF/ByChapter/Chapter_83A.pdf
- https://www.federalregister.gov/documents/2024/08/07/2024-16197/quality-control-standards-for-automated-valuation-models
- https://www.mayerbrown.com/en/insights/publications/2025/10/mortgage-originators-and-secondary-market-participants-take-note-the-final-rule-on-automated-valuation-models-is-now-effective-and-could-apply-to-you
- https://www.vouch.us/blog/how-much-business-insurance-do-ai-companies-need
- https://www.vouch.us/blog/how-much-cyber-insurance-do-i-need
- https://www.vouch.us/blog/errors-omissions-vs-ai
- https://www.embroker.com/blog/embroker-launches-ai-coverage/
- https://www.honigman.com/the-matrix/ai-insurance-gap-what-it-means-for-technology-contracts
- https://corgi.insure/saas
- https://relminsurance.com/tech-eo-for-ai-products-what-it-covers-hallucinations-model-errors-bad-advice-ip-and-training-data-and-contractual-liability/
- https://www.moneygeek.com/insurance/business/tech-it/errors-and-omissions/
- https://www.gtlaw.com/en/insights/2025/9/colorado-delays-comprehensive-ai-law-with-further-changes-anticipated
- https://www.akingump.com/en/insights/ai-law-and-regulation-tracker/colorado-postpones-implementation-of-colorado-ai-act-sb-24-205
- https://www.dwt.com/blogs/privacy--security-law-blog/2026/05/colorado-ai-act-repeal-new-transparency-law
- https://leg.colorado.gov/bills/sb26-189
- https://leg.colorado.gov/bill_files/115880/download
- https://www.nortonrosefulbright.com/en-us/knowledge/publications/18733d31/colorado-enacts-revised-ai-law
- https://content.leg.colorado.gov/sites/default/files/r26-580-summary-of-it-and-ai-legislation-accessible.pdf
- https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/consumer-ai-rights
- https://www.nortonrosefulbright.com/en-us/knowledge/publications/c6c60e0c/the-texas-responsible-ai-governance-act
- https://perkinscoie.com/insights/update/texas-enacts-responsible-artificial-intelligence-governance-act
- https://aigovernance.com/policy/texas-responsible-ai-governance-act
- https://www.hklaw.com/en/insights/publications/2026/02/privacy-and-cybersecurity-legislation-in-texas
- https://ccianet.org/wp-content/uploads/2026/05/CCIA_Order-denying-stay.pdf
- https://aigovernance.com/news/texas-ag-sues-openai-seeks-court-approval-for-new-model-releases
- https://news.bloomberglaw.com/legal-exchange-insights-and-commentary/californias-admt-regulations-reshape-the-ai-business-landscape
- https://www.pwc.com/us/en/services/consulting/risk-regulatory/library/tech-regulatory-policy-developments/ca-policies.html
- https://cppa.ca.gov/regulations/pdf/ccpa_updates_cyber_risk_admt_appr_text.pdf
- https://www.goodwinlaw.com/en/insights/publications/2026/01/alerts-otherindustries-californias-ab-2013-takes-effect
- https://www.crowell.com/en/insights/client-alerts/californias-ab-2013-requires-generative-ai-data-disclosure-by-january-1-2026
- https://trustarc.com/resource/california-ai-transparency-laws-sb942-ab2013/
- https://www.davispolk.com/insights/client-update/utah-scales-back-reach-generative-ai-consumer-protection-law
- https://le.utah.gov/Session/2025/bills/enrolled/SB0332.pdf
- https://fpf.org/wp-content/uploads/2025/04/Overview-of-Utahs-2025-Enacted-AI-Legislation.pdf
- https://le.utah.gov/Session/2026/bills/introduced/HB0438.pdf
- https://www.whitehouse.gov/fact-sheets/2025/12/fact-sheet-president-donald-j-trump-ensures-a-national-policy-framework-for-artificial-intelligence/
- https://www.npr.org/2025/12/11/nx-s1-5638562/trump-ai-david-sacks-executive-order
- https://www.truevault.com/learn/ccpa-employee-and-b2b-data
- https://www.digitalcommerce360.com/2026/01/02/privacy-laws-b2b-ecommerce-compliance-2026/
- https://www.truevault.com/learn/what-is-publicly-available-information-under-the-ccpa
- https://jdsupra.com/legalnews/ccpa-privacy-faqs-does-personal-17583
- https://california.public.law/codes/civil_code_section_1798.140
- https://legiscan.com/CA/text/SB435/2025
- https://fpf.org/wp-content/uploads/2026/12/FPF-2026-Anatomy-of-a-State-Comprehensive-Privacy-Law-Report-R2.pdf
- https://www.bytebacklaw.com/2026/06/u-s-state-privacy-law-landscape-expands-to-24-states-what-the-latest-legislative-wave-means-for-businesses/
- https://www.afslaw.com/perspectives/privacy-counsel/new-year-new-privacy-obligations
- https://cppa.ca.gov/data_brokers
- https://privacy.ca.gov/drop-for-data-brokers/
- https://www.troutman.com/insights/is-your-business-registered-key-data-broker-deadlines-and-updates-for-2027/
- https://www.datagrail.io/blog/data-privacy/data-broker-compliance/
- https://calawyers.org/privacy-law/data-broker-regulation-framework-a-comparative-analysis-of-california-texas-vermont-and-oregon/
- https://www.jdsupra.com/legalnews/navigating-california-s-data-broker-1926867/
- https://newjerseymonitor.com/2026/08/12/nj-supreme-court-daniels-law-ruling/
- https://ogletree.com/insights-resources/blog-posts/data-brokers-face-slew-of-lawsuits-under-new-jersey-privacy-law/
- https://www.womblebonddickinson.com/us/node/19821
- https://www.fbm.com/business-litigation/publications/what-recent-rulings-in-hiq-v-linkedin-and-other-cases-say-about-the-legality-of-data-scraping/
- https://www.haynesboone.com/news/publications/the-shifting-legal-landscape-surrounding-web-scraping.pdf
- https://www.ropesgray.com/en/insights/alerts/2026/05/web-scraping-in-the-age-of-ai-guidance-for-data-owners-and-scrapers
- https://ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_132/GS_132-10.html
- https://gis.mecknc.gov/data-center
- https://it.nc.gov/documents/gicc/lgc-gis-disclaimer-examples/open
- https://maps.mecknc.gov/opendata/metadata/Tax_Parcel_Ownership_Data.html
- https://www.levelaccess.com/blog/web-accessibility-lawsuits
- https://www.americanbar.org/groups/business_law/resources/business-law-today/2025-august/digital-accessibility-under-title-iii-ada/
- https://www.sog.unc.edu/blogs/coates-canons/deadlines-comply-ada-web-accessibility-requirements-extended-one-year
- https://accessibility.arizona.edu/news/doj-issues-interim-final-rule-title-ii-digital-accessibility-compliance-dates
- https://www.sog.unc.edu/blogs/coates-canons/understanding-new-ada-web-accessibility-requirements-state-and-local-governments-2
- https://www.section508.gov/buy/accessibility-in-procurement-solicitation-post-2/
- https://accessibility.arizona.edu/procurement/accessible-procurement-language
- https://www.cms.gov/data-research/cms-information-technology/section-508-and-cms/contractors-developers/voluntary-product-assessment-template-vpat-information
- https://siteimprove.com/en/blog/the-european-accessibility-act-frequently-asked-questions/
- https://freemius.com/blog/eu-accessibility-act-software-compliance/
- https://copyright.gov/newsnet/2025/1060.html
- https://blogs.loc.gov/copyright/2025/02/inside-the-copyright-offices-report-copyright-and-artificial-intelligence-part-2-copyrightability/
- https://www.supremecourt.gov/docket/docketfiles/html/public/25-449.html
- https://www.hklaw.com/en/insights/publications/2026/03/the-final-word-supreme-court-refuses-to-hear-case-on-ai-authorship
- https://www.testfit.io/legal/terms-of-service
- https://www.testfit.io/legal/information-security-policy
- https://www.testfit.io/legal/data-processing-addendum
- https://www.testfit.io/legal
- https://commonpaper.com/resources/2026-saas-contract-benchmark-report/
- https://businesslawtoday.org/2026/12/when-vendors-add-ai-creating-a-client-side-ai-addendum/
- https://www.bakerlaw.com/insights/not-your-mamas-saas-ai-didnt-change-your-saas-contract-it-changed-what-it-means/
- https://www.datagrail.io/blog/privacy-ai-prompts/create-a-procurement-ready-ai-addendum-using-this-521-word-prompt/
- https://www.zendesk.com/dk/company/agreements-and-terms/ai-services-addendum/
- https://ipo.org/wp-content/uploads/2026/07/Customer-Contracting-Toolkit-for-B2B-AI-Services-FINAL.pdf
- https://apache.org/legal/generative-tooling-terms-reviewed.html
- https://vendorbenchmark.com/guides/liability-cap-benchmark-enterprise-software
- https://www.koleyjessen.com/insights/publications/the-cost-of-a-data-breach-why-lawyers-fight-over-data-breach-indemnities
- https://promise.legal/guides/soc2-roadmap
- https://www.complyjet.com/blog/soc-2-for-startups
- https://trycomp.ai/soc-2-cost-breakdown
- https://bastion.tech/learn/soc2/soc2-for-startups/
- https://iomergent.com/soc-2-for-startups/
- https://www.brightdefense.com/news/iso-42001-moves-from-ai-standard-to-vendor-requirement/
- https://www.gartner.com/en/documents/7749521
- https://airc.nist.gov/docs/NIST_AI_RMF_to_ISO_IEC_42001_Crosswalk.pdf
- https://commonpaper.com/standards/cloud-service-agreement/
- https://www.reedsmith.com/our-insights/blogs/technology-law-dispatch/102o3ps/when-ai-changes-the-deal-contracting-beyond-legacy-saas/
- https://www.axiomlaw.com/blog/ai-addendums-contract-clauses-to-negotiate-with-ai-vendors

## Verification (adversarial pass)

Pass run 27 December 2026 by an independent fact-checker trying to refute the claims above with fresh searches (law-firm alerts, agency pages, dockets, vendor pages). Web-search budget ran out part-way through the pass, so a second group of claims is listed as "not tested" rather than silently accepted. Nothing here is legal advice.

### Verdicts

| # | Claim in notes | Verdict | Correction / nuance | URL relied on |
|---|---|---|---|---|
| 1 | Colorado SB 26-189 signed 14 May 2026, repeals and replaces the 2024 CAIA with an ADMT/"consequential decision" framework, effective 1 Jan 2027 unless x.AI's challenge delays it; AG-only enforcement, no private right of action | confirmed | Multiple firms (HK, Goodwin, DLA, MoFo, DWT) agree; one notes SB 26-189 removed many provisions x.AI attacked, so the challenge may become moot rather than delay the law. | https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189 |
| 2 | Texas TRAIGA effective 1 Jan 2026; no TRAIGA injunction; the 23 Dec 2025 W.D. Tex. injunction concerned a different statute | confirmed | The enjoined law was the Texas App Store Accountability Act (SB 2420), not TRAIGA; no source found enjoining TRAIGA. | https://www.hklaw.com/en/insights/publications/2026/02/privacy-and-cybersecurity-legislation-in-texas |
| 3 | CPPA regs approved 23 Sep 2025; ADMT compliance from 1 Jan 2027; risk-assessment attestations phase in 1 Apr 2028 (>$100M), 2029, 2030 | needs_nuance | OAL approval date is 23 Sep 2025 in most sources (Baker McKenzie says 22 Sep). ADMT 1 Jan 2027 is consistent. But the risk-assessment duty itself starts 1 Jan 2026 for covered processing; 1 Apr 2028 is the first submission/attestation deadline (covering 2026-27 assessments). The 2029/2030 revenue-tier dates were not confirmed by independent sources and should be checked against the regulation text. | https://www.hunton.com/privacy-and-information-security-law/newly-approved-ccpa-regulations-have-staggered-deadlines-for-compliance |
| 4 | Common Paper 2026 benchmark: 16,140 agreements; 96% cap at 1x; unlimited claims 10.2% (2026) vs 1.1% (2025); SLAs 26%; ~20% of deals negotiate AI-specific edits | confirmed | Figures match Common Paper's own report page (published 15 Jul 2026, 2,223 companies). Caveat: single-vendor sample of companies using Common Paper templates, skewed to startups/SMB; the report also says explicit no-training clauses appear in only 14% of agreements. | https://commonpaper.com/resources/2026-saas-contract-benchmark-report/ |
| 5 | 3,117 federal ADA Title III website suits in 2025, up 27% from 2,452 in 2024; 36% of Title III filings | confirmed | Numbers are Seyfarth Shaw's count (Level Access repeats it). Nuance: 2025 is not a record; Seyfarth shows 3,255 in 2022, so 2025 is a rebound to the second-highest year. The ">5,000 including state courts" figure is Level Access's own vendor estimate. | https://www.adatitleiii.com/2026/03/federal-court-website-accessibility-lawsuit-filings-bounce-back-in-2025/ |
| 6 | DOJ interim final rule (20 Apr 2026) moved Title II web deadlines to 26 Apr 2027 (pop. 50,000+) and 26 Apr 2028 (smaller/special districts); WCAG 2.1 AA unchanged; comments to 22 Jun 2026 | confirmed | Federal Register 91 FR (2026-07663) confirms dates and that nothing else in the 2024 rule changed; one law-firm alert's "27 April 2027" is an error. | https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web |
| 7 | Thaler v. Perlmutter: D.C. Cir. 130 F.4th 1039 (2025); cert denied 2 Mar 2026 | confirmed | SCOTUS docket 25-449 and SCOTUSblog show denial on 2 Mar 2026, without comment; D.C. Circuit human-authorship ruling stands. | https://www.supremecourt.gov/docket/docketfiles/html/public/25-449.html |
| 8 | NCBELS AI guidelines approved 16 Jul 2025 (posted 28 Jul 2025); licensee keeps complete responsibility; keep records of inputs/outputs | confirmed | PDF header says 16 Jul 2025; the Board's news page shows 28 Jul 2025, so cite both. Guidelines are Board guidance, not a rule in the NC Administrative Code. | https://www.ncbels.org/wp-content/uploads/2025/07/Guidelines-on-the-Use-of-Artificial-Intelligence-in-Engineering-and-Surveying-Services-FINAL.pdf |
| 9 | Google Geocoding/Directions lat-lng may be cached up to 30 consecutive calendar days; Place IDs storable indefinitely | confirmed | Current Service Specific Terms and the Geocoding policy page agree; wording differs slightly in EEA terms and archived versions. | https://cloud.google.com/maps-platform/terms/maps-service-terms |
| 10 | Regrid Data Store: 1-year term then delete; attribution on public pages; no AI training except internal models whose outputs do not reproduce substantial data; cart page bans public LLM upload but allows licensee's own proprietary AI | confirmed | Licence text matches. Nuance: the cart page is softer than the licence (says derivative works are OK and attribution is "appreciated"); the signed licence controls. Regrid's separate Data EULA has 30-day termination on notice, not a 1-year term. | https://app.regrid.com/store/license |
| 11 | California DROP: brokers must process from 1 Aug 2026 at least every 45 days; $200/day per unhonored deletion; $6,000 annual registration fee | needs_nuance | 1 Aug 2026 start and 45-day access cadence confirmed on CalPrivacy; CalPrivacy and TechCrunch describe a 90-day window to complete deletions. Neither the $200/day figure nor the $6,000 fee was confirmed from an official page in this pass; the fee changes yearly and a separate one-time DROP access fee also applies from 1 Aug 2026. Treat both dollar figures as unverified until checked against Civ. Code 1798.99.80 et seq. and the CPPA fee notice. | https://privacy.ca.gov/drop-for-data-brokers/ |
| 12 | NJ Supreme Court (Aug 2026) held Daniel's Law liability needs no proof of intent/negligence; $1,000 per violation; Third Circuit constitutional challenge pending | confirmed | Decision 12 Aug 2026 (A-8-25, Atlas Data Privacy); certified question answered, case returns to Third Circuit. Nuance: NJ Monitor puts Atlas's subscribers at about 19,000, not "tens of thousands"; the 65% remittance figure was not independently confirmed. | https://newjerseymonitor.com/2026/08/12/nj-supreme-court-daniels-law-ruling/ |
| 13 | Executive order signed 11 Dec 2025 creates AI Litigation Task Force (30 days), Commerce evaluation (90 days), BEAD conditions, calls for preemptive federal framework | confirmed | White House fact sheet and law-firm alerts agree; the EO names Colorado's AI Act specifically. Not checked: whether the Commerce evaluation was published (~March 2026) or whether the Task Force has filed suits. | https://whitehouse.gov/fact-sheets/2025/12/fact-sheet-president-donald-j-trump-ensures-a-national-policy-framework-for-artificial-intelligence |
| 14 | Utah SB 332 extends the AI Policy Act to 1 Jul 2027; SB 226 narrows disclosure to on-request and "high-risk" interactions with a safe harbor; effective 7 May 2025 | confirmed | Enrolled SB 332 sets repeal date 1 Jul 2027; SB 226 details match FPF and Davis Polk. Penalties up to $2,500 per violation. | https://le.utah.gov/Session/2025/bills/enrolled/SB0332.pdf |
| 15 | Moffatt v. Air Canada: CA$650.88 damages + CA$36.14 interest + CA$125 fees; chatbot not a "separate legal entity" | confirmed | 2024 BCCRT 149, 14 Feb 2024; amounts match the tribunal decision and commentary. It is a small-claims tribunal ruling in Canada, persuasive only in the US. | https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do |
| 16 | CoStar v. Zillow filed 30 Jul 2025 over "almost 47,000" photographs; SCOTUS declined CoStar's appeal in CREXi antitrust case Mar 2026 | unverified | Not tested: search budget exhausted before these could be checked. The cited CoStar press-room URL is a party source; confirm count and dates on the S.D.N.Y./C.D. Cal. dockets and the SCOTUS docket. | https://www.costargroup.com/press-room/legal/litigation-crexi |

### Not tested in this pass (search budget exhausted)

The following figures were NOT independently checked and should be treated as unverified by the report writer: federal AVM rule effective 1 Oct 2025; Texas data-broker fee $300/yr; Vermont Act 138 ($900 fee + $20,000 bond, eff. 1 Jan 2027); Embroker AI endorsement auto-included from 5 Aug 2025; ISO generative-AI exclusions for 2026 CGL forms; Mapbox 750 tile-pack cap; FPF count of 23 (vs 24) state privacy laws; Esri E300 version dated 10 Nov 2026; Mecklenburg "no secondary distribution" wording; MoneyGeek $74/month E&O; all SOC 2 cost/timeline ranges; the CA SB 435 and Utah HB 438 bills (already marked unverified above).

### Claims to treat with caution

- Vendor marketing presented alongside facts: Zoneomics "over 95% accuracy"; ATTOM "clear usage rights that support ... redistribution and monetization" (the notes already flag this, keep the flag); Level Access ">5,000 suits incl. state courts"; Vouch, Embroker, Corgi and RELM insurance benchmarks (all sellers of the product described); SOC 2 cost and timeline figures from compliance-automation vendors (Promise.legal, ComplyJet, Trycomp, Bastion, Iomergent); vendorbenchmark.com "67% cap at 12 months" (opaque sample); MoneyGeek premium figure.
- Common Paper statistics are a single-vendor dataset weighted to startups; do not present as "the market".
- Dollar figures for data-broker regimes (CA $200/day, CA $6,000, TX $300, VT $900 + $20,000 bond) rest on secondary sources (DataGrail, Troutman, CLA article); confirm against statute/agency fee schedules before putting them in a budget.
- CCPA risk-assessment attestation tiers (2029, 2030 by revenue) are from a PwC summary and were not confirmed; the ADMT 1 Jan 2027 date and 1 Apr 2028 first-submission date are solid.
- Several dates come from law-firm alerts rather than the enacted text (Colorado SB 26-189 details, Utah SB 226 details); the notes cite leg.colorado.gov and le.utah.gov too, so prefer those in the report.
- Regrid cart-page wording ("derivative works are OK", attribution "appreciated") is looser than the licence; cite the licence, not the cart.
- NCBELS guidance is Board guidance, not statute or rule; the operative law remains Chapter 89C.
- Court-related items older than 2024 (Moffatt, hiQ, Nearmap/OSM 2011) are correctly labelled older; Moffatt is Canadian small-claims and only an analogue in the US.
- All factual bullets in the Findings carry at least one URL; the Summary and Inferences sections are syntheses without URLs by design and should not be quoted as sourced facts.
