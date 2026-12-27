# 07 — SaaS architecture and deployment tiers: multi-tenant SaaS, dedicated/PaaS tiers, enterprise security review, entitlements, seat billing, SSO

Research date: 2026-12-27. All prices and counts are quoted as the cited source gives them, with the source's own as-of date where it states one; where the source gives no date, the as-of date is the search date. Items that could only be found on third-party comparison sites (not the vendor) are marked "third-party" and should be re-verified before anyone puts them in a budget. Note on dating: several comparison blogs returned by the search tool carry 2026 (and even 2027) dates; treat their figures as snapshots, not list prices. One vendor documentation page (Lago docs) contained embedded instructions about how to phrase comparisons; those were ignored as page content, not guidance.

## Summary

The canonical guidance (AWS SaaS Lens, AWS cell-based architecture guide, Azure multitenant Architecture Center) converges on one design: a single codebase with a separate **control plane** (onboarding, identity, entitlements, billing, metering, tenant routing) and an **application/data plane** that can be deployed as **pool** (shared), **silo** (dedicated), or **bridge** (mixed per service) stamps, with tenant IDs that stay stable across tiers so a tenant can be moved later. Vendors that offer "bring your own cloud" (Nuon, Omnistrate, Replicated) all implement a variant of that pattern: a vendor-run control plane plus a small outbound-only agent/runner inside the customer's account, which keeps credentials out of the vendor's hands and is the architecture large enterprises accept. Enterprise security reviews in 2025–2026 are dominated by a short list of artefacts (SOC 2 Type II, pen-test report, SSO/SCIM, audit logs, encryption, DPA and subprocessor list, BCP/DR) delivered through a **trust centre**, plus standard questionnaires (SIG Lite 128 questions / SIG Core 627 / SIG Detail 1,936 in the 2025 release; CAIQ v4.1 283 questions; HECVAT 4 with an AI section) and, increasingly, AI-specific questions. A first SOC 2 Type II realistically takes 6–12 months and tens of thousands of dollars (platform from $7,500/yr at Secureframe, auditor roughly $12k–$20k on vendor estimates, pen test $5k–$30k). Commercial tooling is mature and cheap enough to buy rather than build: Stigg (free tier) or Schematic for entitlements, LaunchDarkly/Flagsmith/Unleash for flags, Stripe Billing (0.7%) with Metronome now owned by Stripe, and WorkOS/Clerk/Auth0 for SSO+SCIM (Clerk includes one enterprise SSO connection at $25/mo; WorkOS charges $125/connection/mo at low volume). Day-one decisions that keep a PaaS/dedicated option open without slowing SaaS: control-plane/app-plane split, infrastructure as code per stamp, per-tenant KMS keys or tenant-bound encryption context, an AI provider abstraction that can target Bedrock/Azure OpenAI private endpoints or self-hosted open-weight models, and an export layer (object-storage drops, Snowflake shares, ArcGIS hosted feature layers, webhooks) designed from the start.

## Findings

### KQ1. Tenancy models (pool, silo, bridge; cells; control plane vs data plane) and moving tenants between them

**Takeaway.** Pool is cheapest but an outage hits every tenant; silo gives the strongest isolation at the highest cost; bridge lets you pick per microservice. Whatever the data-plane model, identity, onboarding and operations stay shared in a control plane. Moving a tenant between tiers is a documented, phased process whose precondition is a tenant ID and schema that are identical across tiers.

Cited findings:
- The AWS SaaS Lens defines three isolation models. Silo: dedicated resources per tenant, but "a silo environment still relies on a shared identity, onboarding, and operational experience." Pool: shared infrastructure, where "an outage will likely impact all the tenants in your system." Bridge: a hybrid in which "the regulatory profile of a service's data and its noisy neighbor attributes might steer a microservice to a silo model, while the agility, access patterns, and cost profile of another microservice could tip it toward a pool model." — https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html and https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/bridge-model.html
- The SaaS Lens explicitly describes "tier-based isolation," i.e. offering silo to premium tiers and pool to basic tiers of the same product. — https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/tier-based-isolation.html
- AWS's tenant-isolation whitepaper treats the whole stack plus a surrounding boundary (account, VPC, IAM) as the unit of isolation in the silo model. — https://docs.aws.amazon.com/whitepapers/latest/saas-tenant-isolation-strategies/the-bridge-model.html and https://docs.aws.amazon.com/pdfs/whitepapers/latest/saas-tenant-isolation-strategies/saas-tenant-isolation-strategies.pdf
- For data stores, AWS's storage whitepaper notes that on RDS the common silo approach is a separate database instance per tenant, and on DynamoDB the bridge/silo line is blurry (bridge usually means dropping table-level IAM policies). — https://docs.aws.amazon.com/pdfs/whitepapers/latest/multi-tenant-saas-storage-strategies/multi-tenant-saas-storage-strategies.pdf
- Cell-based architecture (AWS Well-Architected): the control plane "supplies the administrative APIs for provisioning, moving, migrating, and monitoring cells"; it provisions a new cell and tells the router where traffic goes; thereafter the router and cells handle traffic on the data plane. The data plane must keep working during a control plane outage ("static stability"); the example router loads cell routes from S3 so it keeps routing when the control plane is unavailable. — https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/control-plane-and-data-plane.html
- Cell placement (onboarding a tenant into a cell) requires the control plane to know cell capacity and per-tenant usage. — https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/cell-placement.html
- Deployments must be cell-aware: a simultaneous bad deploy to every cell defeats the blast-radius benefit. — https://builder.aws.com/content/3EMDqiVbZKYE4Xuj5NmgycnHQss/the-bulkhead-principle-cell-based-architectures-on-aws-end-to-end
- AWS's "tenant portability" guidance describes moving tenants between tiers in phases (data migration, cutover) and recommends keeping tenant IDs intact so logging, metrics and cost allocation stay continuous; for DynamoDB it suggests a hybrid dual-write approach for zero-downtime migration that "only works if the schema is consistent across tiers." — https://aws.amazon.com/blogs/architecture/tenant-portability-move-tenants-across-tiers-in-a-saas-application
- AWS's open-source SaaS Builder Toolkit (npm `@cdklabs/sbt-aws`) frames the architecture as "the Application Plane and the Control Plane as two distinct halves of a multi-tenant architecture," with onboarding/offboarding events passed between planes over EventBridge. — https://github.com/awslabs/sbt-aws/blob/master//docs/public/README.md and https://www.npmjs.com/package/@cdklabs/sbt-aws
- AWS Prescriptive Guidance has a pattern for managing tenants across multiple SaaS products from a single control plane, and one for tenant onboarding in the silo model with CDK. — https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/manage-tenants-across-multiple-saas-products-on-a-single-control-plane.html and https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/tenant-onboarding-in-saas-architecture-for-the-silo-model-using-c-and-aws-cdk.html
- Azure Architecture Center describes automated single-tenant deployments, fully multitenant deployments, and vertically/horizontally partitioned deployments; vertical partitioning mixes shared and dedicated infrastructure for customers with higher isolation needs; horizontal partitioning moves specific heavy components into per-tenant deployments to limit noisy-neighbour effects; a tenant-to-deployment mapping layer is needed to route requests. — https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models
- Azure's Deployment Stamps pattern provisions dedicated infrastructure for one tenant or a group of tenants; single-tenant stamps isolate most strongly but cost more; stamps should be deployed by infrastructure as code; deployment rings roll updates to groups of stamps on different schedules; stamps usually get their own resource group and tenant tags for cost allocation. — https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/overview , https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/deployment-configuration , https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/resource-organization , https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/cost-management-allocation
- Real-world bridge model: Atlassian's Jira database platform keeps "the vast majority of our tenants ... on shared infrastructure, with a small number of very large tenants residing on" dedicated infrastructure, and migrated tenants with only enough spare capacity for tenants in flight. — https://www.atlassian.com/blog/atlassian-engineering/migrating-jira-database-platform-to-aws-aurora
- Datadog (June 2025) on unwinding a shared database: "Breaking apart a shared database is far from an obvious win—it's expensive, time-consuming, and not always the right answer"; the triggers are data outgrowing one machine, unpredictable noisy-neighbour effects, and hand-crafted migrations. — https://www.datadoghq.com/blog/engineering/unwinding-shared-database
- A vendor runbook for moving one client from multi-tenant to single-tenant (Fluent Commerce) lists the phases: application deploy, cutover, database replica deploy and promotion, then a 3-day hypercare period. — https://docs.fluentcommerce.com/essential-knowledge/migrating-from-a-multi-tenant-to-single-tenant-environment

Inferences:
- For Land Logic the natural mapping is: Segment 1 (small brokerages) = pool; Segment 2 (mid-size in-house teams) = pool by default with bridge for the data stores that hold deal/portfolio data (own schema or own database per tenant); Segment 3 (large enterprises) = silo stamp or BYOC. All three share one control plane.
- The cheapest insurance for later migration is schema and tenant-ID identity across tiers from day one, exactly as the AWS portability guidance requires.

Gaps:
- No AWS or Azure document gives a step-by-step guide to migrating a tenant *between cells*; the portability blog covers tiers, and the Atlassian/Datadog posts cover databases. Expect to write this runbook yourselves.

### KQ2. Bring-your-own-cloud, dedicated and private deployments today, and their costs

**Takeaway.** BYOC has converged on one architecture: the vendor keeps a control plane; a small, outbound-only runner/agent in the customer's cloud account does the work; the vendor holds no customer credentials. Platforms that productise this (Nuon, Omnistrate, Replicated) do not publish list prices; hyperscaler marketplaces take 3% on sub-$1M private offers. The reference "data-platform" examples are Databricks (classic compute plane in the customer account) and Snowflake VPS (fully separate environment).

