# 06. AI-centric UX for non-technical and older real estate professionals

Research notes for Land Logic kickoff. Compiled 2026-12-27 from web search results (search-result page content; most full pages could not be fetched in this environment, so quotes are taken from the indexed page text returned by search). Sources are 2025-2026 unless flagged as older. Items marked **unverified** could not be confirmed from a primary source.

## Summary

The evidence says Land Logic's "natural language for older brokers" bet is sound but must not be a chat-only bet. Pew's February 2026 survey finds only 23% of Americans 65+ ever use AI chatbots (42% of 50-64) and only 6% of 65+ feel very confident using them; non-users mostly cite disinterest (60% major reason), privacy (54%) and accuracy (45%), not inability. Yet professional adoption in the target vertical is moving fast: NAR's September 2026 survey shows 23% of Realtors use AI daily and 25% weekly, and JLL reports 41% of its addressable staff using proprietary AI tools daily. The UX literature (Microsoft HAX, Google PAIR, Apple HIG, NN/g, Shape of AI) converges on the same prescriptions: make clear what the system can do, offer redundant entry points (type or tap), show provenance and uncertainty, require approval before consequential actions, keep outputs editable, and treat the AI as complementary with a working non-AI path. Peers in real estate and GIS (Esri AI assistants, Placer.ai Pi, Procore Assist and Agent Builder, Autodesk Assistant, Dealpath AI Studio, CoStar Homes AI) ship exactly this shape, mostly as beta or preview with explicit "may be inaccurate" caveats and human-in-the-loop controls. Natural language to GIS is good on simple tasks (roughly 80-97% validity on curated benchmarks) but weakest on exactly Land Logic's core query type, multi-constraint site selection, so the product should compile language into inspectable, editable structured filters rather than free SQL. Accessibility is a legal and commercial requirement: WCAG 2.2 AA (24x24 px targets, no drag-only gestures, visible focus) is the practical bar, ADA Title III suits hit 5,114 in 2025, and NN/g measures 65+ users as 43% slower, which argues for larger type, fewer steps and generous templates.

## Findings

### Q1. What research says about older adults and professionals adopting chat and voice assistants

**Takeaway.** Older adults use chatbots far less than younger adults and the gap is driven by lack of perceived need, privacy and accuracy worries more than by skill; when they do adopt, they want natural language, personalization, explanations tuned to context and full control. Professional (work) adoption is rising faster than consumer adoption in the same age bands.