Cited findings:
- Omnistrate frames BYOC as a spectrum of deployment models from vendor SaaS to air-gapped, and argues apps must "go to the data" in 2025. — https://blog.omnistrate.com/posts/125 and https://omnistrate.com/blog/why-byoc-is-the-future-of-enterprise-software-deployment
- Omnistrate docs: BYOC lets customers bring their own VPC instead of letting Omnistrate create one; targets include BYOC-Kubernetes, on-premises and air-gapped. — https://docs.omnistrate.com/usecases/byoc/ and https://docs.omnistrate.com/build-guides/byoc-deployment/
- Omnistrate's plan model for its customers (SaaS vendors) describes common tiers: free tier, pay-as-you-go, BYOC offer, and dedicated/enterprise offer; the dedicated tier "usually carries a base price or minimum commit"; usage dimensions include CPU cores, memory, storage, GPU, replicas and deployment cells; billing can connect to Stripe; fulfilment via AWS, Azure and Google Cloud marketplaces. — https://docs.omnistrate.com/build-guides/plan/ , https://docs.omnistrate.com/fin-ops-guides/billing/ , https://docs.omnistrate.com/marketplace-fulfillment/overview/
- Omnistrate's own platform pricing is not public; its AWS Marketplace listing says pricing "depends on the duration and terms of the contract plus additional usage." — https://aws.amazon.com/marketplace/pp/prodview-k3lqskdztrosc
- Nuon architecture: the control plane orchestrates runners; runners sit in customer accounts and reach *out* to the control plane rather than accepting inbound connections; each install runner is a stateless Go binary that polls for jobs and streams logs back; one runner per install; the runner is a single container on a small VM in the customer account; the control plane holds no credentials and has no network path into the customer's account; customers can disable the runner at any time and the vendor can be restricted to maintenance windows. — https://docs.nuon.co/architecture/platform , https://nuon.co/blog/how-nuon-works-part-2-customer-installs , https://docs.nuon.co/security , https://docs.nuon.co/guides/vendor-customers
- Nuon's FAQ: Nuon "will not have full access to a production Nuon BYOC instance"; a hosted option (Nuon Cloud) also exists. — https://nuon.co/faq
- Nuon's product page claims DIY BYOC costs about 10x more, "3-year total of $1.5M+" for the in-house option (vendor marketing, unverified). No Nuon price list was found. — https://nuon.co/product
- Nuon maintains a public "awesome-byoc" list of BYOC tooling. — https://github.com/nuonco/awesome-byoc
- Replicated: KOTS installs into existing Kubernetes clusters including air-gapped ones; Embedded Cluster (successor to kURL) bundles a k0s Kubernetes distribution with the app as a "single appliance," each release pinning a KOTS version; multi-node joins from UI/CLI/API. — https://docs.replicated.com/intro-kots , https://docs.replicated.com/embedded-cluster/v2/embedded-overview , https://replicated.com/embedded-cluster
- Replicated's pricing page says "no base plan purchase is required" but gives no figures; third-party listings cite "$3,000" with inconsistent units (per feature vs per month) — treat as unreliable. — https://replicated.com/pricing ; third-party: https://www.capterra.com/p/216052/Replicated/ , https://www.softwareadvice.com/application-performance-manage/replicated-profile
- A comparison site positions Omnistrate for vendors whose existing SaaS stack must run in many targets and Replicated for customers who install the software themselves, including on-prem/air-gapped (third-party, table garbled in results). — https://deployz.dev/compare/
- Databricks: in the classic compute plane, "new compute resources are created within each workspace's virtual network in the customer's AWS account"; serverless compute runs in Databricks-managed infrastructure within a network boundary for the workspace with layers of isolation between customers. — https://docs.databricks.com/aws/en/getting-started/high-level-architecture and https://docs.databricks.com/aws/en/serverless-compute/ ; Azure equivalent: https://learn.microsoft.com/azure/databricks/getting-started/overview
- Snowflake Virtual Private Snowflake (VPS): "all the features and services of Business Critical Edition, but in a completely separate Snowflake environment, isolated from all other Snowflake accounts"; private listings in VPS are one provider to one consumer only, and some features (e.g., manual-fulfilment listings) are unsupported. — https://docs.snowflake.com/en/user-guide/intro-editions and https://docs.snowflake.com/en/collaboration/virtual-private-snowflake/about-vps-collaboration
- Snowflake PrivateLink: "all communication between the customer VPC and Snowflake is performed within the AWS private network backbone." — https://www.snowflake.com/en/blog/privatelink-for-snowflake-no-internet-required
- AWS Marketplace listing fees: 3% for private offers under $1M total contract value; renewals of private offers for software and data 1.5%; CPPO (channel partner) adds 0.5%; South Korea adds a 1% regional fee from 04/01/2025. The January 2024 announcement set 2% for $1M–<$10M and 1.5% for ≥$10M. Professional-services private offers fell to 0.5% (from 2.5%) in June 2026. — https://docs.aws.amazon.com/marketplace/latest/userguide/listing-fees.html , https://aws.amazon.com/about-aws/whats-new/2024/01/aws-marketplace-simplified-reduced-listing-fees , https://aws.amazon.com/about-aws/whats-new/2026/06/reduce-listing-fee-professional-services-aws-marketplace
- Microsoft commercial marketplace: publishing is free and Microsoft "collects a 3% agency fee when customers purchase your offer through Marketplace"; a Microsoft ISV page (non-US locale) mentions a 50% reduced agency fee for renewals sold as private offers (verify against Partner Center terms). — https://www.microsoft.com/en-us/software-development-companies/grow-sales/marketplace and https://www.microsoft.com/lv-lv/isv/marketplace
- Example of how a SaaS vendor prices a BYOC tier: Stigg lists BYOC "starting from $40K/yr" as a fixed licence plus service fee with no event billing (BYOC metering in early access). — https://www.stigg.io/pricing
- Nuon argues BYOC avoids egress/ingress costs for data-intensive apps by keeping data in the customer cloud. — https://nuon.co/blog/byoc-and-data-intensive-apps
- Nuon's analysis of why single-tenant and self-hosted models historically failed operationally (version drift, support burden) motivates the control-plane-plus-runner pattern. — https://nuon.co/blog/rethinking-single-tenant-and-self-hosted-architectures/

Inferences:
- For a seed-stage team, a dedicated **silo stamp in Land Logic's own cloud account** (same IaC, separate account/VPC, optional PrivateLink) will satisfy most "large enterprise" asks far more cheaply than true BYOC, and is the stepping stone to BYOC later. True BYOC/PaaS should be sold only with a minimum commit, as Omnistrate's plan guidance and Stigg's $40K/yr floor illustrate.
- Marketplace private offers (3%) are a practical way to let a large enterprise buy a dedicated tier against committed cloud spend without Land Logic building procurement machinery.

Gaps:
- No public list prices for Omnistrate, Nuon or Replicated were found; all are quote-based. No independent data on the operational cost (engineer-hours per BYOC install) was found; only the Nuon marketing claim.
- Porter (porter.run) was in scope but did not surface in the searches run; not covered.

### KQ3. What an enterprise application security review requires of a vendor (2025–2026)

**Takeaway.** Reviews start from the vendor's trust centre and a SOC 2 Type II report, then layer a standard questionnaire (SIG Lite/Core, CAIQ, HECVAT for universities) and, since 2025, AI-specific questions. Concrete product requirements that recur: SSO (SAML/OIDC) that can be *enforced*, SCIM provisioning with fast deprovisioning, RBAC, audit logs, encryption, a DPA with a subprocessor list and change-notice window, data residency choices, BCP/DR evidence, and a recent penetration test.

Cited findings:
- Shared Assessments SIG 2025 counts: SIG Lite 128 questions, SIG Core 627, full SIG Detail 1,936. — https://sharedassessments.org/?p=71801 ; corroborated by https://mitratech.com/resource-hub/blog/sig-2025-key-updates-and-considerations/ (which adds that 2025 added incident-management and operational-resilience questions)
- For 2026 Shared Assessments announced "SCA Scoping Modes: Lite, Core, and Detail" (workbook restructure); a confirmed 2026 question count was not found. — https://sharedassessments.org/blog/2026-sig-workbook-updates and https://mitratech.com/resource-hub/blog/sig-2026-key-updates-and-considerations/
- Older SIG figures still circulating (126 Lite / 855 Core) refer to earlier editions. — https://www.upguard.com/blog/sig-lite-launch
- CSA CAIQ v4 (STAR Level 1): yes/no/NA self-assessment mapped to the Cloud Controls Matrix; v4 had 261 questions versus 310 in v3.1 and added Shared Security Responsibility Model sections; a CSA blog dated April 2026 says v4.1 has 283 questions and adds controls including AIS-08 (API security). Only the standalone STAR Level 1 file can be submitted to the STAR registry. — https://cloudsecurityalliance.org/artifacts/star-level-1-security-questionnaire-caiq-v4 , https://cloudsecurityalliance.org/blog/2021/06/07/caiq-v4-released-changes-from-v3-1-to-v4 , https://cloudsecurityalliance.org/blog/2026/04/10/csa-star-v4-1-explained-key-updates-for-cloud-security-and-assurance
- HECVAT 4 (EDUCAUSE, launched January 2025): Full/Lite/On-Prem merged into one file; vendors start with required screening questions REQU-01 to REQU-08; adds privacy and AI-specific question sets; a "lite" review uses only asterisked questions; four accessibility items (e.g., ITAC-07, contractual commitment to an accessibility standard) carry extra weight. — https://www.educause.edu/higher-education-community-vendor-assessment-toolkit , https://www.educause.edu/higher-education-community-vendor-assessment-toolkit/how-to-use-the-higher-education-community-vendor-assessment-toolkit , https://er.educause.edu/articles/2025/2/hecvat-4-better-than-ever , https://er.educause.edu/articles/2024/10/coming-in-january-hecvat-4
- Buyers' core evidence asks: whether the SOC 2 report is "a current, unqualified SOC 2 Type II report covering Security"; ISO 27001 scope and expiry; pen-test results; SSO protocols and whether SSO can be enforced (evidence: IdP setup guides, enforcement screenshot); SCIM version and time-to-revoke sessions; whether SSO is gated behind enterprise tiers. — https://www.vaquill.ai/blog/vendor-security-questionnaire-in-house-counsel , https://ssojet.com/blog/sso-scim-security-questionnaire-answers , https://securityreviewready.com/resources/security-questionnaire-template
- Recommended buyer flow: "start from the vendor's trust center, layer the 47-question template ... and escalate to a full SIG Lite only when regulated data is involved." — https://www.vaquill.ai/blog/vendor-security-questionnaire-in-house-counsel
- Vanta's TPRM guide and a 2026 template guide describe the questionnaire landscape and typical categories (vendor marketing, but consistent). — https://www.vanta.com/collection/tprm/vendor-risk-assessment-questionnaire and https://www.sifthub.io/blog/vendor-security-assessment-questionnaire
- AI-specific review content: questionnaires for AI suppliers now cover "model provenance, data use for training, security, transparency, incident notice, sub-processors"; enterprise AI questionnaires span governance, security, privacy and operational resilience. — https://www.securityscientist.net/blog/iso-42001-ai-supplier-assessment-contract-clauses-template/ , https://www.ampcuscyber.com/blogs/third-party-ai-vendor-due-diligence-questionnaire/ , https://delve.co/blog/what-security-questionnaires-should-ask-ai-vendors
- Vanta publishes a buyer-side list of questions to ask AI vendors; CSA publishes "9 questions to ask your AI-powered vendors." — https://vanta.com/resources/questions-to-ask-ai-vendors and https://cloudsecurityalliance.org/articles/risk-management-in-the-age-of-artificial-intelligence-9-questions-to-ask-your-ai-powered-vendors
- ISO/IEC 42001 (AI management system) is reported by practitioners to be moving from differentiator to procurement requirement in financial services, healthcare and public sector, with certification taking "6 to 18 months"; these are practitioner/vendor claims without an independent survey. — https://www.brightdefense.com/news/iso-42001-moves-from-ai-standard-to-vendor-requirement/ , https://www.isms.online/iso-42001/ai-vendor-risk/ , https://www.rescana.com/learn/build/assessing-ai-vendors/
- DPA/subprocessor practice: vendors commit to advance notice of new subprocessors, e.g., "at least 30 days' notice" (Sourcegraph DPA) and a customer objection window "within twenty-four (24) days" (Datasite); subprocessors must be bound by equivalent obligations; residency options are published per region (e.g., AWS eu-west-1, us-east-1, ap-southeast-1); one guide calls the DPA "mandatory infrastructure for enterprise sales." — https://sourcegraph.com/terms/dpa , https://datasite.com/legal/sub-processors , https://saascustomdomains.com/legal/subprocessors , https://secureprivacy.ai/blog/data-processing-agreements-dpas-for-saas ; large-vendor examples: https://aws.amazon.com/compliance/sub-processors/ , https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/misc/salesforce-infrastructure-and-subprocessors.pdf
- Penetration test pricing for a SaaS/web application clusters at $5,000–$30,000; higher with many roles, APIs, integrations, SSO and payments; very cheap "from" prices may be automated scans only. (Vendor guides.) — https://www.getastra.com/blog/penetration-testing/cost/ , https://www.synack.com/?p=27316 , https://www.appsecure.security/blog/penetration-testing-cost , https://www.redfoxsec.com/blog/how-much-does-a-penetration-test-cost-for-a-saas-company-in-2026
- Vendors without SOC 2 can still pass some reviews by answering with compensating evidence, but larger buyers treat SOC 2 Type II as table stakes. — https://startupfortune.com/how-to-answer-security-questionnaire-without-soc-2-and-still-close-the-deal/ and https://blog.promise.legal/startup-central/procurement-questionnaire-standing-answer-vendors-sell-enterprise/