Cited findings:
- Pew (survey fielded Feb 17-23, 2026, published June 17, 2026): 23% of U.S. adults 65+ "ever use" AI chatbots vs 42% of ages 50-64 and 66% of ages 18-29; about 63% of under-50s use them. [Pew chart](https://www.pewresearch.org/chart/adults-under-50-are-most-likely-to-use-chatbots-but-use-is-rising-across-age-groups/); [Pew age report](https://www.pewresearch.org/internet/2026/06/17/how-opinions-and-use-of-ai-differ-by-age/)
- Same Pew report: 65+ ever-use rose from 12% (2024) to 23% (2026); only 7% of 65+ use chatbots daily vs 24% of all adults; only 6% of 65+ are "extremely or very confident" using chatbots; roughly one in five 65+ has heard "a lot" about them; ChatGPT reaches 19% of 65+, Gemini and Copilot about 10-11% each. [Pew](https://www.pewresearch.org/internet/2026/06/17/how-opinions-and-use-of-ai-differ-by-age/)
- Pew on non-users (Oct 9, 2026 short read, same 2026 survey): 60% of non-users say "not interested" is a major reason (83% major or minor); 54% cite worries about how personal information is used; 45% say they do not trust chatbots to be accurate; 29% say not knowing how to use them is a major reason (55% major or minor); only 3% cite fear of judgment as major. Most non-users do not expect to start; only 5% think it highly likely they will use one in the next year. [Pew](https://www.pewresearch.org/short-reads/2026/10/09/why-dont-some-people-use-chatbots/); [Pew chart](https://www.pewresearch.org/chart/lack-of-interest-concerns-around-privacy-and-accuracy-are-common-reasons-why-people-dont-use-chatbots/)
- Pew workers survey (Feb 2025): among workers who never used AI chatbots for work, 36% say a major reason is there is no use for them in their job, 22% disinterest, 10% not knowing how. [Pew](https://www.pewresearch.org/social-trends/2025/02/25/workers-experience-with-ai-chatbots-in-their-jobs/)
- Pew (Dec 7, 2026): older chatbot news consumers are least likely to say they see inaccurate information but also least likely to say it is easy to tell what is true. [Pew](https://www.pewresearch.org/short-reads/2026/12/07/the-share-of-americans-who-get-news-from-ai-chatbots-has-ticked-up-since-2025/)
- AARP (survey Jan 2025; 1,661 adults incl. 1,148 age 50+): mixed attitudes toward AI; limited tech experience increased distrust; AARP says trust concerns must be addressed before widespread adoption among older adults. [AARP](https://www.aarp.org/pri/topics/technology/internet-media-devices/artificial-intelligence-survey/)
- AARP older-worker survey (Feb-Mar 2025): top AI use among workers 50+ is finding information (56% in 2025 vs 48% in 2024); 61% say AI would replace workers. [AARP](https://www.aarp.org/pri/topics/work-finances-retirement/employers-workforce/workforce-trends-older-adults-artificial-intelligence/)
- AARP data story (Jan 2026): eight in ten adults 50+ report having used some form of AI, though most self-rate as beginner or intermediate. [AARP](https://datastories.aarp.org/2026/navigating-the-world-of-ai/)
- University of Michigan National Poll on Healthy Aging (Feb 2025, adults 50+): over half of older adults have used AI technologies; characterized as a "wary welcome". [U-M](https://ihpi.umich.edu/national-poll-healthy-aging/national-findings/how-older-adults-use-and-think-about-ai)
- NAR 2025 Realtors Technology Survey (released Sept 18, 2025; 1,241 usable responses from a random sample of 49,233): 20% of Realtors use AI daily, 22% weekly, 27% a few times a month, 32% have not used AI in their business; 46% use AI-generated content; eSignature 79%, social media 75%. [NAR](https://www.nar.realtor/newsroom/realtors-embrace-ai-digital-tools-to-enhance-client-service-nar-survey-finds); [report PDF](https://cms.nar.realtor/sites/default/files/2025-09/2025-realtors-technology-survey-report-09-18-2025.pdf)
- NAR 2026 survey (Sept 2026): 23% daily and 25% weekly AI use; top use case is writing listing descriptions (75% of AI users). [NAR research page](https://nar.realtor/research-and-statistics/research-reports/realtor-technology-survey)
- Systematic review of 72 papers on conversational agents for older adults' health (arXiv, 2025): generally low acceptance driven by unstable effects, perceived threats to independence and privacy; older adults "expect CAs to be able to support multiple functions, to communicate using natural language, to be personalized, and to allow users full control." [arXiv 2503.23153](https://arxiv.org/abs/2503.23153)
- Georgia Tech speed-dating study with 23 older adults (arXiv 2510.06697, 2025): preferences for AI explanations depend heavily on context; trust is tied to explainability. [arXiv](https://arxiv.org/html/2510.06697v1)
- University of Melbourne voice vs touchscreen study: voice interfaces were efficient and easy but offered less control over information sources participants were prepared to trust. [Melbourne](https://minerva-access.unimelb.edu.au/server/api/core/bitstreams/77d13f81-9b7f-45c8-95fa-318b418b7201/content)
- University of Kent fintech chatbot work: older adults risk marginalization if chatbots are not designed around their needs and preferences. [Kent](https://kar.kent.ac.uk/id/document/3511067)
- NN/g senior UX report (3rd edition, 87 guidelines, three research rounds over 19 years with users 65-89): users 65+ are 43% slower on websites than users 21-55; mobile text often too small and lightly colored for older adults. Publication date of the 3rd edition not shown in results. [NN/g report](https://www.nngroup.com/reports/senior-citizens-on-the-web/); [NN/g article](https://www.nngroup.com/articles/usability-seniors-improvements/)
- Speech recognition for older voices: CHI 2026 study of 83 older adults (cognitively normal, MCI, dementia) reading Alexa commands found speaker intensity, voice quality and pause ratio predicted ASR accuracy; background literature says ASR accuracy is often lower for older adults than college-age and middle-age adults. [arXiv 2602.23436](https://arxiv.org/abs/2602.23436). A 2025 Dutch study found generic Whisper-class models generalized well without fine-tuning but had "some cases with high WER due to hallucinations." [arXiv 2508.08684](https://arxiv.org/abs/2508.08684v1). A Berkeley MIDS student project (not peer reviewed) reports WER on CommonVoice 60+ cut from 21.5% to 9.9% with age-adapted Whisper. [Berkeley](https://www.ischool.berkeley.edu/projects/2025/agevoice-evaluating-voice-ai-aging-place)

Inferences:
- For Land Logic's buyers (brokers and development staff, many over 50), the barrier is less "can't type a sentence" than "why should I, and can I trust it". Design effort should go to demonstrating relevance on the first task and to visible accuracy/provenance, not to teaching chat mechanics.
- Voice should be an optional input, not the primary path: it is efficient but older users report less control over sources, and ASR error rates for older voices remain measurably higher.

Gaps:
- No 2025-2026 study found that specifically measures older commercial real estate professionals using AI assistants; NAR covers mostly residential agents and did not surface a median member age in these results.
- No peer-reviewed study found on error recovery behavior of older adults with LLM chatbots in a work context.

### Q2. Recommended interaction patterns for AI products

**Takeaway.** Four mature guideline sets (Microsoft HAX, Google PAIR, Apple HIG, NN/g) plus the Shape of AI pattern library agree on: set expectations up front, give suggested prompts and visible buttons alongside free text, show provenance and uncertainty, ask before consequential actions, make everything editable and reversible, and give users controls and feedback loops. Pure chat scroll is a known usability weakness; "chat plus canvas" and generative UI elements (checkboxes, buttons inside chat) measurably speed input.

Cited findings:
- Microsoft HAX: 18 Guidelines for Human-AI Interaction (CHI 2019, so older material), validated with 49 practitioners against 20 AI products; grouped by when they apply: initially, during interaction, when the AI is wrong, over time. Guideline 1: "Make clear what the system can do." Companion HAX Workbook, Design Library (patterns and examples) and HAX Playbook for exploring failure scenarios (CHI 2021). [Microsoft Research](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/); [HAX Toolkit](https://www.microsoft.com/en-us/haxtoolkit/about/); [HAX pattern library](https://www.microsoft.com/en-us/haxtoolkit/library/pattern/)
- Microsoft Design, agent UX principles: "embrace uncertainty but establish trust"; transparency, control and consistency are foundational; users should be able to see and control the actions an agent takes via dashboards, settings or log-type UX. [Microsoft Design](https://microsoft.design/articles/ux-design-for-agents/)
- Google PAIR People + AI Guidebook (2nd edition 2021, 23 design patterns): the goal is calibrated trust, "for the user to trust it in some situations, but to double-check it when needed"; "indicating that a prediction could be wrong may cause the user to trust that particular output at an appropriate level"; Feedback + Control chapter treats user feedback as how the system keeps improving. [PAIR Explainability + Trust](https://pair.withgoogle.com/chapter/People%20+%20AI%20Guidebook%20-%20Explainability%20+%20Trust.pdf); [PAIR codelab](https://codelabs.developers.google.com/codelabs/pair-guidebook)
- Apple HIG, Generative AI: disclose that generated content may contain errors; "ensure a great experience even when generative features aren't available or people opt not to use them"; recent update added guidance on letting people refine results and give feedback during generation. Machine Learning page: decide whether ML is complementary (app works without it) or a critical dependency. [Apple HIG Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai.md); [Apple HIG Machine Learning](https://developer.apple.com/design/human-interface-guidelines/machine-learning.md)
- NN/g, Qwen agent study (6 participants, ages 18-45): participants first looked for a familiar food-delivery section instead of typing; people see chatbots as question-answering tools rather than transaction tools; recommended fix is redundant entry points (type or tap a visible button). [NN/g](https://nngroup.com/articles/designing-ai-agents/)
- NN/g, ChatGPT Agent first impressions (2025): the agent "could successfully book a restaurant reservation, but the process was slow and error-prone." [NN/g author page](https://www.nngroup.com/articles/author/jakob-nielsen/)
- NN/g, GenUI in real life: real-time AI-generated UI elements such as checkboxes and buttons inside chat (Google AI Mode hotel checkboxes, Claude interactive forms) "make giving details substantially faster and easier." [NN/g](https://nngroup.com/articles/genui-buttons-and-checkboxes/)
- NN/g, Accordion Editing and Apple Picking: the endlessly scrolling chat window "offers poor support for iterative editing"; users refine via repeated prompts and scroll back to compare versions; proposes direct editing and point-to-select. [NN/g](https://www.nngroup.com/articles/accordion-editing-apple-picking/)
- NN/g, Prompt controls: novel icons for unfamiliar AI features leave people unable to guess what buttons do; use standard icons and clear labels. [NN/g](https://www.nngroup.com/articles/prompt-controls-genai/)
- NN/g also publishes "The 6 Types of Conversations with Generative AI" and "Response Outlining" as pattern references. [NN/g conversation types](https://www.nngroup.com/articles/AI-conversation-types/); [NN/g response outlining](https://www.nngroup.com/articles/response-outlining/)
- Shape of AI (Emily Campbell): living pattern library organized into identifiers (where AI is present), wayfinders (guide users to value), prompts, inputs (synthesis, token layering) and trust builders (caveats, etc.); CC-BY-NC-SA. [Shape of AI trust builders](https://shapeof.ai/pattern-types/trust-builders); [wayfinders](https://www.shapeof.ai/pattern-types/wayfinders); [inputs](https://www.shapeof.ai/pattern-types/inputs)
- IBM "Design Principles for Generative AI Applications" (CHI 2024, six principles incl. design responsibly, for mental models, for appropriate trust and reliance, for generative variability, for co-creation, for imperfection). Older (2024) but widely cited. [arXiv 2401.14484](https://arxiv.org/html/2401.14484v1)
- Anthropic, agent guidance: agents can pause for human input at defined checkpoints or blockers; set stopping conditions such as iteration caps; "Plan Mode" presents the whole plan for review and approval before execution to avoid per-action approval fatigue; per-action permissions can be "always allow, need approval, or block"; on complex tasks the model's own check-in rate roughly doubles while user interruptions rise only slightly. [Anthropic building effective agents](https://www.anthropic.com/research/building-effective-agents); [Anthropic trustworthy agents](https://www.anthropic.com/research/trustworthy-agents); [Anthropic framework](https://www.anthropic.com/news/our-framework-for-developing-safe-and-trustworthy-agents)

Inferences:
- The right default for Land Logic is a hybrid: a persistent map/project canvas with a conversational side panel, where the assistant renders structured controls (filters, checkboxes, confirm cards) instead of relying on prose, and where every assistant output is a first-class editable object (filter set, shortlist, package, schedule).
- "Suggested prompts" should be task-shaped for brokers ("Find sites for a grocery anchor in Union County", "Build a package for the bank client") and visible as buttons; free text is the escape hatch, not the only door.

Gaps:
- No controlled study found that compares chat-only vs chat-plus-canvas task success for older professional users specifically; NN/g evidence is qualitative and small-sample.

### Q3. How real estate, construction and GIS vendors ship AI today, and what adoption looks like

**Takeaway.** Every major peer now ships a conversational assistant, nearly all built on third-party LLMs, most in beta or preview with explicit accuracy disclaimers and admin controls; adoption numbers are almost entirely vendor self-reported. The emerging pattern is "assistant plus agent builder plus MCP/API exposure", not a chatbot alone.

Cited findings:
- JLL: JLL Falcon launched Oct 29, 2024; predecessor JLL GPT had been used by more than 47,000 JLL professionals; Falcon described as built on nearly two petabytes of proprietary data; Q3 2025 earnings call: more than 41% of addressable population uses proprietary AI tools daily, up from 35% weekly adoption earlier in 2025; client-facing JLL Property Assistant (May 2025) and Prism AI (Aug 13, 2025) run on Falcon. Self-reported. [JLL newsroom](https://www.jll.com/en-us/newsroom/jll-falcon-kicks-off-new-era-of-ai-powered-cre-innovation); [Yahoo Finance on Q3 2025](https://finance.yahoo.com/news/jll-posts-10-revenue-gains-114919303.html); [JLL Property Assistant](https://www.jll.com/en-ch/newsroom/jll-continues-to-revolutionize-ai-applications-with-jll-property-assistant)
- CBRE Ellis AI: platform for "persona-based AI digital assistants" (research assistant that sifts content and drafts reports; sales assistant for lead generation and trend spotting). Promotional. [CBRE](https://www.cbre.com/insights/articles/everyone-can-have-a-digital-assistant-with-ellis-ai)
- CoStar: launched Homes AI on Homes.com Feb 17, 2026 on Microsoft Azure OpenAI; data "remains entirely within the Homes.com proprietary ecosystem"; plans to extend to Apartments.com and LoopNet; CoStar confirmed layoffs amid an AI push (Feb 2026); a vendor roundup (lower confidence) says CoStar's July 2026 terms restrict outside AI tools without written permission. [RISMedia](https://www.rismedia.com/2026/02/17/costar-launches-ai-experience-refining-future-home-shopping/); [Real Estate News](https://www.realestatenews.com/2026/02/19/costar-confirms-layoffs-following-investor-criticism-ai-push); [Pacific Software Ventures roundup, lower confidence](https://pacificsoftwareventures.com/best-ai-tools-for-commercial-real-estate)
- Cherre: RealPage announced completed acquisition of Cherre on July 14, 2026 (per vendor roundup, **unverified** against a RealPage primary source); Cherre site lists "Agent STUDIO" and AI Agents. [Pacific Software Ventures](https://pacificsoftwareventures.com/commercial-real-estate-intelligence-platforms)
- Placer.ai: "Placer Intelligence (Pi)" natural-language assistant; Pi MCP server (URL https://pi.placer.ai/mcp, Streamable HTTP, OAuth 2.0) lets Claude, ChatGPT, VS Code and other AI apps ask location questions; scope is location questions only; questions up to 8,000 characters, 3 concurrent analyses per account, 10-minute max run, typical analysis 1-5 minutes; analyses consume Pi credits; Pi does not remember earlier wording so follow-ups must be written in full; embeddable Pi Panel widget; Placer states it does not build its own LLMs. [Placer docs: Pi MCP](https://docs.placer.ai/page/placer-mcp); [Placer site selection](https://www.placer.ai/site-selection-analytics); [Placer responsible AI](https://www.placer.ai/anchor/articles/new-technology-same-commitment-our-responsible-ai-principles)
- Esri ArcGIS: AI assistants rolled out 2025-2026 across Business Analyst, Survey123, StoryMaps, Arcade, Hub, Pro, Microsoft Teams; most in beta or preview, a few GA (sources disagree on which); Item Details assistant is the only assistant in ArcGIS Enterprise 12.0; Feb 2026 release added a role-based privilege so admins control who can use assistants; Nov 2025: assistants consume no ArcGIS Online credits while in beta/preview and pricing "is still not settled", with Esri's stated intent to include assistants with existing user type licenses; partnerships with Microsoft Azure OpenAI (July 2025) and AWS (Oct 2025). [Esri blog Oct 2025](https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-october-2025); [Esri blog Feb 2026](https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-february-2026); [NSGIC Nov 2025 Q&A](https://nsgic.org/wp-content/uploads/2025/11/2025-11-18-AI-in-ArcGIS-update-QA.txt); [ArcNews](https://www.esri.com/about/newsroom/arcnews/ai-assistants-in-arcgis-provide-practical-help-and-give-useful-results); [Esri-Microsoft](https://www.esri.com/about/newsroom/announcements/esri-collaborates-with-microsoft-to-bring-arcgis-users-new-ai-enhancements)
- Esri Business Analyst assistant: help page warns AI suggestions "can be misleading or inaccurate" and asks users to apply judgment; recommends workflows, data, infographic reports and tips, which can be run as web app workflows and then refined; evaluated against a custom BA-specific benchmark; provenance tracing listed as "in progress" for GA on the later model card; English only; enterprise beta "not yet feature complete"; ArcGIS Pro assistant 3.7 beta says narrowing enabled actions yields faster, more accurate responses. [Esri doc](https://doc.esri.com/en/arcgis-business-analyst/latest/web/use-business-analyst-assistant.html); [BA assistant model card v1.2](https://content.esri.com/resources/enterprisegis/card_ba_assistant.pdf); [Pro assistant 3.7 beta](https://www.esri.com/arcgis-blog/products/arcgis-pro/announcements/try-the-arcgis-pro-assistant-3-7-beta-and-get-more-done-in-arcgis-pro)
- Procore: Copilot announced Sept 2023 (beta), Procore AI with Agents/Insights/Copilot announced Nov 20, 2024; Copilot renamed Procore Assist; at Groundbreak Oct 15, 2025 Agent Builder entered open beta for all customers (create agents from natural-language prompts), with pre-built agents such as RFI Creation Agent and Assist on mobile, tied to the Procore Helix intelligence layer. [Procore press](https://www.procore.com/press/procore-launches-procore-ai-with-new-agents-to-boost-construction-management-efficiency); [Groundbreak 2025](https://www.procore.com/press/procore-advances-the-future-of-construction-with-new-ai-innovations); [Procore blog](https://www.procore.com/blog/inside-procores-2025-innovation-summit-and-the-future-of-connected-construction)
- Autodesk: at AU 2025 (Nashville, Sept 2025) Construction Cloud folded into Forma, "an AI-native industry cloud"; Autodesk Assistant for construction workflows in Forma taken out of beta, powered by a construction data model and ontology; AU 2026 announced three new agentic capabilities and a "Project Intelligence" concept. [Autodesk news](https://adsknews.autodesk.com/en/news/how-autodesk-is-unlocking-capacity-and-delivering-the-future/); [Autodesk blog](https://www.autodesk.com/blogs/construction/meet-autodesk-assistant-ai-native-intelligence-in-forma/); [ENR](https://www.enr.com/articles/61362-autodesk-folds-construction-cloud-into-forma-will-release-geometry-based-ai-assistants); [AU 2026](https://www.autodesk.com/blogs/construction/autodesk-university-2026-forma-product-highlights-across-the-construction-lifecycle/)
- Northspyre: "Northspyre AI" launched March 5, 2024 (scope-gap detection in bids, vendor recommendations); Enterprise Edition Jan 14, 2025 bundling generative AI and automation; 2025 year-in-review and a new "Northspyre Deal" product (Jan 2026). [BusinessWire 2024](https://www.businesswire.com/news/home/20240305365651/en); [BusinessWire Jan 2025](https://www.businesswire.com/news/home/20250114675179/en); [BusinessWire Jan 2026](https://www.businesswire.com/news/home/20260122366462/en)
- Dealpath: Dealpath AI Studio launched Oct 14, 2025 for deal sourcing, screening and decision-making for institutional investors. [BusinessWire](https://businesswire.com/news/home/20251014487511/en/Dealpath-Introduces-AI-Studio-to-Power-the-Next-Generation-of-Data-Driven-Investment)
- Analyst/industry context: proptech firms building AI tools drew $16.7 billion of investment "last year", a nearly 68% jump (Center for Real Estate Technology & Innovation, via ICSC; year not stated in snippet); ICSC reports brokers use general tools such as ChatGPT, Claude, Gemini, Perplexity. [ICSC](https://www.icsc.com/news-and-views/icsc-exchange/how-brokers-are-engaging-ai-assistants)

Inferences:
- Nobody in this peer set has a GA, fully trusted natural-language site-selection agent; the space is open for a product that is honest about uncertainty and makes verification cheap.
- Exposing Land Logic's own capabilities as an MCP server (as Placer.ai does) is a low-cost way to meet segment 2 and 3 customers where they already work (Copilot, Claude, ChatGPT) and supports the "export to any infrastructure" promise.

Gaps:
- No independent adoption or satisfaction data for any of these assistants; all numbers are vendor-reported.
- Cherre acquisition and CoStar's AI terms-of-service claim rest on a single secondary source.

### Q4. State of natural language to GIS

**Takeaway.** LLMs now generate valid spatial code or PostGIS SQL for simple, well-specified tasks at 80-97% on curated benchmarks, but every benchmark author reports that the hard cases are multi-constraint spatial reasoning and site selection, which is exactly Land Logic's canonical query. Reliable products constrain the problem (tool catalogs, schema retrieval, function-calling, narrowed action sets) and keep a human verifying.

Cited findings:
- GeoSQL-Eval / GeoSQL-Bench (arXiv 2509.25264, Sept-Oct 2025): end-to-end automated evaluation for PostGIS query generation; three task types (conceptual understanding, syntax-level SQL generation, schema retrieval); 14,178 instances, 340 PostGIS functions, 82 thematic databases. [arXiv](https://arxiv.org/abs/2509.25264)
- Multi-agent spatial text-to-SQL with SpatialQueryQA (arXiv 2510.21045, Oct 2025): multi-agent LLM pipeline for PostGIS, benchmark spanning multiple geometry types, predicates and three complexity levels. [arXiv](https://arxiv.org/abs/2510.21045?context=cs)
- FloodSQL-Bench (arXiv 2512.12084, Dec 2025): retrieval-augmented, geospatially grounded text-to-SQL for flood-risk analytics; includes spatial-join query types; scores polygon-heavy queries by embedding similarity rather than execution because naive spatial operators run too slowly. [arXiv](https://arxiv.org/pdf/2512.12084)
- GeoAnalystBench (arXiv 2509.05881, Sept 2025): 50 Python tasks validated by GIS experts; proprietary models beat open models; GPT-4o-mini about 95% validity with CodeBLEU 0.39; smaller open models trailed; "tasks requiring deeper spatial reasoning, such as spatial relationship detection or optimal site selection, remain the most challenging across all models." [arXiv](https://arxiv.org/abs/2509.05881v1)
- GIS Copilot (QGIS-embedded LLM agent, Penn State): 86% success on 110 tasks per a 2026 arXiv summary. [PSU](https://pure.psu.edu/en/publications/gis-copilot-towards-an-autonomous-gis-agent-for-spatial-analysis/); [arXiv 2603.26845](https://arxiv.org/html/2603.26845v1)
- GeoJSON Agents (arXiv 2509.08863): code-generation agent 97.14% vs function-calling agent 85.71% on a small task set. [arXiv](https://arxiv.org/pdf/2509.08863)
- LLM-Geo / Autonomous GIS (Li and Ning, 2023, older): GPT-4 generated and executed spatial analysis code with roughly 80% success. Cited in [arXiv 2603.26845](https://arxiv.org/html/2603.26845v1)
- GeoGPT (2023, older): LangChain agent calling predefined GIS tools; a 2026 review notes it "relies on predefined GIS tools which limit its flexibility" for novel tasks. [arXiv 2307.07930](https://arxiv.org/pdf/2307.07930); [IJDE 2026](https://www.tandfonline.com/doi/10.1080/17538947.2026.2633849)
- GISclaw (March 2026): open-source agent on the Python geospatial stack (no ArcPy/QGIS); reports up to 96% task success across 600 runs and 97% mean success on GeoAnalystBench; a different architecture, not comparable to baseline LLM numbers. [arXiv 2603.26845](https://arxiv.org/html/2603.26845)
- GeoCodeBench (arXiv 2612.12374, Dec 2026): real-world geospatial code generation benchmark. [arXiv](https://arxiv.org/pdf/2612.12374)
- Review finding: LLMs exceed 80% on foundational geographic and GIS-concept tasks but "still struggle substantially on more complex spatial and operational tasks." [IJDE 2026](https://www.tandfonline.com/doi/10.1080/17538947.2026.2633849)
- Esri's own assistants do not generate free SQL for end users; they recommend workflows and data and warn results may be inaccurate (see Q3). [Esri doc](https://doc.esri.com/en/arcgis-business-analyst/latest/web/use-business-analyst-assistant.html)

Inferences:
- For "find 2 to 4 acre parcels zoned commercial within a mile of this intersection with over 20,000 vehicles a day", the failure modes the literature predicts are: wrong zoning code vocabulary per county, unit and CRS errors in buffers, ambiguous "intersection" geocoding, joining AADT segments to parcels, and silent omission of a constraint. The safest architecture is NL to a typed, inspectable query spec (parcel size range, zoning class list, buffer geometry, traffic threshold, data vintage) that the UI shows as editable chips and that compiles deterministically to PostGIS or ArcGIS queries, with a count preview before running.
- Build an internal benchmark of 50-200 real broker questions (NC counties first) in the style of GeoAnalystBench/GeoSQL-Bench and track pass rates per release.

Gaps:
- No benchmark found that uses U.S. parcel, zoning and AADT data specifically; no public accuracy data for Esri's or any vendor's NL-to-map features.

### Q5. Running multi-step agent jobs while keeping an older user in control

**Takeaway.** Practitioner and vendor guidance converges: approve the plan once rather than every step, gate only consequential or irreversible actions, pause at planned checkpoints with intermediate artefacts, show rationale/evidence/confidence at each review, prefer reversible actions and cancellation windows, keep an audit trail, and use durable execution so paused jobs survive restarts.

Cited findings:
- Anthropic: agents pause for human input at checkpoints or blockers; stopping conditions (iteration caps); Plan Mode shows the full plan for review/edit/approval before execution and exists to avoid per-action approval prompts; per-action permission levels (always allow / need approval / block); deterministic safeguards such as retry logic and regular checkpoints; invest in agent-computer interfaces as much as human ones; improving tool descriptions cut task completion time 40% in Anthropic's research system. [Anthropic](https://www.anthropic.com/research/building-effective-agents); [Anthropic multi-agent](https://www.anthropic.com/research/multi-agent-research-system); [Anthropic trustworthy agents](https://www.anthropic.com/research/trustworthy-agents)
- Practitioner guidance: approvals halt "right before a concrete, consequential action" while checkpoints "pause a workflow at a planned staging point"; reviewers should see "rationale, evidence, and confidence markers then approve / edit / reject"; "not every action performed by an AI agent needs human approval"; "approval gates reduce risk, but they do not eliminate errors"; prefer cancellation windows over pre-approval; record "who (whether a human or agent) approved what, when, and what context they had." [DEV: HITL patterns](https://dev.to/omnithium/human-in-the-loop-patterns-for-high-stakes-ai-agent-decisions-1fg6); [Analytics Vidhya, LangGraph checkpoints](https://www.analyticsvidhya.com/blog/2026/10/human-in-the-loop-ai-agent-langgraph/); [Airtable](https://www.airtable.com/articles/human-in-the-loop-ai-agents); [DZone](https://dzone.com/articles/human-in-the-loop-approval-enterprise-ai-agents)
- Durable execution: back approvals with an engine such as Temporal "so the paused workflow survives process restarts and deploys." [DEV: implementing HITL](https://dev.to/pinnasys/how-to-implement-human-in-the-loop-controls-for-ai-agents-58ol)
- AWS re:Invent 2025: begin "with maximum human involvement and reducing it only as the system earns that trust through observed, consistent behavior in production." [AWS re:Post](https://repost.aws/articles/ARoAKFARXvRBOam8zeOs1ZbA/re-invent-2025-implementing-human-in-the-loop-controls-for-multi-agent-ai-systems)
- Regulatory backdrop: EU AI Act Article 14 requires high-risk AI systems be designed for effective human oversight (international, instructive only). [Level Up](https://levelup.gitconnected.com/beyond-approval-designing-human-in-the-loop-control-for-agentic-ai-7b97834bd5ba)
- Microsoft Design: users should be able to see and control agent actions via dashboards, settings or log-type UX. [Microsoft Design](https://microsoft.design/articles/ux-design-for-agents/)
- Plan-then-execute user study (arXiv 2502.01390, 2025): defines calibrated trust as whether users' trust matched the agent's actual execution quality; measured plan quality and NASA-TLX workload. [arXiv](https://arxiv.org/pdf/2502.01390)
- Placer.ai's Pi runs 1-5 minute analyses with a 10-minute cap and 3 concurrent jobs, returning a link to the full analysis: a concrete example of long-running job UX in location intelligence. [Placer docs](https://docs.placer.ai/page/placer-mcp)

Inferences:
- Land Logic jobs (search, screen, package, schedule) map cleanly to: (1) plan card the user approves once in plain language; (2) progress with named stages and running counts ("412 parcels found, 38 pass zoning, 11 pass traffic"); (3) checkpoint artefacts (shortlist table, map, draft package PDF) the user can edit; (4) approval only for external or irreversible actions (sending to a client, submitting a permit request, changing a schedule shared with others); (5) an activity log per project.
- Older users benefit from fewer, richer checkpoints rather than many small confirmations (approval fatigue), and from always-available "stop and show me what you have so far."

Gaps:
- Most sources are vendor or practitioner blogs; no peer-reviewed study found on checkpoint frequency vs satisfaction for older users.

### Q6. Accessibility requirements and implications for a map-heavy app

**Takeaway.** WCAG 2.2 AA is the practical target (WCAG 2.1 AA is the legal standard DOJ adopted for Title II; Title III has no codified standard but litigation volume is high). The 2.2 additions, dragging alternatives, 24x24 px targets, focus not obscured and accessible authentication, bite directly on map UIs.

Cited findings:
- WCAG 2.2 (W3C Recommendation Oct 5, 2023) adds nine success criteria and removes 4.1.1 Parsing. 2.5.7 Dragging Movements (AA): "All functionality that uses a dragging movement for operation can be achieved by a single pointer without dragging" unless essential. 2.5.8 Target Size (Minimum) (AA): 24x24 CSS px minimum with spacing exception (a 24 px circle around each undersized target must not hit another). 2.4.11 Focus Not Obscured (Minimum) (AA). 3.3.8 Accessible Authentication (Minimum) (AA): no cognitive function test unless an alternative or assistance exists; password managers and copy-paste satisfy it. 2.4.13 Focus Appearance is AAA. [W3C What's New](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/); [WCAG 2.2 TR](https://www.w3.org/TR/WCAG22/); [Quickref](https://www.w3.org/WAI/WCAG22/quickref/)
- Map-specific best practice (third-party, not a standard): all map interactions available by mouse or touch must be operable by keyboard including pan and zoom; map text 4.5:1 contrast, UI controls 3:1; text labels for color-coded elements; legend with text. [Maps Accessibility Best Practices](https://mgifford.github.io/ACCESSIBILITY.md/examples/MAPS_ACCESSIBILITY_BEST_PRACTICES.html); state GIS guidance: [Minnesota MnGeo](https://mn.gov/mngeo/gis-data-and-maps/accessibility.jsp)
- ADA Title II (state and local government): DOJ Interim Final Rule April 20, 2026 extended deadlines one year; entities serving 50,000+ now April 26, 2027 (was April 24, 2026); smaller entities and special districts April 26, 2028; technical standard remains WCAG 2.1 AA; comments through June 22, 2026. [Federal Register](https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm); [UNC School of Government](https://www.sog.unc.edu/blogs/coates-canons/deadlines-comply-ada-web-accessibility-requirements-extended-one-year); [NC Digital Commons](https://digitalcommons.nc.gov/news/events/title-ii-ada-digital-accessibility-compliance-deadline)
- ADA Title III (private business) litigation: UsableNet counted 5,114 ADA digital accessibility lawsuits in 2025 (Jan 1 to Dec 15, 2025, federal and state); 62% federal, 38% state (NY and CA); 1,427 suits against previously sued companies; 36% of top 500 e-commerce retailers sued at least once; New York leads, Florida returned as high-volume. Seyfarth Shaw counts 3,117 federal website suits in 2025, up 27% from 2,452 in 2024 (different methodology). [UsableNet year-end](https://info.usablenet.com/2025-year-end-digital-accessibility-lawsuit-report-plain-text); [UsableNet midyear](https://blog.usablenet.com/2025-midyear-accessibility-lawsuit-report-key-legal-trends); [UsableNet 2026 trends](https://blog.usablenet.com/ada-web-lawsuit-trends-2026); [Business Law Today on Title III](https://www.businesslawtoday.org/jointventures/digital)
- NN/g: 65+ users are 43% slower; mobile text often too small and lightly colored. [NN/g](https://www.nngroup.com/articles/usability-seniors-improvements/)

Inferences:
- Because Land Logic sells to counties' counterparts (brokers who present to municipalities) and to large enterprises with procurement accessibility clauses, a VPAT/ACR against WCAG 2.2 AA should be a launch deliverable, and the natural-language path is itself an accessibility feature (an alternative to drag-to-draw and tiny map controls) if it is keyboard and screen-reader operable.
- Map requirements to put in the engineering spec: keyboard pan/zoom and feature selection, non-drag alternatives to lasso/measure/draw (type an address, radius, or acreage), 24 px minimum controls, a synchronized results table for every map result, legend text labels, prefers-reduced-motion for fly-to animations and 3D scenes, base type 16 px+ with user scaling, 4.5:1 text contrast on basemaps (use muted basemaps or label halos).

Gaps:
- No authoritative mapping of WCAG to 3D scene viewers (ArcGIS JS SceneView) found; treat 3D as enhancement with a 2D/table equivalent.

### Q7. Onboarding and support patterns for late adopters

**Takeaway.** Evidence that onboarding quality drives retention is strong but vendor-sourced; the patterns that recur are templates and sample data so the product is never empty, a guided first task that reaches a real outcome quickly, concierge/white-glove onboarding reserved for high-LTV accounts, and human fallback. No study specific to older professional SaaS users was found.

Cited findings:
- Rocketlane 2025 report (via HubSpot): customers with a smooth onboarding were 53.5% less likely to churn. Vendor survey. [HubSpot](https://blog.hubspot.com/service/customer-onboarding)
- GuideFlow (citing Gainsight and Totango, **unverified** original research): users who miss their first meaningful outcome churn at 2 to 3x the rate; recommends pre-populated templates, sample data, and setup wizards "in 3 steps instead of 12"; Notion templates at first login and Loom instant first-task completion as examples. [GuideFlow](https://www.guideflow.com/et-ee/blog/user-onboarding-best-practices)
- Process Street: concierge onboarding is "much more likely to be used by companies which have clients with high Lifetime Value." [Process Street](https://www.process.st/user-onboarding/)
- First Round Review: Superhuman's human-led onboarding was later refocused on highest-value prospects and B2B customers. [First Round](https://review.firstround.com/superhuman-onboarding-playbook.md)
- Whatfix: white-glove vs self-service onboarding comparison for SaaS. [Whatfix](https://whatfix.com/blog/white-glove-onboarding-vs-self-service-onboarding/)
- NN/g testing guidance: "clear instructions and short, realistic tasks will help your older user-test participants." [NN/g](https://www.nngroup.com/articles/usability-testing-older-adults/)
- NN/g Qwen study: provide redundant entry points because new users look for familiar buttons before typing. [NN/g](https://nngroup.com/articles/designing-ai-agents/)
- Esri tutorial: writing clear prompts helps assistants understand goals, implying prompt coaching is part of onboarding. [Esri Community](https://community.esri.com/t5/education-blog/esri-tutorials-spotlight-ai-assistants-in-arcgis/ba-p/1690825)
- Apple HIG: keep a good experience when people opt out of generative features. [Apple](https://developer.apple.com/design/human-interface-guidelines/generative-ai.md)

Inferences:
- For segment 1 (small brokerages), ship pre-built portfolio templates (grocery anchor, bank branch, self-storage) with sample NC parcels so the first session produces a real shortlist; for segments 2 and 3, offer concierge onboarding with data import from spreadsheets, ArcGIS Online, Dealpath/Northspyre exports and a named human contact.
- Make "ask a person" a visible button inside the assistant, and let the assistant write the support ticket from the conversation.

Gaps:
- No controlled evidence isolating concierge onboarding or guided first tasks as churn drivers; no onboarding studies for older professional users.

### Q8. Evaluation methods for testing the natural-language experience with real brokers

**Takeaway.** Measure task success, time on task, error/recovery, usability (SUS or the Chatbot Usability Questionnaire) and trust separately, because the literature shows usability and trust move independently; define calibrated trust as agreement with the system when it is right and verification when it is wrong, and test with short realistic tasks.

Cited findings:
- Marconi et al. 2026 review (studies 2017-2025, text, voice and LLM systems): three layers of user judgment, a pragmatic core (usability, task effectiveness, conversational competence), a social-affective layer and an accountability layer; argues technical metrics or task success alone are insufficient. [Marconi et al.](https://www.boa.unimib.it/retrieve/cda09de1-13bb-44f5-80e4-2410a57eae0a/Marconi%20et%20al-2026-Mach.%20Learn.%20Knowl.%20Extr.-VoR.pdf)
- LLM process-modeling copilot study with domain experts (arXiv 2603.12895, 2026): Chatbot Usability Questionnaire mean 67.2 (benchmark 68); trust scored lower than usability, a "usability-trust gap." [arXiv](https://arxiv.org/pdf/2603.12895)
- Plan-then-execute agents (arXiv 2502.01390): calibrated trust coded as binary match between user trust and actual execution quality; plan-quality ratings; NASA-TLX workload. [arXiv](https://arxiv.org/pdf/2502.01390)
- Judge-advisor paradigm (arXiv 2605.28571, 2026): trust measured via agreement rate, answer accuracy and self-reported confidence; "trust calibration remains difficult to achieve"; uncertainty granularity shapes whether users verify. [arXiv](https://arxiv.org/pdf/2605.28571)
- "Do People Trust AI Assistants Even When They Are Consistently Wrong?" (arXiv 2611.14833, 2026): pre-registered agreement metric with confidence change as secondary measure. [arXiv](https://arxiv.org/pdf/2611.14833)
- Adaptive dialog agent (arXiv 2408.14154, 2024, older): objective task success plus subjective trust, reliability and usability; 77% vs 57% success. [arXiv](https://arxiv.org/pdf/2408.14154)
- CRiDiT run-time testbed for trust calibration (arXiv 2609.24833, 2026). [arXiv](https://arxiv.org/pdf/2609.24833)
- Anthropic, "Demystifying evals for AI agents": guidance on evaluating agents end to end. [Anthropic](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
- NN/g: short, realistic tasks and clear instructions for older participants; 65+ users 43% slower, so time-on-task baselines must be age-adjusted. [NN/g testing](https://www.nngroup.com/articles/usability-testing-older-adults/); [NN/g seniors](https://www.nngroup.com/articles/usability-seniors-improvements/)
- Google PAIR: target is calibrated trust, not maximal trust. [PAIR](https://pair.withgoogle.com/chapter/People%20+%20AI%20Guidebook%20-%20Explainability%20+%20Trust.pdf)

Inferences:
- Protocol for Land Logic pilots: 8-12 brokers aged 50+, five realistic tasks (find sites, screen a parcel, build a client package, import an existing portfolio, schedule a due-diligence step), each with a seeded error the assistant makes; record task success, time on task, number of clarifying turns, whether the user caught the seeded error (calibration), SUS or CUQ, and a single-item "would you show this to your Food Lion contact" question.
- Pair this with an offline NL-to-query benchmark (per Q4) so the team can separate model accuracy regressions from UX problems.

Gaps:
- No published evaluation protocol specific to real estate or GIS copilots was found.

## Numbers and prices

| Item | Value | As-of date | URL |
|---|---|---|---|
| U.S. adults 65+ who ever use AI chatbots | 23% (vs 42% ages 50-64, 66% ages 18-29) | Survey Feb 17-23, 2026; published June 17, 2026 | https://www.pewresearch.org/chart/adults-under-50-are-most-likely-to-use-chatbots-but-use-is-rising-across-age-groups/ |
| 65+ chatbot ever-use, 2024 | 12% | 2024 (Pew) | https://www.pewresearch.org/internet/2026/06/17/how-opinions-and-use-of-ai-differ-by-age/ |
| 65+ who use chatbots daily | 7% (all adults 24%) | Feb 2026 | https://www.pewresearch.org/internet/2026/06/17/how-opinions-and-use-of-ai-differ-by-age/ |
| 65+ extremely/very confident using chatbots | 6% | Feb 2026 | https://www.pewresearch.org/internet/2026/06/17/how-opinions-and-use-of-ai-differ-by-age/ |
| Non-users: "not interested" major reason | 60% (83% major or minor) | Feb 2026 survey; Oct 9, 2026 short read | https://www.pewresearch.org/short-reads/2026/10/09/why-dont-some-people-use-chatbots/ |
| Non-users: privacy major reason | 54% | Feb 2026 | same |
| Non-users: accuracy distrust major reason | 45% | Feb 2026 | same |
| Non-users: don't know how, major reason | 29% (55% major or minor) | Feb 2026 | same |
| Non-users highly likely to start within a year | 5% | Feb 2026 | https://www.pewresearch.org/internet/2026/06/17/how-opinions-and-use-of-ai-differ-by-age/ |
| 65+ who ever used ChatGPT (earlier wave) | 10% | Early 2025 | https://www.pewresearch.org/short-reads/2025/06/25/34-of-us-adults-have-used-chatgpt/ |
| Workers never using AI chatbots: "no use in my job" major reason | 36% | Feb 25, 2025 | https://www.pewresearch.org/social-trends/2025/02/25/workers-experience-with-ai-chatbots-in-their-jobs/ |
| AARP AI survey sample | 1,661 adults incl. 1,148 age 50+ | Jan 2025 | https://www.aarp.org/pri/topics/technology/internet-media-devices/artificial-intelligence-survey/ |
| Workers 50+ using AI to find information | 56% (2025) vs 48% (2024) | Feb-Mar 2025 | https://www.aarp.org/pri/topics/work-finances-retirement/employers-workforce/workforce-trends-older-adults-artificial-intelligence/ |
| Adults 50+ who have used some form of AI | 8 in 10 | Jan 2026 | https://datastories.aarp.org/2026/navigating-the-world-of-ai/ |
| Realtors AI use: daily / weekly / few times a month / never | 20% / 22% / 27% / 32% | Released Sept 18, 2025 | https://www.nar.realtor/newsroom/realtors-embrace-ai-digital-tools-to-enhance-client-service-nar-survey-finds |
| NAR 2025 survey responses | 1,241 usable of 49,233 invited | Sept 2025 | same |
| Realtors AI use: daily / weekly | 23% / 25% | Sept 2026 | https://nar.realtor/research-and-statistics/research-reports/realtor-technology-survey |
| Realtor AI users writing listing descriptions | 75% | Sept 2026 | same |
| NN/g: 65+ slower than ages 21-55 on websites | 43% slower | 3rd edition report (date not shown) | https://www.nngroup.com/reports/senior-citizens-on-the-web/ |
| NN/g senior report guidelines | 87 guidelines; 3 research rounds over 19 years, users 65-89 | not shown | same |
| HAX guidelines | 18 guidelines; validated with 49 practitioners on 20 products | CHI 2019 (older) | https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/ |
| PAIR Guidebook patterns | 23 design patterns, 2nd edition | 2021 (older) | https://codelabs.developers.google.com/codelabs/pair-guidebook |
| JLL GPT users at Falcon launch | more than 47,000 JLL professionals | Oct 29, 2024 | https://www.jll.com/en-us/newsroom/jll-falcon-kicks-off-new-era-of-ai-powered-cre-innovation |
| JLL staff using proprietary AI daily | more than 41% of addressable population (up from 35% weekly earlier in 2025) | Q3 2025 earnings call | https://finance.yahoo.com/news/jll-posts-10-revenue-gains-114919303.html |
| JLL Falcon data | nearly two petabytes | Oct 2024 | https://www.jll.com/en-us/newsroom/jll-falcon-kicks-off-new-era-of-ai-powered-cre-innovation |
| CoStar Homes AI launch | Feb 17, 2026, on Microsoft Azure OpenAI | Feb 17, 2026 | https://www.rismedia.com/2026/02/17/costar-launches-ai-experience-refining-future-home-shopping/ |
| Placer.ai Pi MCP limits | 8,000-char questions; 3 concurrent analyses; 10-min max; typical 1-5 min; consumes Pi credits | Docs as indexed Dec 2026 | https://docs.placer.ai/page/placer-mcp |
| Esri AI assistants credit use | 0 ArcGIS Online credits while beta/preview; pricing "still not settled", intent to include with user types | Nov 18, 2025 | https://nsgic.org/wp-content/uploads/2025/11/2025-11-18-AI-in-ArcGIS-update-QA.txt |
| Esri assistants in ArcGIS Enterprise 12.0 | Item Details assistant only | 2026 | https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-february-2026 |
| Procore Agent Builder | open beta to all customers | Oct 15, 2025 | https://www.procore.com/press/procore-advances-the-future-of-construction-with-new-ai-innovations |
| Dealpath AI Studio launch | Oct 14, 2025 | Oct 14, 2025 | https://businesswire.com/news/home/20251014487511/en/Dealpath-Introduces-AI-Studio-to-Power-the-Next-Generation-of-Data-Driven-Investment |
| Northspyre AI launch / Enterprise Edition | Mar 5, 2024 / Jan 14, 2025 | as dated | https://www.businesswire.com/news/home/20250114675179/en |
| Proptech AI investment | $16.7 billion, up nearly 68% (year not stated in snippet) | ICSC article | https://www.icsc.com/news-and-views/icsc-exchange/how-brokers-are-engaging-ai-assistants |
| GeoSQL-Bench size | 14,178 instances; 340 PostGIS functions; 82 databases | Sept-Oct 2025 | https://arxiv.org/abs/2509.25264 |
| GeoAnalystBench | 50 tasks; GPT-4o-mini ~95% validity, CodeBLEU 0.39 | Sept 2025 | https://arxiv.org/abs/2509.05881v1 |
| GIS Copilot (QGIS) success | 86% on 110 tasks | 2026 summary | https://arxiv.org/html/2603.26845v1 |
| GeoJSON Agents | code-gen 97.14% vs function-calling 85.71% (small set) | 2025 | https://arxiv.org/pdf/2509.08863 |
| LLM-Geo (GPT-4) | ~80% success | 2023 (older) | https://arxiv.org/html/2603.26845v1 |
| GISclaw | up to 96% success across 600 runs; 97% mean on GeoAnalystBench | Mar 2026 | https://arxiv.org/html/2603.26845 |
| WCAG 2.2 target size | 24x24 CSS px (AA, 2.5.8) | Rec. Oct 5, 2023 | https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ |
| WCAG 2.2 new criteria | 9 added; 4.1.1 Parsing removed | Oct 2023 | same |
| ADA Title II deadlines | Apr 26, 2027 (pop. 50,000+); Apr 26, 2028 (smaller, special districts); standard WCAG 2.1 AA | IFR Apr 20, 2026 | https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm |
| ADA digital accessibility lawsuits 2025 (UsableNet) | 5,114 (Jan 1 to Dec 15, 2025); 62% federal, 38% state; 1,427 repeat defendants; 36% of top 500 e-commerce sued | Year-end 2025 | https://info.usablenet.com/2025-year-end-digital-accessibility-lawsuit-report-plain-text |
| Federal website suits 2025 (Seyfarth) | 3,117, up 27% from 2,452 in 2024 | 2025 | https://blog.usablenet.com/ada-web-lawsuit-trends-2026 |
| Smooth onboarding and churn | 53.5% less likely to churn (Rocketlane 2025, vendor survey) | 2025 | https://blog.hubspot.com/service/customer-onboarding |
| CUQ score, LLM copilot with domain experts | 67.2 (benchmark 68) | 2026 | https://arxiv.org/pdf/2603.12895 |
| Older-voice ASR (student project, not peer reviewed) | WER 21.5% to 9.9% on CommonVoice 60+ | 2025 | https://www.ischool.berkeley.edu/projects/2025/agevoice-evaluating-voice-ai-aging-place |
| Anthropic tool-description improvement | 40% faster task completion | 2025 | https://www.anthropic.com/research/multi-agent-research-system |

## Implications for Land Logic

1. Build "language in, structure out." Treat the natural-language box as a compiler front end: every request becomes a visible, editable query spec (acreage range, zoning classes, buffer, AADT threshold, data vintage) and a plain-language restatement, with a count preview before running. This addresses the benchmark finding that multi-constraint site selection is the weakest LLM task and the Pew finding that accuracy distrust is a top barrier.
2. Design the primary surface as map/project canvas plus assistant panel, not a chat page. Use generative UI inside the panel (checkbox lists, confirm cards, filter chips) and make every assistant output a persistent, editable project object. NN/g's evidence on scrolling-chat editing problems and redundant entry points supports this; Esri, Placer and Procore all ship assistant-beside-workspace.
3. Give older users buttons first, typing second. Offer task-shaped suggested prompts per lifecycle stage ("Find sites for a grocery anchor", "Screen this parcel", "Package for the bank client", "Import my spreadsheet") and keep every AI feature reachable without the assistant (Apple's complementary-ML rule).
4. Make trust visible and cheap to verify: cite the data source, vintage and county for every number; flag estimate reliability (as Esri does with ACS CV bands); show confidence or "needs checking" markers; one-click "show me the parcels this came from."
5. Agent jobs: approve the plan once, gate only consequential or external actions (send to client, submit permit, change shared schedule), expose stage progress with running counts, produce checkpoint artefacts (shortlist, map, draft package, schedule) that export to PDF, Excel, ArcGIS Online and the customer's systems, keep a per-project activity log, and run on a durable workflow engine so a paused job survives a weekend.
6. Voice as optional input with on-screen transcript and correction, never voice-only; expect higher ASR error for older speakers and design confirmation accordingly.
7. Commit to WCAG 2.2 AA from day one and publish a VPAT before pursuing segment 3 security reviews: keyboard pan/zoom, non-drag alternatives for draw/measure (type an address or radius), 24 px controls, synchronized results table for every map view, reduced-motion for 3D fly-throughs, 16 px+ scalable type, 4.5:1 labels on muted basemaps. The assistant itself is an accessibility path if it is screen-reader operable.
8. Onboarding: never-empty projects via vertical templates (grocery, bank, self-storage) seeded with NC parcels; a guided first task that ends in a real shortlist in one session; concierge import for segments 2 and 3 (spreadsheets, ArcGIS Online, Dealpath/Northspyre exports); an "ask a person" button that drafts the ticket from the conversation.
9. Expose Land Logic as an MCP server and API (Placer.ai's Pi is the template) so enterprise users can query it from Copilot, Claude or ChatGPT and so "export to any infrastructure" is real.
10. Instrument from the first pilot: internal NL-to-query benchmark of 50-200 real NC broker questions with pass rates per release; broker usability sessions measuring task success, time on task (age-adjusted), clarifying turns, seeded-error detection (trust calibration), SUS/CUQ and a willingness-to-present question.
11. Privacy posture is a UX feature for this audience: state in-product that client portfolios are never used to train models and that data stays in the tenant (CoStar and Placer both message this), and surface admin controls over who can use AI (as Esri added in Feb 2026).

## Open questions

- Median age and AI attitudes of commercial (not residential) brokers in the Carolinas: no direct data found; worth a 10-interview discovery sprint.
- Which Esri AI assistants are GA vs beta today, and the final pricing model (Esri said pricing was unsettled in Nov 2025); matters if Land Logic builds on ArcGIS Online user types.
- Whether Cherre's acquisition by RealPage (July 2026) and CoStar's reported AI terms restrictions are confirmed by primary sources, and what they imply for data licensing of parcel and comp data into an AI product.
- Accuracy of NL-to-query on U.S. parcel/zoning/AADT data specifically: no public benchmark; Land Logic will need to build one.
- Optimal checkpoint cadence for older users (fewer, richer checkpoints is inferred, not measured).
- Whether ADA Title III will get a codified web standard; current exposure is litigation-driven.
- How well older brokers accept voice input in office and field settings; no field study found.

## Sources

1. https://www.pewresearch.org/chart/adults-under-50-are-most-likely-to-use-chatbots-but-use-is-rising-across-age-groups/
2. https://www.pewresearch.org/internet/2026/06/17/how-opinions-and-use-of-ai-differ-by-age/
3. https://www.pewresearch.org/wp-content/uploads/sites/20/2026/06/PI_2026.06.17_Americans-and-AI_REPORT.pdf
4. https://www.pewresearch.org/short-reads/2026/10/09/why-dont-some-people-use-chatbots/
5. https://www.pewresearch.org/chart/lack-of-interest-concerns-around-privacy-and-accuracy-are-common-reasons-why-people-dont-use-chatbots/
6. https://www.pewresearch.org/social-trends/2025/02/25/workers-experience-with-ai-chatbots-in-their-jobs/
7. https://www.pewresearch.org/short-reads/2026/12/07/the-share-of-americans-who-get-news-from-ai-chatbots-has-ticked-up-since-2025/
8. https://www.pewresearch.org/short-reads/2025/06/25/34-of-us-adults-have-used-chatgpt/
9. https://www.aarp.org/pri/topics/technology/internet-media-devices/artificial-intelligence-survey/
10. https://www.aarp.org/pri/topics/work-finances-retirement/employers-workforce/workforce-trends-older-adults-artificial-intelligence/
11. https://datastories.aarp.org/2026/navigating-the-world-of-ai/
12. https://ihpi.umich.edu/national-poll-healthy-aging/national-findings/how-older-adults-use-and-think-about-ai
13. https://www.nar.realtor/newsroom/realtors-embrace-ai-digital-tools-to-enhance-client-service-nar-survey-finds
14. https://cms.nar.realtor/sites/default/files/2025-09/2025-realtors-technology-survey-report-09-18-2025.pdf
15. https://nar.realtor/research-and-statistics/research-reports/realtor-technology-survey
16. https://arxiv.org/abs/2503.23153
17. https://arxiv.org/html/2510.06697v1
18. https://minerva-access.unimelb.edu.au/server/api/core/bitstreams/77d13f81-9b7f-45c8-95fa-318b418b7201/content
19. https://kar.kent.ac.uk/id/document/3511067
20. https://www.nngroup.com/reports/senior-citizens-on-the-web/
21. https://www.nngroup.com/articles/usability-seniors-improvements/
22. https://www.nngroup.com/articles/usability-testing-older-adults/
23. https://arxiv.org/abs/2602.23436
24. https://arxiv.org/abs/2508.08684v1
25. https://www.ischool.berkeley.edu/projects/2025/agevoice-evaluating-voice-ai-aging-place
26. https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/
27. https://www.microsoft.com/en-us/haxtoolkit/about/
28. https://www.microsoft.com/en-us/haxtoolkit/library/pattern/
29. https://microsoft.design/articles/ux-design-for-agents/
30. https://pair.withgoogle.com/chapter/People%20+%20AI%20Guidebook%20-%20Explainability%20+%20Trust.pdf
31. https://codelabs.developers.google.com/codelabs/pair-guidebook
32. https://developer.apple.com/design/human-interface-guidelines/generative-ai.md
33. https://developer.apple.com/design/human-interface-guidelines/machine-learning.md
34. https://nngroup.com/articles/designing-ai-agents/
35. https://www.nngroup.com/articles/author/jakob-nielsen/
36. https://nngroup.com/articles/genui-buttons-and-checkboxes/
37. https://www.nngroup.com/articles/accordion-editing-apple-picking/
38. https://www.nngroup.com/articles/prompt-controls-genai/
39. https://www.nngroup.com/articles/AI-conversation-types/
40. https://www.nngroup.com/articles/response-outlining/
41. https://shapeof.ai/pattern-types/trust-builders
42. https://www.shapeof.ai/pattern-types/wayfinders
43. https://www.shapeof.ai/pattern-types/inputs
44. https://arxiv.org/html/2401.14484v1
45. https://www.anthropic.com/research/building-effective-agents
46. https://www.anthropic.com/research/trustworthy-agents
47. https://www.anthropic.com/news/our-framework-for-developing-safe-and-trustworthy-agents
48. https://www.anthropic.com/research/multi-agent-research-system
49. https://www.anthropic.com/research/demystifying-evals-for-ai-agents
50. https://www.jll.com/en-us/newsroom/jll-falcon-kicks-off-new-era-of-ai-powered-cre-innovation
51. https://finance.yahoo.com/news/jll-posts-10-revenue-gains-114919303.html
52. https://www.jll.com/en-ch/newsroom/jll-continues-to-revolutionize-ai-applications-with-jll-property-assistant
53. https://www.cbre.com/insights/articles/everyone-can-have-a-digital-assistant-with-ellis-ai
54. https://www.rismedia.com/2026/02/17/costar-launches-ai-experience-refining-future-home-shopping/
55. https://www.realestatenews.com/2026/02/19/costar-confirms-layoffs-following-investor-criticism-ai-push
56. https://pacificsoftwareventures.com/best-ai-tools-for-commercial-real-estate
57. https://pacificsoftwareventures.com/commercial-real-estate-intelligence-platforms
58. https://docs.placer.ai/page/placer-mcp
59. https://www.placer.ai/site-selection-analytics
60. https://www.placer.ai/anchor/articles/new-technology-same-commitment-our-responsible-ai-principles
61. https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-october-2025
62. https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-february-2026
63. https://nsgic.org/wp-content/uploads/2025/11/2025-11-18-AI-in-ArcGIS-update-QA.txt
64. https://www.esri.com/about/newsroom/arcnews/ai-assistants-in-arcgis-provide-practical-help-and-give-useful-results
65. https://www.esri.com/about/newsroom/announcements/esri-collaborates-with-microsoft-to-bring-arcgis-users-new-ai-enhancements
66. https://doc.esri.com/en/arcgis-business-analyst/latest/web/use-business-analyst-assistant.html
67. https://content.esri.com/resources/enterprisegis/card_ba_assistant.pdf
68. https://www.esri.com/arcgis-blog/products/arcgis-pro/announcements/try-the-arcgis-pro-assistant-3-7-beta-and-get-more-done-in-arcgis-pro
69. https://community.esri.com/t5/education-blog/esri-tutorials-spotlight-ai-assistants-in-arcgis/ba-p/1690825
70. https://www.procore.com/press/procore-launches-procore-ai-with-new-agents-to-boost-construction-management-efficiency
71. https://www.procore.com/press/procore-advances-the-future-of-construction-with-new-ai-innovations
72. https://www.procore.com/blog/inside-procores-2025-innovation-summit-and-the-future-of-connected-construction
73. https://adsknews.autodesk.com/en/news/how-autodesk-is-unlocking-capacity-and-delivering-the-future/
74. https://www.autodesk.com/blogs/construction/meet-autodesk-assistant-ai-native-intelligence-in-forma/
75. https://www.enr.com/articles/61362-autodesk-folds-construction-cloud-into-forma-will-release-geometry-based-ai-assistants
76. https://www.autodesk.com/blogs/construction/autodesk-university-2026-forma-product-highlights-across-the-construction-lifecycle/
77. https://www.businesswire.com/news/home/20240305365651/en
78. https://www.businesswire.com/news/home/20250114675179/en
79. https://www.businesswire.com/news/home/20260122366462/en
80. https://businesswire.com/news/home/20251014487511/en/Dealpath-Introduces-AI-Studio-to-Power-the-Next-Generation-of-Data-Driven-Investment
81. https://www.icsc.com/news-and-views/icsc-exchange/how-brokers-are-engaging-ai-assistants
82. https://arxiv.org/abs/2509.25264
83. https://arxiv.org/abs/2510.21045?context=cs
84. https://arxiv.org/pdf/2512.12084
85. https://arxiv.org/abs/2509.05881v1
86. https://pure.psu.edu/en/publications/gis-copilot-towards-an-autonomous-gis-agent-for-spatial-analysis/
87. https://arxiv.org/html/2603.26845v1
88. https://arxiv.org/pdf/2509.08863
89. https://arxiv.org/pdf/2307.07930
90. https://www.tandfonline.com/doi/10.1080/17538947.2026.2633849
91. https://arxiv.org/pdf/2612.12374
92. https://dev.to/omnithium/human-in-the-loop-patterns-for-high-stakes-ai-agent-decisions-1fg6
93. https://dev.to/pinnasys/how-to-implement-human-in-the-loop-controls-for-ai-agents-58ol
94. https://www.analyticsvidhya.com/blog/2026/10/human-in-the-loop-ai-agent-langgraph/
95. https://www.airtable.com/articles/human-in-the-loop-ai-agents
96. https://dzone.com/articles/human-in-the-loop-approval-enterprise-ai-agents
97. https://repost.aws/articles/ARoAKFARXvRBOam8zeOs1ZbA/re-invent-2025-implementing-human-in-the-loop-controls-for-multi-agent-ai-systems
98. https://levelup.gitconnected.com/beyond-approval-designing-human-in-the-loop-control-for-agentic-ai-7b97834bd5ba
99. https://arxiv.org/pdf/2502.01390
100. https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
101. https://www.w3.org/TR/WCAG22/
102. https://www.w3.org/WAI/WCAG22/quickref/
103. https://mgifford.github.io/ACCESSIBILITY.md/examples/MAPS_ACCESSIBILITY_BEST_PRACTICES.html
104. https://mn.gov/mngeo/gis-data-and-maps/accessibility.jsp
105. https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm
106. https://www.sog.unc.edu/blogs/coates-canons/deadlines-comply-ada-web-accessibility-requirements-extended-one-year
107. https://digitalcommons.nc.gov/news/events/title-ii-ada-digital-accessibility-compliance-deadline
108. https://info.usablenet.com/2025-year-end-digital-accessibility-lawsuit-report-plain-text
109. https://blog.usablenet.com/2025-midyear-accessibility-lawsuit-report-key-legal-trends
110. https://blog.usablenet.com/ada-web-lawsuit-trends-2026
111. https://www.businesslawtoday.org/jointventures/digital
112. https://blog.hubspot.com/service/customer-onboarding
113. https://www.guideflow.com/et-ee/blog/user-onboarding-best-practices
114. https://www.process.st/user-onboarding/
115. https://review.firstround.com/superhuman-onboarding-playbook.md
116. https://whatfix.com/blog/white-glove-onboarding-vs-self-service-onboarding/
117. https://www.boa.unimib.it/retrieve/cda09de1-13bb-44f5-80e4-2410a57eae0a/Marconi%20et%20al-2026-Mach.%20Learn.%20Knowl.%20Extr.-VoR.pdf
118. https://arxiv.org/pdf/2603.12895
119. https://arxiv.org/pdf/2605.28571
120. https://arxiv.org/pdf/2611.14833
121. https://arxiv.org/pdf/2408.14154
122. https://arxiv.org/pdf/2609.24833

## Verification (adversarial pass)

Adversarial fact-check run 2026-12-27 against the claims above that most affect Land Logic decisions. Method: independent web searches aimed at refuting each claim, preferring primary sources (vendor docs, filings, government and standards bodies). "Confirmed" means a primary or near-primary source states the figure; "needs_nuance" means the figure is right but the notes omit a qualifier the team should know; "unverified" means no independent support was found; "refuted" means a primary source contradicts the claim.

### Verdicts

1. **Pew age split on chatbot use (23% of 65+, 42% of 50-64, 66% of 18-29; 65+ up from 12% in 2024).** Verdict: **confirmed**. Pew's chart carries exactly these 2024 vs 2026 values, but Pew footnotes that the 2024 question was asked only of people who had heard at least a little about chatbots, so the 12% to 23% rise partly reflects a base change. https://www.pewresearch.org/chart/adults-under-50-are-most-likely-to-use-chatbots-but-use-is-rising-across-age-groups/
2. **Pew non-user reasons (60% not interested, 54% privacy, 45% accuracy, 29% don't know how; "only 5% highly likely to start within a year").** Verdict: **needs_nuance**. The 60/54/45/29 figures are confirmed in Pew's June 17, 2026 report chapter (n=5,119; the Oct 9 short read repackages it), but the "5% highly likely" figure was not found; Pew's wording is that roughly seven in ten non-users say they are unlikely to use one in the next 12 months. https://www.pewresearch.org/internet/2026/06/17/why-dont-people-use-chatbots/
3. **Pew: 6% of 65+ extremely/very confident; 7% of 65+ daily users vs 24% of all adults.** Verdict: **confirmed**. Pew's chart gives 65+ as 6% extremely/very confident, 77% non-users, and NET daily 7% (4% several times a day, 3% once a day) vs 24% for all adults. https://www.pewresearch.org/chart/roughly-1-in-5-u-s-adults-are-highly-confident-using-ai-chatbots/
4. **NAR 2025 (20% daily, 22% weekly, 27% monthly, 32% never; 1,241 of 49,233) and NAR 2026 (23% daily, 25% weekly, 75% write listing descriptions).** Verdict: **confirmed**, with details to add: the 2026 report was released Sept 22, 2026 from 1,165 usable responses of 73,718 invited, 31% experiment occasionally, 12% do not use AI and have no plans to (so "never" fell from 32% to 12%), and 91% of AI users use ChatGPT. Both surveys are of Realtors generally (mostly residential), not commercial brokers. https://www.nar.realtor/press-releases/realtors-embrace-ai-digital-tools-to-enhance-client-service-nar-survey-finds and https://www.nar.realtor/newsroom/realtors-adopt-technology-to-save-time-and-improve-the-client-experience-nar-report-finds
5. **JLL: 47,000 JLL GPT users at Falcon launch; "nearly two petabytes"; 41% of addressable population using proprietary AI daily (Q3 2025).** Verdict: **needs_nuance**. All three figures appear in JLL's own materials (Oct 29, 2024 release; JLL AI services page; Nov 5, 2025 earnings transcript) and nowhere independent. "Addressable population" is JLL's undefined subset of employees, not all staff, and the FY2025 annual report later describes "tens of thousands" of daily users and nearly 600,000 JLL GPT prompts weekly. Treat as self-reported marketing. https://ir.jll.com/news-releases/press-release-details/2024/JLL-Falcon-kicks-off-new-era-of-AI-powered-CRE-innovation/default.aspx and https://s202.q4cdn.com/536608393/files/doc_financials/2025/q3/JLL-Q3-2025-Earnings-Transcript.pdf
6. **CoStar launched Homes AI on Homes.com Feb 17, 2026 on Microsoft Azure OpenAI; data stays in CoStar's ecosystem; expansion to Apartments.com and LoopNet planned.** Verdict: **confirmed** by CoStar's Business Wire release (which also lists Land.com and BizBuySell as targets). https://www.businesswire.com/news/home/20260217810823/en/CoStar-Group-Launches-Transformative-AI-Experience-on-Homes.com-Redefining-the-Future-of-Home-Shopping
7. **RealPage completed its acquisition of Cherre on July 14, 2026 (flagged unverified in the notes).** Verdict: **confirmed**. Primary sources now found: RealPage's Business Wire release dated July 14, 2026 and Thoma Bravo's press page; price undisclosed, Cherre brand retained, co-founder L.D. Salmanson stepping down as CEO. The "unverified" flag in Q3 and the Open Questions can be removed. https://www.businesswire.com/news/home/20260714560587/en/RealPage-Acquires-Cherre-Creating-a-Trusted-AI-Powered-Intelligence-Platform-Across-the-Full-Real-Estate-Capital-Stack
8. **CoStar's "July 2026 terms" restrict outside AI tools without written permission.** Verdict: **unverified**. No evidence of a July 2026 terms change was found. CoStar's existing license terms (document dated Feb 6, 2025, merely hosted in a "2026-07" folder) already bar placing CoStar information in environments third parties can access "including without limitation open artificial intelligence tools," and LoopNet's terms bar building databases or products from its content without written permission. The restriction is real but long-standing, and it is a licensing constraint on any Land Logic ingestion of CoStar/LoopNet data. https://www.costar.com/sites/costar.com.na/files/2026-07/CoStar%20-%20License%20Agreement%20Terms%20and%20Conditions%20%282-6-2025%29.pdf
9. **Placer.ai Pi MCP limits (8,000-character questions, 3 concurrent analyses, 10-minute max, 1-5 minutes typical, consumes Pi credits; Placer does not build its own LLMs).** Verdict: **needs_nuance**. The limits table confirms 8,000 chars, 3 concurrent, 10-minute maximum and credit consumption, but Placer's own troubleshooting page says Pi stops an analysis after 30 minutes, an unreconciled conflict. The "does not build its own LLMs" statement is confirmed on Placer's Responsible AI Principles page. https://docs.placer.ai/pi-mcp-server/pi-mcp-server and https://www.placer.ai/company/placers-responsible-ai-principles
10. **Esri AI assistants: zero credits while in beta, pricing "still not settled" (Nov 2025), intent to include with user types; Item Details is the only assistant in ArcGIS Enterprise 12.0; Feb 2026 added a role-based privilege.** Verdict: **needs_nuance**. The Nov 2025 "unsettled" statement is stale: Esri's November 2026 geospatial AI post says AI assistants are included with user types at no additional cost, and Esri's AI documentation says assistants do not consume credits (workflows they launch still do). A separate product line, AI agents, does not consume credits now but will once out of beta; Professional Plus is the user type Esri ties to end-to-end AI workflows. Item-Details-only in Enterprise (12.0 and 12.2, still beta, requiring a connection to an ArcGIS Online org) and the Feb 2026 privilege are confirmed. https://www.esri.com/arcgis-blog/products/arcgis/geoai/whats-new-in-geospatial-ai-november-2026 and https://doc.esri.com/en/arcgis-online/latest/reference/ai-arcgis-online.html and https://www.esri.com/arcgis-blog/products/arcgis-online/geoai/whats-new-in-ai-assistants-february-2026
11. **Procore Agent Builder entered open beta for all customers at Groundbreak, Oct 15, 2025; Copilot renamed Procore Assist.** Verdict: **needs_nuance**. The Oct 15, 2025 press release does say open beta available to every customer (a Procore support changelog dates the open beta to Sept 23, 2025), and Copilot became Assist on June 20, 2025, months before Groundbreak. More important for the team: Procore's support site now says Agent Builder is "no longer available for new activations" as Procore transitions to its next-generation Procore AI (agents move to a "Digital Coworker Enterprise" package), so the peer example in Q3 is already a legacy product. https://www.procore.com/press/procore-advances-the-future-of-construction-with-new-ai-innovations and https://support.procore.com/products/online/user-guide/project-level/agent-builder/about-agent-builder
12. **WCAG 2.2 (Rec. Oct 5, 2023) adds nine criteria, removes 4.1.1 Parsing; 2.5.8 Target Size (Minimum) AA is 24x24 CSS px with a spacing exception; 2.5.7 Dragging Movements AA; 2.4.13 Focus Appearance is AAA.** Verdict: **confirmed** against W3C. https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ and https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
13. **DOJ interim final rule (Federal Register Apr 20, 2026) extended ADA Title II web deadlines to Apr 26, 2027 (population 50,000+) and Apr 26, 2028 (smaller entities and special districts); standard remains WCAG 2.1 AA; comments through June 22, 2026.** Verdict: **confirmed**. DOJ also said it anticipates implementing by the new dates unless it issues an NPRM or extends again; no post-June-2026 follow-up rule surfaced. Title II binds governments, not Land Logic directly; the relevance is procurement clauses and counties as counterparties. https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web
14. **UsableNet: 5,114 ADA digital accessibility lawsuits in 2025 (62% federal, 38% state, 1,427 repeat defendants, 36% of top 500 e-commerce); Seyfarth: 3,117 federal website suits, up 27% from 2,452.** Verdict: **needs_nuance**. The 5,114 figure appears only on UsableNet's plain-text page; the PDF report and blog say "more than 5,000," and one analysis says 5,114 is derived from 3,195 federal plus 1,919 NY/CA state cases rather than printed. Window is Jan 1 to Dec 15, 2025. The Seyfarth figures (3,117 in 2025; 2,452 in 2024; website cases 36% of federal Title III filings) are confirmed via Seyfarth's ADA Title III blog. https://info.usablenet.com/2025-year-end-digital-accessibility-lawsuit-report-plain-text and https://adatitleiii.com
15. **NN/g: users 65+ are 43% slower than users 21-55 (3rd edition report, date not shown).** Verdict: **needs_nuance**. The 43% figure is from NN/g's 2013 article "Usability for Senior Citizens: Improved, But Still Lacking," which already called it an improvement over earlier studies (an older NN/g figure was 74% slower). The report covers 123 seniors aged 65-89 across three studies; the newest round (2019) says today's older users are more confident. A 13-year-old figure should not be presented as current. https://www.nngroup.com/articles/usability-seniors-improvements/
16. **GeoAnalystBench: 50 tasks; GPT-4o-mini about 95% validity, CodeBLEU 0.39; site selection hardest. GISclaw: up to 96% across 600 runs, 97% mean on GeoAnalystBench.** Verdict: **needs_nuance**. GeoAnalystBench figures are confirmed, but Gemini-1.5-Flash had the highest validity (96%); GPT-4o-mini led on CodeBLEU. GISclaw's "up to 96%" is the v1 (Mar 27, 2026) abstract; v2 (May 3, 2026) reports up to 100% and 97% mean over three runs. Both are single-group preprints; GeoAnalystBench is listed as under review. https://arxiv.org/abs/2509.05881 and https://arxiv.org/abs/2603.26845
17. **Autodesk Assistant for construction workflows in Forma "taken out of beta" at AU 2025.** Verdict: **unverified**. Autodesk's own AU 2025 construction recap describes the construction Assistant as a beta, and a later article says Assistant is generally available across Fusion, Forma and Flow but gives no date and says the next-generation Assistant is not GA. Construction Cloud folding into Forma at AU 2025 is confirmed. https://www.autodesk.com/blogs/construction/au-2025-top-autodesk-construction-announcements/
18. **Rocketlane 2025: smooth onboarding makes customers 53.5% less likely to churn.** Verdict: **unverified**. The figure exists only in a HubSpot blog attributing it to a Rocketlane report titled "The Future of Customer Onboarding"; Rocketlane's own 2025 publication is the "State of Customer Onboarding" report (950+ respondents) and the 53.5% figure was not found on any Rocketlane page. https://blog.rocketlane.com/blogs/the-state-of-customer-onboarding-2025
19. **Anthropic: improving tool descriptions cut task completion time 40%.** Verdict: **confirmed** as a self-reported figure in Anthropic's engineering post; no independent replication or benchmark detail exists. https://www.anthropic.com/research/multi-agent-research-system
20. **Proptech AI investment $16.7 billion, up nearly 68% (year not stated).** Verdict: **confirmed**, with the year filled in: CRETI's figure is for calendar 2025, a 67.9% rise over 2024, and it covers all proptech (AI-centered companies were roughly $4.5 billion of it per one source). Still trade-press relays of a CRETI dataset, not a published CRETI report. https://commercialobserver.com/2026/01/proptech-funding-2025/
21. **Dealpath AI Studio launched Oct 14, 2025.** Verdict: **confirmed** (Business Wire release dated Oct 14/15, 2025, four initial tools). Relevant update: in May 2026 Dealpath announced "Dealpath AI" including a Dealpath MCP server exposing pipeline, comps and portfolio data to Claude, Copilot and ChatGPT, so Placer is not the only CRE peer shipping MCP and the Q3/Implication 9 inference has a second precedent. https://www.businesswire.com/news/home/20251014487511/en

### Claims to treat with caution

- **Vendor adoption numbers are all self-reported**: JLL (47,000 users, 41% daily, two petabytes), Procore (1,000+ agents built at Groundbreak), Anthropic (40% faster), CBRE Ellis AI and CoStar's "data stays in our ecosystem" are marketing statements with no independent verification. The notes mostly flag this; the report writer should not promote them to facts.
- **Esri pricing sentence is out of date.** Replace "pricing is still not settled (Nov 2025)" with Esri's November 2026 statement that assistants are included with user types at no extra cost and do not consume credits, while AI agents will consume credits after beta. Remove the Open Question on Esri pricing or narrow it to AI agents.
- **Procore Agent Builder is already legacy**: new activations are closed as Procore moves to next-generation Procore AI; cite it as a cautionary tale about shipping agent builders in beta, not as a current pattern.
- **Cherre/RealPage is now confirmed**; drop the "unverified" flags in Q3 and the Open Questions.
- **CoStar "July 2026 terms" claim**: unsupported as a dated change. The AI-tool restriction exists in CoStar's standing license terms; reframe as "CoStar and LoopNet licence terms prohibit loading their data into third-party or open AI tools and building derived databases without written permission," which is the point that matters for Land Logic's data licensing.
- **Placer Pi maximum run time** is 10 minutes in one Placer doc and 30 minutes in another; say "10 to 30 minutes per Placer's docs."
- **UsableNet 5,114** should be cited as "more than 5,000 (5,114 on UsableNet's plain-text summary; Jan 1 to Dec 15, 2025)"; UsableNet is an accessibility vendor with a commercial interest in the number. Seyfarth's 3,117 federal count is the more conservative legal-practice figure.
- **NN/g 43% slower** is a 2013 measurement; present it as dated and note NN/g's 2019 finding that older users have become more confident.
- **Pew "5% highly likely to start"** was not found; use Pew's "about seven in ten non-users say they are unlikely to use chatbots in the next 12 months."
- **Rocketlane 53.5%** and the **GuideFlow 2-3x churn** figures are secondhand vendor statistics; cite as illustrative or drop.
- **Autodesk Assistant "out of beta"** is unsupported; say "announced in beta at AU 2025; Autodesk later described Assistant as generally available across products without a dated construction GA."
- **GIS benchmark percentages** (95-97%) come from small (50-task) curated Python benchmarks in preprints; they measure code validity or step extraction, not correctness of site-selection answers, and the GISclaw figure changed between paper versions. Keep the Q4 inference ("compile language to inspectable structured filters") but do not quote the percentages as accuracy of NL-to-map products.
- **Claims with no URL or only a secondary URL in the notes**: Pew "only 5% highly likely" (no direct citation found); the "older chatbot news consumers" Dec 7 Pew item (snippet-level only); the Melbourne and Kent studies (repository PDFs, dates not shown); the HAX "49 practitioners / 20 products" detail (not rechecked here); EU AI Act Article 14 cited via a Medium post rather than the regulation text; the ICSC $16.7B figure which traces to CRETI data relayed by trade press.