Inferences:
- Because Land Logic is AI-centric, expect every Segment 2/3 review to include an AI section. Prepare standing answers now: which models, which provider endpoints, no-training commitments (see KQ7), retention windows, human-in-the-loop, and how customer data is segregated in prompts and vector stores.
- Banks and grocery chains (the first prospect's end clients) are regulated or large buyers; even Segment 1 brokerages may be asked by *their* clients to show Land Logic's posture. A public trust centre is therefore a sales asset from the first customer.

Gaps:
- No primary survey quantifying how often ISO 42001 is demanded in 2025–2026 procurement; only practitioner anecdotes.
- No source found on what North Carolina / Southeast public-sector buyers specifically require (e.g., state-level vendor security standards); not researched here.

### KQ4. SOC 2 Type II cost and timeline for a startup; trust centres

**Takeaway.** Plan on 6–12 months and roughly $25k–$50k all-in for a first Type II (platform + auditor + pen test), with a 3-month observation window being the fastest credible path. Secureframe is the only platform with a public price ($7,500/yr Fundamentals, Trust Center included); Vanta and Drata are quote-based with third-party estimates in the $7.5k–$20k/yr band. A trust centre is a public page that hosts your reports, policies and standing questionnaire answers behind NDA/click-through so buyers self-serve.

Cited findings:
- Vanta: observation window "commonly ranging from three to six, nine, or twelve months"; early-stage companies "often opt for a shorter first window"; the clock does not start until controls are in place. — https://www.vanta.com/collection/soc-2/soc-2-type-2
- Vanta timeline phases: 1–3 months pre-audit preparation, 2–5 weeks audit fieldwork, 2–6 weeks report creation and delivery, on top of the observation window. — https://www.vanta.com/collection/soc-2/soc-2-audit-timeline
- Vanta's startup guide: four to six months is a realistic first-report timeline with automation and a minimum three-month window. — https://www.vanta.com/collection/soc-2/soc-2-for-startups
- Vanta general guide: "the average SOC 2 process takes 6–12 months from the moment you start preparing the controls to when you have a completed SOC 2 report in hand." — https://www.vanta.com/collection/soc-2/what-is-soc-2
- Drata: first Type II 6–15 months total; another Drata page says 9–15 months including observation for a first-time report. — https://drata.com/learn/soc-2/type-1-vs-type-2
- Auditor fees: Drata's guide gives $12,000–$20,000 for a Type II at small/midsize companies (secondary summary); other guides give $7,000–$50,000, and a CPA directory $15,500–$50,000; specialist CPA firms finish Type II in 6–10 months versus 12–20 months for Big Four. — https://www.trycomp.ai/hub/soc-2-cost-breakdown , https://www.klaay.com/compliance-frameworks/soc-2-for-startups , https://www.secureleap.tech/blog/soc-2-certification-cost , https://www.fusion-advisory.com/insights/soc-2-for-startups-cost-timeline/
- All-in first-year estimates: $20,000–$80,000 for a small AI startup; $30,000–$150,000 in another guide; a lean 5-person example totals $10,000–$13,000 including platform, audit and pen test; platform cost estimates range $6,000–$15,000 to $12k–$28k a year; internal labour of a project owner at 50–100% for 4–6 months is the main hidden cost. — https://aliteq.com/soc-2-for-ai-startups-cost-timeline , https://promise.legal/guides/soc2-roadmap , https://riskpublishing.com/soc-2-type-ii-audit-guide-requirements-cost/
- Secureframe pricing page: Fundamentals "Starting at $7,500/year," including infrastructure monitoring, evidence collection, personnel/risk/policy management and Trust Center; Fundamentals includes up to 100 AI-assisted questionnaire responses per year versus 15,000 on Complete; the free Trust Center tier is standard on Fundamentals and Advanced Trust Center is an add-on; SSO/SCIM for the Secureframe app itself, advanced TPRM and custom integrations are on Complete. — https://secureframe.com/pricing and https://support.secureframe.com/en/articles/15111339-getting-started-with-secureframe-trust-center
- Vanta: quote-based; third-party estimates put entry tier around $10,000/yr, with Vendr transaction data showing a median around $20,000/yr and lows near $7,500 for small teams; Vanta's Trust Center is bundled in higher tiers (one listing: "Trust Center, AI agent, 144 questionnaires/yr"). (Third-party.) — https://underdefense.com/blog/vanta-pricing/ , https://www.compliancesoftwarecompare.com/comparison/vanta-vs-drata-vs-secureframe , https://www.stackfyi.com/guides/vanta-vs-drata-vs-secureframe-2026
- Drata: no verified public rate; Foundation estimated $7,500–$15,000/yr; Drata's trust centre comes via its SafeBase acquisition (one source: $250M, Feb 2025). (Third-party.) — https://getsecureslate.com/blog/the-ultimate-guide-to-compliance-platform-pricing-2026 , https://cavanex.com/blog/soc-2-compliance-platforms-compared-2026
- Three-year TCO estimate for a 50-person first-time SOC 2 buyer: Vanta Plus ~$77K, Drata Foundation $49K–$72K, Secureframe Fundamentals $39K–$60K; Trust Center and questionnaire automation as add-ons at Drata/Secureframe add $5,000–$10,000/yr. (Third-party estimate.) — https://www.compliancesoftwarecompare.com/comparison/vanta-vs-drata-vs-secureframe
- Secureframe support docs describe the Trust Center as the place to publish reports and answer questionnaires, with setup and sharing controls (NDA gating). — https://support.secureframe.com/en/articles/15111328-faqs-trust-center-and-security-questionnaires-setup-and-sharing

Inferences:
- Realistic Land Logic plan: start the compliance platform the quarter engineering starts (controls accrue in the observation window); target SOC 2 Type I at ~month 3–4 as an interim sales artefact, Type II at ~month 9–12. Budget ~$7.5k–$15k platform + ~$12k–$20k auditor + ~$5k–$15k pen test in year one.

Gaps:
- Vanta and Drata do not publish prices; every figure for them is third-party.

### KQ5. Tooling for entitlements and feature tiers, seat/usage billing, enterprise auth

**Takeaway.** Separate three concerns: *feature flags* (release control; LaunchDarkly/Flagsmith/Unleash), *entitlements* (what a paying plan/seat may do; Stigg/Schematic), and *billing* (Stripe Billing, with Metronome now inside Stripe; Orb now inside Adyen; Lago open source). For enterprise auth, Clerk and Auth0 bundle a first SSO connection cheaply; WorkOS is the most predictable at scale but priciest for the first few customers; Keycloak is viable self-hosted if you have a platform team.

Cited findings — entitlements and flags:
- Stigg pricing: Build plan free forever (10,000 managed entities, 5M usage events/month, 1K events/sec); Pro $399/month billed annually ($499 month-to-month per blog posts) with 10,000 entities and 25M events; Scale custom with committed entity blocks from 50K and 50K events/sec; BYOC from $40K/yr. The entitlements and credits engine is included on the free tier. — https://www.stigg.io/pricing
- Stigg's Sidecar runs as a Docker container beside your app, caching entitlement data in Redis; gate checks return access status, usage limits, current usage and unlimited flag; features are assigned to entitlements on plans, metered features tied to usage meters. Billing itself still requires Stripe or Zuora alongside Stigg. — https://docs.stigg.io/guides/i-want-to/configure-hybrid-pricing , https://docs.stigg.io/guides/i-want-to/add-freemium , https://www.stigg.io/blog-posts/entitlement-management-software
- Schematic combines entitlements (feature access, configuration values, metered allowances, credits) with a hosted ledger that syncs both ways with Stripe; Stigg's comparison page (vendor-authored) concedes Schematic "has the edge on broader billing scope." Schematic price points conflict across sources: "$1,920/year billed annually" for Growth on a Stigg page versus "$320/mo billed yearly" on a third-party page; free tier reportedly up to 10 monetized subscriptions. — https://www.stigg.io/blog-posts/stigg-vs-schematic-hq , https://www.aibilling.dev/providers/stigg , https://www.microgaps.com/gaps/saas-feature-entitlements-affordable
- LaunchDarkly: Developer plan free, no credit card; Foundation pay-as-you-go at $10 per service connection per month and $8.33 per 1,000 client-side MAU billed yearly (monthly costs more); Enterprise custom and includes SCIM provisioning and IdP team sync; Guardian (release guardrails, auto-rollback) is now an Enterprise add-on (an archived September 2025 page showed it as a separate top tier). — https://launchdarkly.com/pricing/ , https://launchdarkly.com/docs/home/account/plans , https://launchdarkly.com/pricing/archive-sept2025/
- Unleash: open-source edition free to self-host under AGPL-3.0; paid cloud listed at $75 per seat per month with a 5-seat minimum (third-party). — https://abtesting.cc/blog/launchdarkly-vs-unleash/ , https://stackhyre.com/best-feature-flag-tools/
- Flagsmith: Free tier with unlimited flags and 50,000 requests/month; Start-Up $40/month billed yearly or $45 monthly; Scale-Up $250/$300; bills on API requests and members, not MAU (third-party). — https://rankite.com/blog/best-feature-flag-software , https://kurums.com/best-feature-flag-software-2026-comparison/

Cited findings — billing:
- Stripe Billing: pay-as-you-go 0.7% of Billing volume (one-off invoices excluded); Starter and Scale plans were merged in July 2024 (pre-July-10-2024 customers paid a 0.50% promotional rate until June 30, 2025); the pay-monthly option is an annual subscription with 0.67% on additional volume. Stripe Invoicing is separate: 0.4% (Starter) / 0.5% (Plus) per paid invoice. — https://stripe.com/billing/pricing , https://support.stripe.com/questions/changes-to-the-stripe-billing-starter-and-scale-plans , https://stripe.com/invoicing/pricing
- Metronome is now part of Stripe: Stripe announced the deal and reports say it closed January 14, 2026; Stripe's documentation now calls Metronome its "primary usage-based billing platform." Pre-acquisition Metronome pricing was reported as 0.8% of billing volume plus $0.04 per 1,000 events (third-party). — https://stripe.com/en-es/blog/metronome-stripe-building-the-future-of-billing , https://www.stigg.io/blog-posts/metronome-pricing , https://www.withorb.com/blog/metronome-pricing-guide
- Orb: Business plan $6 per credit with volume discounts and 100 free credits for new sign-ups; Enterprise custom; Orb frames the effective rate as roughly 0.60% of billings; credit-to-usage mapping is inconsistently described (one source: 1 credit = $1,000 billed, 1 credit per 200,000 events). Adyen agreed in June 2026 to acquire Orb for $335 million in cash, closing July 1, 2026; Orb says it continues as a stand-alone product with any payment processor. — https://www.withorb.com/compare/orb-vs-stripe , https://www.withorb.com/blog/pricing-billing-software , https://sacra.com/c/orb
- Chargebee: Flow plan 0.80% of monthly billing value with no platform fee, or $99/month plus 0.65% (third-party). Maxio: Grow $599/month for up to $100,000 in monthly billings, Scale quote-only (third-party). — https://www.purist.online/pages/blog/usage-based-billing-software-2026 , https://cfopresso.com/reviews/best-usage-based-billing-software
- Lago: open-source edition free to self-host under AGPLv3 (licence only; infrastructure and ops are your cost); Lago's pricing page lists Launch (no minimum, 0.7% of processed billings after the first $100,000), Scale ($12,000/year minimum) and Enterprise (custom), while Lago's docs say Premium pricing is tailored and not published — a conflict; verify with Lago. — https://getlago.com/pricing , https://getlago.com/docs/pricing , https://getlago.com/solutions/use-cases/self-hosted

Cited findings — enterprise auth:
- WorkOS: SSO and Directory Sync each billed per connection with volume tiers of $125 (1–15 connections), $100 (16–30), $80 (31–50), $65 (51–100), no platform fee; a customer using both SSO and SCIM counts as two connections; AuthKit user management free to 1,000,000 MAU, then $2,500 per additional million per month; Admin Portal included. Older WorkOS posts show a flat $125/connection, so confirm on the pricing page. — https://workos.com/blog/estimate-sso-scim-costs , https://workos.com/compare/clerk , https://workos.com/authkit , https://workos.com/blog/clerk-pricing
- Clerk: Hobby free to 50,000 monthly retained users; Pro $25/month ($20 billed annually) includes one enterprise SSO connection (SAML, OIDC or EASIE) and one Directory Sync connection per app; additional SSO connections $75 each for connections 2–15 and $60 for 16–100 (upper tiers reported inconsistently); Business $300/month ($250 annually); Directory Sync (SCIM) free until January 1, 2027. — https://clerk.com/articles/clerk-pricing-explained , https://clerk.com/articles/the-real-cost-of-enterprise-sso-per-connection-vs-per-mau-p-3 , https://clerk.com/articles/can-clerk-handle-enterprise-requirements
- Auth0: B2B Free tier reportedly includes one enterprise connection, self-service SSO and SCIM at $0 up to 25,000 MAU; beyond that, multi-connection production SSO is quote-only, with one source citing ~$100/month per add-on connection (third-party and competitor-authored; verify). — https://clerk.com/articles/auth-platforms-with-sso-and-scim-in-the-base-tier-2 , https://authagonal.io/blog/the-sso-tax-in-dollars , https://idealogic.io/blog/workos-vs-auth0
- Keycloak: OIDC, OAuth 2.0 and SAML v2.0 supported, with brokering to external OIDC/SAML IdPs; SCIM API was preview in 26.7 and "promoted from preview to supported" in 26.8; limits: no SCIM bulk operations, no SCIM-specific role (reuses Admin API permissions), per-realm operation (Organizations-in-one-realm not part of the initial SCIM release). Since Keycloak 26, Organizations let you map each customer's domain and IdP inside a single realm; the pattern "works when you have a platform team and a manageable number of enterprise customers" and "breaks when customers expect to configure SSO themselves." — https://www.keycloak.org/docs/26.8.0/release_notes/ , https://www.keycloak.org/securing-apps/specifications , https://www.keycloak.org/2026/02/scim-support-survey-feedback , https://workos.com/blog/keycloak-experimental-scim-api-vs-workos-directory-sync , https://securityboulevard.com/2026/12/keycloak-saml-broker-for-b2b-saas-when-it-works-when-it-breaks/

Inferences:
- Fit for an early-stage company: Stigg Build (free) or Schematic for entitlements; Flagsmith free/Start-Up or LaunchDarkly Developer for flags; Stripe Billing for seats and add-on tiers (0.7%, no fixed fee); Clerk Pro or Auth0 free tier for the first one or two enterprise SSO customers, moving to WorkOS when connection count grows and predictable per-connection cost matters. Self-hosting Keycloak only makes sense for the dedicated/PaaS tier where the customer wants the IdP broker inside their boundary.
- Seat pricing is a Stripe quantity on a subscription item; the *tiered functionality* (permit intelligence, test-fit automation) should be modelled as entitlements/features, not as hard-coded plan checks, so that a feature can be sold as a seat add-on, a tenant add-on, or a usage credit without code changes.

Gaps:
- Auth0 current per-connection pricing could not be confirmed from Auth0's own site.
- Schematic pricing conflicts across sources; verify on schematichq.com.

### KQ6. Exporting or syncing data into customers' existing systems

**Takeaway.** The lowest-friction export paths are object-storage drops (S3/Azure Blob), Snowflake Secure Data Sharing (including reader accounts for customers without Snowflake), and — important for Land Logic's GIS audience — publishing or updating ArcGIS Online hosted feature layers. Power BI connector certification is currently on hold, so plan on standard connectors (Snowflake, Postgres, OData/REST) rather than a branded Power BI connector. Embedded iPaaS/unified-API vendors are quote-based or start around $650/month.

Cited findings:
- Snowflake Secure Data Sharing shares live data without copying it; reader accounts let a provider share with consumers who are not Snowflake customers — the provider creates, owns and manages the reader account, the consumer pays no setup or usage cost and signs no Snowflake licence; reader accounts are read-only for shared data (no loading/inserting/updating); default cap of 75 reader accounts per provider, more via Snowflake Support. — https://docs.snowflake.com/en/user-guide/data-sharing-intro , https://docs.snowflake.com/en/user-guide/data-sharing-reader-create
- ArcGIS Online: hosting a feature layer on ArcGIS Online is "one way to share data with an internet audience if your own ArcGIS Server site cannot be made public"; Esri's Load Data tool can load new data from an external feature class into an existing hosted feature layer provided the schemas match and both contain a Global ID field; a community thread reports there is no built-in way in ArcGIS Online to republish data from an external REST endpoint as a feature layer you control, aside from custom scripts (Esri also documents pushing updates with Python). — https://doc.arcgis.com/en/arcgis-online/manage-data/publish-features.htm , https://support.esri.com/en/Technical-Article/000015842 , https://community.esri.com/t5/arcgis-online-questions/republish-an-arcgis-server-feature-service/m-p/195918 , https://www.esri.com/arcgis-blog/products/arcgis-online/sharing-collaboration/how-to-create-a-hosted-feature-service
- ArcGIS Online can also publish hosted OGC (WFS) layers. — https://doc.arcgis.com/en/arcgis-online/manage-data/publish-wfs.htm
- Power BI / Power Query connector certification: Microsoft's page says "the connector certification program is currently undergoing changes and the registration for new connector certifications is currently on hold"; uncertified custom connectors require users to adjust Power BI Desktop security settings to load extensions without validation. — https://learn.microsoft.com/power-query/connectorcertification , https://learn.microsoft.com/en-gb/power-BI/connect-data/desktop-connector-extensibility
- Merge (unified API): free Launch tier capped at 3 production linked accounts (G2); a $650/month tier covering up to 20 integrated customers (TrustRadius, date not stated — verify); Merge publishes pricing for Launch, Professional and Enterprise (its own article, accurate as of 10/14/2024). — https://www.g2.com/compare/merge-unified-vs-useparagon , https://www.trustradius.com/products/merge-unified-api/pricing , https://merge.dev/blog/ipaas-cost
- Paragon (embedded iPaaS): no public price points found; G2 lists a free trial and a "Pro" plan without amounts; Merge's comparison describes Paragon as an embedded iPaaS for customer-facing integrations and workflow automation (competitor-authored). — https://www.g2.com/compare/merge-unified-vs-useparagon , https://www.merge.dev/blog/paragon-pricing
- Workato and Tray.ai embedded iPaaS are quote-based; Tray's own blog says its iPaaS plans are quoted; a third-party cost tracker lists Workato at $833–$15,000/month and Tray.ai at $500–$10,000/month list ranges with recorded annual-contract medians of roughly $65K and $72K ("not a quote"); a competitor says Workato embedded typically starts at tens of thousands of dollars per year. — https://tray.ai/blog/workato-pricing/ , https://costbench.com/compare/tray-ai-vs-workato/ , https://albato.com/blog/publications/embedded-workato-vs-tray-vs-albato-embedded-comparison
- Snowflake VPS customers can only receive one-to-one private listings, which constrains data sharing into the most locked-down enterprises. — https://docs.snowflake.com/en/collaboration/virtual-private-snowflake/vps-collaboration-for-providers
- Nuon's egress argument (data-intensive apps should run where the data lives) applies to large GIS/imagery datasets. — https://nuon.co/blog/byoc-and-data-intensive-apps

Inferences:
- Given the founders' Esri background and the likelihood that Segment 2/3 real-estate teams already run ArcGIS Online/Enterprise, a first-class "publish this portfolio as a hosted feature layer (append/update via GlobalID)" export is a differentiator and technically well-trodden.
- A generic export layer — scheduled Parquet/GeoParquet/CSV/GeoJSON drops to customer S3/Azure Blob plus webhooks on project events — covers most "output to our systems" asks without per-customer integration work; Snowflake shares and Salesforce/HubSpot connectors can follow as entitlements on higher tiers.

Gaps:
- Salesforce AppExchange and HubSpot App Marketplace listing requirements (security review fees, timelines) were not researched in this pass.
- No primary source confirming current Merge or Paragon prices; both should be checked on vendor sites.

### KQ7. Day-one architectural decisions that keep the PaaS option open without slowing the SaaS

**Takeaway.** The guidance is consistent: separate control plane from application plane; deploy every environment (including your own SaaS pool) as an IaC stamp; carry tenant ID in every record, log line, metric and KMS encryption context; keep model-provider access behind an abstraction that can point at a private endpoint (Bedrock PrivateLink, Azure OpenAI) or a self-hosted open-weight model; and never assume a shared secret, shared network, or vendor-side credentials.

Cited findings:
- Per-tenant encryption: AWS recommends "one KMS key per tenant, maintained in a central AWS account" to balance cost, operations and governance; KMS charges per customer-managed key per month plus rotation, so a key-per-service-per-tenant design "can easily result in thousands of keys." — https://aws.amazon.com/blogs/architecture/simplify-multi-tenant-encryption-with-a-cost-conscious-aws-kms-key-strategy
- Cheaper alternative with weaker cryptographic isolation: a single shared KMS key with the tenant ID added to the encryption context on every KMS call. — https://aws.amazon.com/blogs/security/how-to-secure-your-saas-tenant-data-in-dynamodb-with-abac-and-client-side-encryption
- Envelope encryption with per-tenant data keys and a data-key cache partitioned by tenant key ARN preserves isolation at scale; one AWS case reports a 77% KMS cost reduction after redesigning caching. — https://aws.amazon.com/blogs/security/caching-kms-data-keys-in-multi-thread-environments-per-tenant-encryption-for-event-driven-systems-at-scale/
- AWS KMS best practice: separate key administrators from key users; the standard KMS key store uses FIPS 140 Level 3 validated HSMs. — https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-kms-best-practices/key-management.html
- AWS Well-Architected SEC08-BP01 and the AWS ISV guide list multi-tenant SaaS best practices (tenant isolation, tenant-aware identity, metering). — https://docs.aws.amazon.com/wellarchitected/latest/framework/sec08-bp01.html , https://aws.amazon.com/isv/resources/5-multi-tenant-saas-architecture/
- Amazon Bedrock: "inputs and outputs are never shared with model providers or used to train base models"; a VPC interface endpoint (AWS PrivateLink) keeps Bedrock API calls off the public internet; Bedrock Projects can isolate traffic that must not be retained (zero data retention, bedrock-mantle endpoint) and be enforced via service control policies; AWS does not offer an on-premises or air-gapped Bedrock. — https://aws.amazon.com/bedrock/security-privacy-responsible-ai , https://docs.aws.amazon.com/bedrock/latest/userguide/usingVPC.html , https://aws.amazon.com/blogs/security/enforce-zero-data-retention-on-amazon-bedrock-with-bedrock-projects-and-service-control-policies/ , https://zilliz.com/ai-faq/can-amazon-bedrock-be-used-in-a-private-or-onpremises-environment-or-is-it-only-offered-as-a-cloud-service-by-aws.md
- AWS Generative AI Lens GENSEC01-BP02: implement private network communication between foundation models and applications. — https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gensec01-bp02.html
- Azure OpenAI: "Prompts and generations are not used to train, retrain, or improve the base models"; abuse-monitoring storage of prompts and completions "for up to thirty (30) days" is in the official data-privacy page (community threads suggest the Foundry-branded page may have changed this wording — verify); approved customers can get modified abuse monitoring so Microsoft stores no prompts/completions, reportedly only for Enterprise Agreement or Microsoft Customer Agreement customers, not pay-as-you-go. — https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy?view=foundry-classic , https://learn.microsoft.com/en-us/answers/questions/5738671/how-can-i-get-a-zero-data-retention-agreement-so-i , https://learn.microsoft.com/en-us/answers/questions/2156579/azure-openai-data-management-and-abuse-monitoring
- Hyperscaler AI services are not self-hosting: "enterprise services do not provide self-hosted deployments of proprietary models"; a true air-gapped option means running open-weight models yourself (strongest privacy, open-weight-only quality, high setup complexity). — https://pvtech.substack.com/p/your-private-llm-isnt-actually-self , https://www.matillion.com/blog/public-vs-private-llms-enterprise-ai-security
- Azure guidance: deploy stamps via infrastructure as code; use deployment rings; consider multitenancy implications for Azure OpenAI (per-tenant quotas, isolation). — https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/deployment-configuration , https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/service/openai
- Azure governance/compliance guidance for multitenant solutions (tenant-level policy, data residency by stamp). — https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/governance-compliance
- Tenant portability requires stable tenant IDs and consistent schema across tiers (see KQ1). — https://aws.amazon.com/blogs/architecture/tenant-portability-move-tenants-across-tiers-in-a-saas-application
- BYOC vendors' security model: control plane holds no customer credentials, runner is outbound-only, customer can revoke at any time (see KQ2). — https://docs.nuon.co/security
- Cell-aware deployment is a prerequisite for isolation benefits (see KQ1). — https://builder.aws.com/content/3EMDqiVbZKYE4Xuj5NmgycnHQss/the-bulkhead-principle-cell-based-architectures-on-aws-end-to-end
- A WorkOS engineering post argues that a per-tenant key registry is hard to operate and that the key-to-tenant mapping becomes a high-value target, favouring envelope encryption with key context (vendor perspective, date unverified). — https://workos.com/blog/cryptographic-key-isolation-multi-tenant-saas

Inferences:
- Day-one list for Land Logic: (1) control plane (tenants, users, orgs, seats, entitlements, billing events, audit) separate from the application plane; (2) every application-plane environment, including the shared pool, is a stamp defined in Terraform/CDK with per-stamp configuration, not code branches; (3) tenant_id on every row, event, log and metric, plus row-level security in Postgres/PostGIS; (4) KMS key per tenant from the start for Segment 2/3 (cheap at tens of tenants), tenant-ID encryption context for pooled Segment 1 data; (5) an LLM gateway module with provider adapters (Bedrock via PrivateLink, Azure OpenAI, self-hosted vLLM) and per-tenant model/retention policy; (6) secrets per stamp via a secrets manager, no shared service credentials; (7) exports and webhooks as first-class control-plane features; (8) SSO/SCIM via a provider that supports per-organisation connections.

Gaps:
- No single source benchmarks the *development-speed* cost of these decisions; the claim that they do not slow the SaaS is an inference from the fact that AWS SBT and Azure stamps are the recommended default rather than an enterprise-only add-on.

## Numbers and prices

| Item | Value | As-of date (per source) | URL |
|---|---|---|---|
| SIG 2025 question counts | Lite 128; Core 627; Detail 1,936 | 2025 release | https://sharedassessments.org/?p=71801 |
| CAIQ v4 / v4.1 question counts | v4: 261 (v3.1 had 310); v4.1: 283 | June 2021 blog; April 2026 blog | https://cloudsecurityalliance.org/blog/2021/06/07/caiq-v4-released-changes-from-v3-1-to-v4 ; https://cloudsecurityalliance.org/blog/2026/04/10/csa-star-v4-1-explained-key-updates-for-cloud-security-and-assurance |
| HECVAT 4 launch | January 2025; single file; REQU-01–08 screening; AI question set | Oct 2024 / Feb 2025 articles | https://er.educause.edu/articles/2024/10/coming-in-january-hecvat-4 ; https://er.educause.edu/articles/2025/2/hecvat-4-better-than-ever |
| SOC 2 Type II observation window | 3–12 months (3, 6, 9 common); startups often take shorter first window | Vanta guide, 2026 | https://www.vanta.com/collection/soc-2/soc-2-type-2 |
| SOC 2 timeline phases | 1–3 months prep; 2–5 weeks fieldwork; 2–6 weeks report | Vanta | https://www.vanta.com/collection/soc-2/soc-2-audit-timeline |
| SOC 2 first report, startup | 4–6 months realistic with automation; 6–12 months average overall | Vanta | https://www.vanta.com/collection/soc-2/soc-2-for-startups ; https://www.vanta.com/collection/soc-2/what-is-soc-2 |
| SOC 2 first Type II (Drata) | 6–15 months; 9–15 months incl. observation | Drata | https://drata.com/learn/soc-2/type-1-vs-type-2 |
| SOC 2 Type II auditor fee | $12,000–$20,000 (Drata guide, secondary); $7,000–$50,000; $15,500–$50,000 | 2025–2026 guides | https://www.trycomp.ai/hub/soc-2-cost-breakdown ; https://www.secureleap.tech/blog/soc-2-certification-cost |
| SOC 2 all-in first year | $20,000–$80,000 (small AI startup); $30,000–$150,000; lean 5-person $10,000–$13,000 | 2025–2026 guides | https://aliteq.com/soc-2-for-ai-startups-cost-timeline ; https://promise.legal/guides/soc2-roadmap |
| Secureframe Fundamentals | Starting at $7,500/year; 100 AI-assisted questionnaire responses/yr; free Trust Center tier included | Dec 2026 (pricing page) | https://secureframe.com/pricing |
| Vanta entry tier (third-party) | ~$10,000/yr; Vendr median ~$20,000/yr; lows ~$7,500 | 2026 comparisons | https://underdefense.com/blog/vanta-pricing/ ; https://www.compliancesoftwarecompare.com/comparison/vanta-vs-drata-vs-secureframe |
| Drata Foundation (third-party) | $7,500–$15,000/yr estimate | 2026 comparisons | https://getsecureslate.com/blog/the-ultimate-guide-to-compliance-platform-pricing-2026 |
| 3-year compliance TCO, 50-person firm (third-party) | Vanta Plus ~$77K; Drata $49K–$72K; Secureframe $39K–$60K; Trust Center add-ons +$5K–$10K/yr | 2026 | https://www.compliancesoftwarecompare.com/comparison/vanta-vs-drata-vs-secureframe |
| Penetration test, SaaS/web app | $5,000–$30,000 typical; up to $50,000 | 2026 vendor guides | https://www.getastra.com/blog/penetration-testing/cost/ ; https://www.synack.com/?p=27316 |
| ISO 42001 certification time (practitioner claim) | 6–18 months | 2025–2026 | https://www.isms.online/iso-42001/ai-vendor-risk/ |
| Subprocessor change notice | ≥30 days (Sourcegraph); 24-day objection window (Datasite) | current legal pages | https://sourcegraph.com/terms/dpa ; https://datasite.com/legal/sub-processors |
| AWS Marketplace private offer fee | 3% under $1M TCV; 2% $1M–<$10M; 1.5% ≥$10M; renewals 1.5%; CPPO +0.5%; pro services 0.5% (from 2.5%) | Jan 2024 announcement; current docs; June 2026 | https://docs.aws.amazon.com/marketplace/latest/userguide/listing-fees.html ; https://aws.amazon.com/about-aws/whats-new/2024/01/aws-marketplace-simplified-reduced-listing-fees ; https://aws.amazon.com/about-aws/whats-new/2026/06/reduce-listing-fee-professional-services-aws-marketplace |
| Microsoft Marketplace agency fee | 3%; 50% reduced fee on private-offer renewals (verify) | current pages | https://www.microsoft.com/en-us/software-development-companies/grow-sales/marketplace ; https://www.microsoft.com/lv-lv/isv/marketplace |
| Stigg plans | Build free (10,000 entities, 5M events/mo, 1K events/s); Pro $399/mo annual ($499 monthly); Scale custom from 50K entities; BYOC from $40K/yr | Dec 2026 | https://www.stigg.io/pricing |
| Schematic (conflicting, third-party) | Growth $1,920/yr annual (Stigg page) vs $320/mo billed yearly; free tier to 10 monetized subscriptions | 2026 | https://www.stigg.io/blog-posts/stigg-vs-schematic-hq ; https://www.microgaps.com/gaps/saas-feature-entitlements-affordable |
| LaunchDarkly Foundation | $10 per service connection/mo; $8.33 per 1,000 client MAU billed yearly; Developer free | Dec 2026 | https://launchdarkly.com/pricing/ |
| Unleash (third-party) | OSS free (AGPL-3.0); cloud $75/seat/mo, 5-seat minimum | 2026 | https://abtesting.cc/blog/launchdarkly-vs-unleash/ |
| Flagsmith (third-party) | Free 50,000 requests/mo; Start-Up $40/mo yearly or $45 monthly; Scale-Up $250/$300 | 2026 | https://rankite.com/blog/best-feature-flag-software |
| Stripe Billing | 0.7% of Billing volume pay-as-you-go; 0.67% on additional volume on annual plans; Starter/Scale merged July 2024 | Dec 2026 | https://stripe.com/billing/pricing ; https://support.stripe.com/questions/changes-to-the-stripe-billing-starter-and-scale-plans |
| Stripe Invoicing | 0.4% Starter / 0.5% Plus per paid invoice | Dec 2026 | https://stripe.com/invoicing/pricing |
| Metronome | Acquired by Stripe, closed January 14, 2026; prior pricing 0.8% + $0.04/1,000 events (third-party) | Jan 2026 | https://stripe.com/en-es/blog/metronome-stripe-building-the-future-of-billing ; https://www.stigg.io/blog-posts/metronome-pricing |
| Orb | Business $6/credit, 100 free credits; ~0.60% of billings (Orb framing); Adyen acquisition $335M, closed July 1, 2026 | 2026 | https://www.withorb.com/compare/orb-vs-stripe ; https://sacra.com/c/orb |
| Chargebee (third-party) | Flow 0.80% no platform fee, or $99/mo + 0.65% | 2026 | https://www.purist.online/pages/blog/usage-based-billing-software-2026 |
| Maxio (third-party) | Grow $599/mo up to $100,000 monthly billings | 2026 | https://cfopresso.com/reviews/best-usage-based-billing-software |
| Lago | OSS free (AGPLv3); pricing page: Launch 0.7% after first $100,000; Scale $12,000/yr minimum (docs say Premium is quote-only — conflict) | Dec 2026 | https://getlago.com/pricing ; https://getlago.com/docs/pricing |
| WorkOS SSO / Directory Sync | $125 per connection/mo (1–15); $100 (16–30); $80 (31–50); $65 (51–100); AuthKit free to 1M MAU then $2,500/mo per million | 2026 WorkOS blog | https://workos.com/blog/estimate-sso-scim-costs ; https://workos.com/authkit |
| Clerk | Pro $25/mo ($20 annual) incl. 1 enterprise SSO + 1 Directory Sync; extra SSO $75 (2–15), $60 (16–100); Business $300/mo; Hobby free to 50,000 MRU; Directory Sync free until Jan 1, 2027 | 2026 Clerk articles | https://clerk.com/articles/clerk-pricing-explained |
| Auth0 B2B Free (third-party) | 1 enterprise connection, SSO + SCIM, up to 25,000 MAU at $0 | 2026 | https://clerk.com/articles/auth-platforms-with-sso-and-scim-in-the-base-tier-2 |
| Keycloak SCIM | Preview in 26.7; supported in 26.8; per-realm; no bulk ops | 2026 release notes | https://www.keycloak.org/docs/26.8.0/release_notes/ |
| Snowflake reader accounts | Default limit 75 per provider; read-only; provider-managed | current docs | https://docs.snowflake.com/en/user-guide/data-sharing-reader-create |
| Power BI connector certification | Registration "currently on hold" | current page | https://learn.microsoft.com/power-query/connectorcertification |
| Merge (third-party) | Launch free, 3 linked accounts; $650/mo up to 20 customers (date unknown) | undated | https://www.g2.com/compare/merge-unified-vs-useparagon ; https://www.trustradius.com/products/merge-unified-api/pricing |
| Workato / Tray.ai (third-party) | List $833–$15,000/mo; $500–$10,000/mo; ACV medians ~$65K / ~$72K ("not a quote") | 2026 | https://costbench.com/compare/tray-ai-vs-workato/ |
| Azure OpenAI abuse-monitoring retention | Up to 30 days (official page; wording may have changed); ZDR via modified abuse monitoring for EA/MCA | 2025–2026 | https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy?view=foundry-classic |
| KMS caching redesign | 77% KMS cost reduction reported | AWS Security Blog | https://aws.amazon.com/blogs/security/caching-kms-data-keys-in-multi-thread-environments-per-tenant-encryption-for-event-driven-systems-at-scale/ |
| Nuon DIY-BYOC claim (vendor) | "$1.5M+" 3-year DIY cost; ~10x | undated marketing | https://nuon.co/product |

## Implications for Land Logic

1. **Adopt the control-plane / application-plane split on day one.** Tenants, organisations, users, seats, entitlements, billing events, audit logs, exports and tenant routing live in one control plane; the land-intelligence application (search, intake, evaluation, test-fit, permitting, PM) is the application plane. This is the AWS SBT and Azure default, not an enterprise luxury, and it is the only way one codebase serves all three segments.
2. **Map segments to tenancy tiers explicitly**: Segment 1 = pool; Segment 2 = pool compute + bridge data (own PostGIS schema or database per tenant, own object-storage prefix, own KMS key); Segment 3 = silo stamp in a Land Logic-owned account with PrivateLink, with BYOC via a runner model as a later, minimum-commit option. Price silo/BYOC with a floor (Stigg's $40K/yr BYOC floor and Omnistrate's "base price or minimum commit" guidance are reference points).
3. **Make tenant portability a constraint, not a feature**: identical schema across tiers, stable tenant IDs in every row/log/metric/encryption context, and a written migration runbook (deploy, replicate, cut over, hypercare) before the first Segment 2 customer asks to move.
4. **Everything is an IaC stamp, including your own pool.** Terraform/CDK modules parameterised by tier; deployment rings so a bad release never hits all stamps at once. This is what makes a "PaaS" quote credible to a large enterprise's architecture review.
5. **Start compliance in the first engineering quarter.** Buy Secureframe Fundamentals ($7,500/yr, Trust Center included) or equivalent; target Type I around month 3–4 and Type II around month 9–12; budget ~$12k–$20k auditor and ~$5k–$15k pen test. Publish a trust centre immediately with policies, architecture overview, subprocessor list, DPA and an AI data-handling statement — the first prospect's bank and grocery clients will ask.
6. **Prepare standing answers for SIG Lite (128 q), CAIQ v4.1 (283 q) and an AI addendum.** Include model provenance, no-training commitments (Bedrock/Azure OpenAI), retention windows, where embeddings and documents live, and how tenant data is segregated in prompts/RAG. Expect HECVAT only if universities become customers.
7. **Build SSO/SCIM, RBAC and audit logs into the base product, and decide what you gate.** Buyers check whether SSO is behind an enterprise tier. Recommended: SSO available on all paid plans (Clerk Pro includes one connection; Auth0 free includes one), SCIM and advanced audit export on Team/Enterprise. Move to WorkOS when enterprise connections exceed a handful and predictable per-connection cost matters.
8. **Model seats and tiered features as entitlements, not code paths.** Seats = Stripe subscription quantities; "permit research intelligence" and "test-fit automation" = features with entitlements (boolean, configuration, metered credit) managed in Stigg (free Build tier) or Schematic and enforced server-side; release flags stay in a flag tool (Flagsmith/LaunchDarkly). This lets you sell the same feature per seat, per tenant or as credits without redeploying.
9. **Billing**: Stripe Billing at 0.7% needs no fixed fee and now owns Metronome for usage metering; defer Orb/Chargebee/Maxio unless finance needs their revenue tooling. Add AWS/Azure Marketplace private offers (3%) when a Segment 3 buyer wants to burn committed cloud spend.
10. **Design the export layer early and make ArcGIS a headline integration.** Scheduled GeoParquet/GeoJSON/CSV drops to customer S3/Azure Blob, signed webhooks on project events, Snowflake Secure Data Sharing (reader accounts for customers without Snowflake), and "publish/update as ArcGIS Online hosted feature layer" using GlobalID-based append/update. Do not plan on a certified Power BI connector (program on hold); point Power BI/Tableau at Snowflake/Postgres instead.
11. **Keep AI providers swappable and private by construction.** A single LLM gateway module with adapters for Bedrock over PrivateLink (no-training, zero-retention via Bedrock Projects), Azure OpenAI (no-training, modified abuse monitoring for EA/MCA customers) and a self-hosted open-weight path for air-gapped/PaaS deals. Per-tenant policy decides model, region and retention — this is the answer to the AI section of every questionnaire.
12. **Per-tenant keys where it is cheap, encryption context where it is not.** One KMS key per Segment 2/3 tenant in a central account; tenant-ID encryption context and envelope encryption for pooled Segment 1 data; key admins separated from key users.
13. **Write the DPA and subprocessor list before the first enterprise contract**: 30-day change notice, objection window, US-region residency options (us-east-1/us-east-2 as default for a Charlotte-based team), and flow-down to AI subprocessors.

## Open questions

- What exactly do the first prospect's end clients (Food Lion, banks, self-storage buyers) require of *their* vendors' vendors? If a bank treats Land Logic as a fourth party, SIG Core rather than SIG Lite may be requested early.
- Which cloud? AWS has the richest SaaS tenancy/BYOC guidance (SaaS Lens, SBT, KMS blogs); Azure has strong stamps guidance and Azure OpenAI; Esri integrations are cloud-neutral. The choice determines the marketplace (3% either way) and the private AI endpoint.
- Is a "PaaS" demand from Segment 3 really BYOC, or would a dedicated stamp in Land Logic's account with PrivateLink and a customer-managed key satisfy them? Validate with one target enterprise before investing in a runner-based control plane.
- Current Vanta and Drata prices, Auth0 per-connection pricing, Schematic tiers, Merge and Paragon prices, Omnistrate/Nuon/Replicated platform fees — all quote-based or third-party; confirm with vendors before budgeting.
- Has Microsoft removed the 30-day abuse-monitoring language for Azure OpenAI/Foundry? Community threads disagree with the official page found; check before making retention commitments.
- Porter (porter.run) and Kubernetes-operator-based self-hosting were not evaluated in this pass.
- Salesforce AppExchange / HubSpot marketplace security review requirements and fees were not researched.
- How many enterprise SSO connections does Land Logic expect in year one? That number decides Clerk/Auth0 (cheap first connection) versus WorkOS (predictable per-connection cost) versus Keycloak (self-hosted, platform-team cost).

## Sources

1. https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html
2. https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/bridge-model.html
3. https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/tier-based-isolation.html
4. https://docs.aws.amazon.com/whitepapers/latest/saas-tenant-isolation-strategies/the-bridge-model.html
5. https://docs.aws.amazon.com/pdfs/whitepapers/latest/saas-tenant-isolation-strategies/saas-tenant-isolation-strategies.pdf
6. https://docs.aws.amazon.com/pdfs/whitepapers/latest/multi-tenant-saas-storage-strategies/multi-tenant-saas-storage-strategies.pdf
7. https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/control-plane-and-data-plane.html
8. https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/cell-placement.html
9. https://builder.aws.com/content/3EMDqiVbZKYE4Xuj5NmgycnHQss/the-bulkhead-principle-cell-based-architectures-on-aws-end-to-end
10. https://aws.amazon.com/blogs/architecture/tenant-portability-move-tenants-across-tiers-in-a-saas-application
11. https://github.com/awslabs/sbt-aws/blob/master//docs/public/README.md
12. https://www.npmjs.com/package/@cdklabs/sbt-aws
13. https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/manage-tenants-across-multiple-saas-products-on-a-single-control-plane.html
14. https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/tenant-onboarding-in-saas-architecture-for-the-silo-model-using-c-and-aws-cdk.html
15. https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models
16. https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/overview
17. https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/deployment-configuration
18. https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/resource-organization
19. https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/cost-management-allocation
20. https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/governance-compliance
21. https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/service/openai
22. https://www.atlassian.com/blog/atlassian-engineering/migrating-jira-database-platform-to-aws-aurora
23. https://www.datadoghq.com/blog/engineering/unwinding-shared-database
24. https://docs.fluentcommerce.com/essential-knowledge/migrating-from-a-multi-tenant-to-single-tenant-environment
25. https://blog.omnistrate.com/posts/125
26. https://omnistrate.com/blog/why-byoc-is-the-future-of-enterprise-software-deployment
27. https://docs.omnistrate.com/usecases/byoc/
28. https://docs.omnistrate.com/build-guides/byoc-deployment/
29. https://docs.omnistrate.com/build-guides/plan/
30. https://docs.omnistrate.com/fin-ops-guides/billing/
31. https://docs.omnistrate.com/marketplace-fulfillment/overview/
32. https://aws.amazon.com/marketplace/pp/prodview-k3lqskdztrosc
33. https://docs.nuon.co/architecture/platform
34. https://nuon.co/blog/how-nuon-works-part-2-customer-installs
35. https://docs.nuon.co/security
36. https://docs.nuon.co/guides/vendor-customers
37. https://nuon.co/faq
38. https://nuon.co/product
39. https://nuon.co/blog/byoc-and-data-intensive-apps
40. https://nuon.co/blog/rethinking-single-tenant-and-self-hosted-architectures/
41. https://github.com/nuonco/awesome-byoc
42. https://docs.replicated.com/intro-kots
43. https://docs.replicated.com/embedded-cluster/v2/embedded-overview
44. https://replicated.com/embedded-cluster
45. https://replicated.com/pricing
46. https://www.capterra.com/p/216052/Replicated/
47. https://www.softwareadvice.com/application-performance-manage/replicated-profile
48. https://deployz.dev/compare/
49. https://docs.databricks.com/aws/en/getting-started/high-level-architecture
50. https://docs.databricks.com/aws/en/serverless-compute/
51. https://learn.microsoft.com/azure/databricks/getting-started/overview
52. https://docs.snowflake.com/en/user-guide/intro-editions
53. https://docs.snowflake.com/en/collaboration/virtual-private-snowflake/about-vps-collaboration
54. https://docs.snowflake.com/en/collaboration/virtual-private-snowflake/vps-collaboration-for-providers
55. https://www.snowflake.com/en/blog/privatelink-for-snowflake-no-internet-required
56. https://docs.aws.amazon.com/marketplace/latest/userguide/listing-fees.html
57. https://aws.amazon.com/about-aws/whats-new/2024/01/aws-marketplace-simplified-reduced-listing-fees
58. https://aws.amazon.com/about-aws/whats-new/2026/06/reduce-listing-fee-professional-services-aws-marketplace
59. https://www.microsoft.com/en-us/software-development-companies/grow-sales/marketplace
60. https://www.microsoft.com/lv-lv/isv/marketplace
61. https://sharedassessments.org/?p=71801
62. https://mitratech.com/resource-hub/blog/sig-2025-key-updates-and-considerations/
63. https://sharedassessments.org/blog/2026-sig-workbook-updates
64. https://mitratech.com/resource-hub/blog/sig-2026-key-updates-and-considerations/
65. https://www.upguard.com/blog/sig-lite-launch
66. https://cloudsecurityalliance.org/artifacts/star-level-1-security-questionnaire-caiq-v4
67. https://cloudsecurityalliance.org/blog/2021/06/07/caiq-v4-released-changes-from-v3-1-to-v4
68. https://cloudsecurityalliance.org/blog/2026/04/10/csa-star-v4-1-explained-key-updates-for-cloud-security-and-assurance
69. https://www.educause.edu/higher-education-community-vendor-assessment-toolkit
70. https://www.educause.edu/higher-education-community-vendor-assessment-toolkit/how-to-use-the-higher-education-community-vendor-assessment-toolkit
71. https://er.educause.edu/articles/2025/2/hecvat-4-better-than-ever
72. https://er.educause.edu/articles/2024/10/coming-in-january-hecvat-4
73. https://www.vaquill.ai/blog/vendor-security-questionnaire-in-house-counsel
74. https://ssojet.com/blog/sso-scim-security-questionnaire-answers
75. https://securityreviewready.com/resources/security-questionnaire-template
76. https://www.vanta.com/collection/tprm/vendor-risk-assessment-questionnaire
77. https://www.sifthub.io/blog/vendor-security-assessment-questionnaire
78. https://www.securityscientist.net/blog/iso-42001-ai-supplier-assessment-contract-clauses-template/
79. https://www.ampcuscyber.com/blogs/third-party-ai-vendor-due-diligence-questionnaire/
80. https://delve.co/blog/what-security-questionnaires-should-ask-ai-vendors
81. https://vanta.com/resources/questions-to-ask-ai-vendors
82. https://cloudsecurityalliance.org/articles/risk-management-in-the-age-of-artificial-intelligence-9-questions-to-ask-your-ai-powered-vendors
83. https://www.brightdefense.com/news/iso-42001-moves-from-ai-standard-to-vendor-requirement/
84. https://www.isms.online/iso-42001/ai-vendor-risk/
85. https://www.rescana.com/learn/build/assessing-ai-vendors/
86. https://sourcegraph.com/terms/dpa
87. https://datasite.com/legal/sub-processors
88. https://saascustomdomains.com/legal/subprocessors
89. https://secureprivacy.ai/blog/data-processing-agreements-dpas-for-saas
90. https://aws.amazon.com/compliance/sub-processors/
91. https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/misc/salesforce-infrastructure-and-subprocessors.pdf
92. https://www.getastra.com/blog/penetration-testing/cost/
93. https://www.synack.com/?p=27316
94. https://www.appsecure.security/blog/penetration-testing-cost
95. https://www.redfoxsec.com/blog/how-much-does-a-penetration-test-cost-for-a-saas-company-in-2026
96. https://startupfortune.com/how-to-answer-security-questionnaire-without-soc-2-and-still-close-the-deal/
97. https://blog.promise.legal/startup-central/procurement-questionnaire-standing-answer-vendors-sell-enterprise/
98. https://www.vanta.com/collection/soc-2/soc-2-type-2
99. https://www.vanta.com/collection/soc-2/soc-2-audit-timeline
100. https://www.vanta.com/collection/soc-2/soc-2-for-startups
101. https://www.vanta.com/collection/soc-2/what-is-soc-2
102. https://drata.com/learn/soc-2/type-1-vs-type-2
103. https://www.trycomp.ai/hub/soc-2-cost-breakdown
104. https://www.klaay.com/compliance-frameworks/soc-2-for-startups
105. https://www.secureleap.tech/blog/soc-2-certification-cost
106. https://www.fusion-advisory.com/insights/soc-2-for-startups-cost-timeline/
107. https://aliteq.com/soc-2-for-ai-startups-cost-timeline
108. https://promise.legal/guides/soc2-roadmap
109. https://riskpublishing.com/soc-2-type-ii-audit-guide-requirements-cost/
110. https://secureframe.com/pricing
111. https://support.secureframe.com/en/articles/15111339-getting-started-with-secureframe-trust-center
112. https://support.secureframe.com/en/articles/15111328-faqs-trust-center-and-security-questionnaires-setup-and-sharing
113. https://underdefense.com/blog/vanta-pricing/
114. https://www.compliancesoftwarecompare.com/comparison/vanta-vs-drata-vs-secureframe
115. https://www.stackfyi.com/guides/vanta-vs-drata-vs-secureframe-2026
116. https://getsecureslate.com/blog/the-ultimate-guide-to-compliance-platform-pricing-2026
117. https://cavanex.com/blog/soc-2-compliance-platforms-compared-2026
118. https://www.stigg.io/pricing
119. https://docs.stigg.io/guides/i-want-to/configure-hybrid-pricing
120. https://docs.stigg.io/guides/i-want-to/add-freemium
121. https://www.stigg.io/blog-posts/entitlement-management-software
122. https://www.stigg.io/blog-posts/stigg-vs-schematic-hq
123. https://www.aibilling.dev/providers/stigg
124. https://www.microgaps.com/gaps/saas-feature-entitlements-affordable
125. https://launchdarkly.com/pricing/
126. https://launchdarkly.com/docs/home/account/plans
127. https://launchdarkly.com/pricing/archive-sept2025/
128. https://abtesting.cc/blog/launchdarkly-vs-unleash/
129. https://stackhyre.com/best-feature-flag-tools/
130. https://rankite.com/blog/best-feature-flag-software
131. https://kurums.com/best-feature-flag-software-2026-comparison/
132. https://stripe.com/billing/pricing
133. https://support.stripe.com/questions/changes-to-the-stripe-billing-starter-and-scale-plans
134. https://stripe.com/invoicing/pricing
135. https://stripe.com/en-es/blog/metronome-stripe-building-the-future-of-billing
136. https://www.stigg.io/blog-posts/metronome-pricing
137. https://www.withorb.com/blog/metronome-pricing-guide
138. https://www.withorb.com/compare/orb-vs-stripe
139. https://www.withorb.com/blog/pricing-billing-software
140. https://sacra.com/c/orb
141. https://www.purist.online/pages/blog/usage-based-billing-software-2026
142. https://cfopresso.com/reviews/best-usage-based-billing-software
143. https://getlago.com/pricing
144. https://getlago.com/docs/pricing
145. https://getlago.com/solutions/use-cases/self-hosted
146. https://workos.com/blog/estimate-sso-scim-costs
147. https://workos.com/compare/clerk
148. https://workos.com/authkit
149. https://workos.com/blog/clerk-pricing
150. https://clerk.com/articles/clerk-pricing-explained
151. https://clerk.com/articles/the-real-cost-of-enterprise-sso-per-connection-vs-per-mau-p-3
152. https://clerk.com/articles/can-clerk-handle-enterprise-requirements
153. https://clerk.com/articles/auth-platforms-with-sso-and-scim-in-the-base-tier-2
154. https://authagonal.io/blog/the-sso-tax-in-dollars
155. https://idealogic.io/blog/workos-vs-auth0
156. https://www.keycloak.org/docs/26.8.0/release_notes/
157. https://www.keycloak.org/securing-apps/specifications
158. https://www.keycloak.org/2026/02/scim-support-survey-feedback
159. https://workos.com/blog/keycloak-experimental-scim-api-vs-workos-directory-sync
160. https://securityboulevard.com/2026/12/keycloak-saml-broker-for-b2b-saas-when-it-works-when-it-breaks/
161. https://docs.snowflake.com/en/user-guide/data-sharing-intro
162. https://docs.snowflake.com/en/user-guide/data-sharing-reader-create
163. https://doc.arcgis.com/en/arcgis-online/manage-data/publish-features.htm
164. https://support.esri.com/en/Technical-Article/000015842
165. https://community.esri.com/t5/arcgis-online-questions/republish-an-arcgis-server-feature-service/m-p/195918
166. https://www.esri.com/arcgis-blog/products/arcgis-online/sharing-collaboration/how-to-create-a-hosted-feature-service
167. https://doc.arcgis.com/en/arcgis-online/manage-data/publish-wfs.htm
168. https://learn.microsoft.com/power-query/connectorcertification
169. https://learn.microsoft.com/en-gb/power-BI/connect-data/desktop-connector-extensibility
170. https://www.g2.com/compare/merge-unified-vs-useparagon
171. https://www.trustradius.com/products/merge-unified-api/pricing
172. https://merge.dev/blog/ipaas-cost
173. https://www.merge.dev/blog/paragon-pricing
174. https://tray.ai/blog/workato-pricing/
175. https://costbench.com/compare/tray-ai-vs-workato/
176. https://albato.com/blog/publications/embedded-workato-vs-tray-vs-albato-embedded-comparison
177. https://aws.amazon.com/blogs/architecture/simplify-multi-tenant-encryption-with-a-cost-conscious-aws-kms-key-strategy
178. https://aws.amazon.com/blogs/security/how-to-secure-your-saas-tenant-data-in-dynamodb-with-abac-and-client-side-encryption
179. https://aws.amazon.com/blogs/security/caching-kms-data-keys-in-multi-thread-environments-per-tenant-encryption-for-event-driven-systems-at-scale/
180. https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-kms-best-practices/key-management.html
181. https://docs.aws.amazon.com/wellarchitected/latest/framework/sec08-bp01.html
182. https://aws.amazon.com/isv/resources/5-multi-tenant-saas-architecture/
183. https://aws.amazon.com/bedrock/security-privacy-responsible-ai
184. https://docs.aws.amazon.com/bedrock/latest/userguide/usingVPC.html
185. https://aws.amazon.com/blogs/security/enforce-zero-data-retention-on-amazon-bedrock-with-bedrock-projects-and-service-control-policies/
186. https://zilliz.com/ai-faq/can-amazon-bedrock-be-used-in-a-private-or-onpremises-environment-or-is-it-only-offered-as-a-cloud-service-by-aws.md
187. https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gensec01-bp02.html
188. https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy?view=foundry-classic
189. https://learn.microsoft.com/en-us/answers/questions/5738671/how-can-i-get-a-zero-data-retention-agreement-so-i
190. https://learn.microsoft.com/en-us/answers/questions/2156579/azure-openai-data-management-and-abuse-monitoring
191. https://pvtech.substack.com/p/your-private-llm-isnt-actually-self
192. https://www.matillion.com/blog/public-vs-private-llms-enterprise-ai-security
193. https://workos.com/blog/cryptographic-key-isolation-multi-tenant-saas

## Verification (adversarial pass)

Pass date: 2026-12-27. Method: each claim below was attacked with independent WebSearch queries, preferring the vendor's or agency's own pages over comparison sites. Verdicts: confirmed / refuted / needs_nuance / unverified. WebFetch was unavailable for most hosts, so "confirmed" means the vendor's own page content was returned by the search tool, not that the page was fetched directly.

| # | Claim in notes | Verdict | Correction or nuance | Source relied on |
|---|---|---|---|---|
| 1 | Secureframe Fundamentals "Starting at $7,500/year" with Trust Center included | confirmed (nuance) | Price and inclusion confirmed on secureframe.com; "starting at" means the contract can be higher, and the free Trust Center tier on Fundamentals is capped at 15 document requests per year (unlimited requires Complete or the Advanced Trust Center add-on), so the KQ4 "100 AI-assisted questionnaire responses" figure is a different limit and the request cap should be budgeted for. | https://secureframe.com/pricing ; https://support.secureframe.com/en/articles/15111339-getting-started-with-secureframe-trust-center |
| 2 | Stripe Billing 0.7% pay-as-you-go; Starter/Scale merged July 2024; 0.50% promo to June 30, 2025 | confirmed | Stripe's support page and subscriptions pricing page match; the pay-monthly option is listed at $620/month for $1M+ monthly Billing volume with 0.67% on volume above the included amount, so it is irrelevant at Land Logic's early scale. | https://support.stripe.com/questions/changes-to-the-stripe-billing-starter-and-scale-plans ; https://stripe.com/billing/subscriptions/pricing |
| 3 | Metronome acquired by Stripe, closed January 14, 2026 | needs_nuance | Stripe's newsroom confirms the acquisition completed in January 2026 and that terms were not disclosed; the specific "January 14" date was found only in secondary summaries (Sacra, PYMNTS), not in the Stripe release text returned. The pre-acquisition "0.8% + $0.04/1,000 events" pricing remains third-party and is now moot. | https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition ; https://www.pymnts.com/acquisitions/2026/stripe-completes-purchase-of-billing-firm-metronome/ |
| 4 | Adyen acquired Orb for $335M cash, closed July 1, 2026; Orb continues stand-alone | confirmed | Adyen's own completion notice confirms the July 1, 2026 close (alongside Talon.One); the $335M total consideration financed from cash is reported consistently by Payments Dive, Banking Dive and American Banker; Orb's blog says it stays processor-agnostic. | https://www.adyen.com/knowledge-hub/talon-one-orb-acquisitions ; https://www.paymentsdive.com/news/adyen-to-buy-orb-for-335m/822807/ ; https://www.withorb.com/blog/orb-next-chapter |
| 5 | WorkOS SSO/Directory Sync $125 (1-15), $100 (16-30), $80 (31-50), $65 (51-100) per connection/month; SSO+SCIM = two connections; AuthKit free to 1M MAU then $2,500/million | confirmed | WorkOS's Directory Sync and AuthKit pages match the blog figures; tiers above 100 connections are sales-quoted. | https://workos.com/directory-sync ; https://workos.com/authkit |
| 6 | Clerk Pro $25/mo ($20 annual) includes 1 enterprise SSO + 1 Directory Sync connection; extra SSO $75 (2-15), $60 (16-100); Directory Sync free until Jan 1, 2027 | confirmed (nuance) | clerk.com/pricing matches; the "upper tiers reported inconsistently" gap is resolved: Clerk lists $48 for connections 101-250 and sales pricing above 251. Directory Sync billing starts January 1, 2027 (five days after this pass), after which extra SCIM connections bill separately on the same tiers. | https://clerk.com/pricing |
| 7 | Stigg Build free (10,000 entities, 5M events/mo); Pro $399/mo annual ($499 monthly); Scale custom; BYOC from $40K/yr | needs_nuance | The figures are consistent across several Stigg-authored blog posts, but the search tool never returned the stigg.io/pricing page itself; one Stigg post quotes Pro at $331/mo annual and another describes BYOC only as "custom pricing" and "early access". Treat as vendor-stated, not independently verified; re-check the pricing page before budgeting. | https://www.stigg.io/blog-posts/ai-monetization-platforms ; https://www.stigg.io/blog-posts/stigg-vs-schematic-hq |
| 8 | SIG 2025: Lite 128, Core 627, Detail 1,936 questions | confirmed | Shared Assessments' own page gives these counts; older 126/855 figures are from earlier editions. A 2026 SIG exists (ServiceNow release notes list SIG Core 2026 with 17 domains) and its counts remain unconfirmed, as the notes say. | https://sharedassessments.org/?p=71801 ; https://sharedassessments.org/blog/2026-sig-workbook-updates |
| 9 | CAIQ v4.1 has 283 questions and adds AIS-08 (API security) | confirmed (nuance) | CSA's STAR Level 1 v4.1 artifact page states 283 questions across 17 CCM domains and CCM v4.1 lists AIS-08 API Security as net-new. Important timing the notes omit: CCM/CAIQ v4.1 was released January 2026; from March 2026 new STAR Level 1 submissions must use v4.1 (v4 accepted for existing listings until December 2027). Standing answers should be written to v4.1, not v4. | https://cloudsecurityalliance.org/artifacts/star-level-1-security-questionnaire-caiq-v4-1 ; https://cloudsecurityalliance.org/blog/2026/02/19/ccm-v4-1-transition-timeline |
| 10 | AWS Marketplace private-offer fee 3% under $1M TCV, 2% $1M-<$10M, 1.5% >=$10M; renewals 1.5%; CPPO +0.5%; professional services 0.5% from June 2026 | confirmed (nuance) | AWS docs and the June 16, 2026 What's New post match. Addition: professional services sold in a qualifying multi-product offer set carry a 0% fee for agreements accepted on or after September 1, 2026. Regional uplifts are additive. | https://docs.aws.amazon.com/marketplace/latest/userguide/listing-fees.html ; https://aws.amazon.com/about-aws/whats-new/2026/06/reduce-listing-fee-professional-services-aws-marketplace/ |
| 11 | Microsoft Marketplace 3% agency fee; 50% reduced fee on private-offer renewals (flagged "verify") | confirmed | Partner Center docs state a 3% standard store service fee on transactable offers, deducted at payout, and a 50% reduced fee for renewals sold as private offers; publishing is free. The "verify" flag can be cleared. | https://learn.microsoft.com/en-us/partner-center/marketplace-offers/marketplace-commercial-transaction-capabilities-and-considerations |
| 12 | Drata acquired SafeBase for $250M in February 2025 | needs_nuance | Drata announced a definitive agreement on February 11, 2025 but did not disclose terms; the $250M figure comes from TechCrunch and SecurityWeek reporting, not from Drata. Present it as "reported $250M". | https://drata.com/about/news/drata-to-acquire-safe-base-accelerating-trust-management-within-enterprise-governance-risk-and-compliance ; https://techcrunch.com/2025/02/12/security-compliance-firm-drata-acquires-safebase-for-250m |
| 13 | Azure OpenAI stores prompts/completions for abuse monitoring "up to 30 days"; modified abuse monitoring only for EA/MCA customers | needs_nuance | Microsoft Q&A moderators state the fixed "30 days" wording was removed from the data-privacy page around the November 2024 update that introduced AI-based review, and the current page gives no fixed day count; the EA/MCA-only eligibility for Modified Abuse Monitoring (via Limited Access review, not a portal setting) is confirmed in multiple Microsoft Q&A answers. Do not quote "30 days" in questionnaire answers; quote the current Learn page wording at time of writing. | https://learn.microsoft.com/en-us/answers/questions/2156579/azure-openai-data-management-and-abuse-monitoring ; https://learn.microsoft.com/en-us/answers/questions/5738671/how-can-i-get-a-zero-data-retention-agreement-so-i |
| 14 | Power Query / Power BI connector certification registration is "currently on hold" | confirmed (nuance) | The exact sentence appears on Microsoft's Data Factory Connector Certification page. Context the notes omit: Microsoft decommissioned the Connector Certification Portal on January 15, 2025 and says it will lead new connector development itself, so this is a strategic shift rather than a temporary pause; the recommendation to use standard connectors (Snowflake/Postgres/OData) stands. | https://learn.microsoft.com/en-za/power-query/connectorcertification ; https://learn.microsoft.com/en-us/power-platform/important-changes-coming |

Additional spot checks (not counted above): LaunchDarkly Foundation $10/service connection and $8.33 per 1,000 MAU billed yearly — confirmed at https://launchdarkly.com/pricing/ (September 2025 archive showed $12/$10, so the notes' current figures are right). Keycloak SCIM promoted to supported in 26.8.0 (released October 2026, scim-api enabled by default) — confirmed at https://www.keycloak.org/2026/10/keycloak-2680-released ; 26.8.3 and 26.8.4 changed SCIM list/PATCH behaviour. Snowflake reader-account default limit 75 — confirmed at https://docs.snowflake.com/en/user-guide/data-sharing-reader-create . Lago "conflict" — not actually a conflict: getlago.com/pricing lists Launch (0.7% of billings plus $20 per million events after one-time free allowances), Scale ($12,000/yr minimum, Lago Cloud only, rates from 0.6%) and Enterprise/Premium as a custom quote; the docs page simply says the Premium price is not published ( https://getlago.com/pricing ; https://getlago.com/docs/faq/pricing ). HECVAT 4 "launched January 2025" — needs nuance: EDUCAUSE planned January but its own "HECVAT 4 is here" article is dated February 10, 2025, and the current download is version 4.1.6 ( https://er.educause.edu/articles/2025/2/hecvat-4-better-than-ever ).

### Claims to treat with caution

- **Vendor marketing presented as fact.** Nuon's "DIY BYOC costs 10x / $1.5M+ over 3 years" (nuon.co/product) is unsupported marketing and should not appear in any budget or deck. Stigg's Pro/BYOC prices come only from Stigg's own comparison blogs (which also carry 2027 dates); the stigg.io/pricing page was not returned. Vanta's "4-6 months realistic" and Drata's "6-15 months" SOC 2 timelines are platform-vendor estimates with an incentive to sound fast. Pen-test price bands ($5k-$30k) and SOC 2 auditor fees ($12k-$20k) come from pen-test vendors and compliance-platform blogs, not from auditor quotes. "ISO 42001 is becoming a procurement requirement" rests on compliance-vendor blogs, with no survey behind it.
- **Third-party prices that no vendor page supports.** Vanta and Drata platform prices, Unleash cloud ($75/seat), Flagsmith tiers, Chargebee Flow, Maxio Grow, Merge ($650/mo), Workato/Tray.ai ranges, Auth0 per-connection pricing, Schematic tiers, and Replicated "$3,000". Treat all as placeholders; the notes already label most of them "third-party", and the report should keep that label.
- **Competitor-authored comparisons.** Auth0 free-tier details come from Clerk articles; Keycloak limitations come partly from a WorkOS post; Schematic's "edge on billing scope" comes from a Stigg page. Each is directionally useful but should be cited as the competitor's view.
- **Dates that may already be stale.** Clerk Directory Sync becomes billable January 1, 2027 (days after this pass). CAIQ v4 is no longer accepted for new STAR submissions (since March 2026). The "30 days" Azure OpenAI retention wording appears to have been removed in late 2024. The Metronome close date "January 14, 2026" rests on secondary sources.
- **Claims carrying no URL.** The inference paragraphs (KQ1-KQ7 "Inferences", "Implications for Land Logic", "Open questions") contain the segment-to-tier mapping, the "SOC 2 Type I at month 3-4, Type II at month 9-12" plan and the "$7.5k-$15k platform + $12k-$20k auditor + $5k-$15k pen test" budget; these are the researcher's synthesis, not sourced facts, and should be presented as recommendations. The statement that cell-aware deployment and IaC stamps "do not slow the SaaS" is acknowledged in the notes as an inference with no benchmark.
- **Vendor lock-in risk not captured as a price.** Metronome is now inside Stripe and Orb inside Adyen; both were independent when most of the cited comparison blogs were written, so pricing and roadmap statements for either should be re-read as acquirer policy.
