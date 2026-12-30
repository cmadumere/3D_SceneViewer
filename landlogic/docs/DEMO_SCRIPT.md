# Land Logic: the ten-minute demo

A script you can read aloud. Each step says what to click or type, what appears, and the one sentence that explains why it matters. The phrases in quotes are ones the assistant understands word for word; you can also say them your own way, but these are safe.

Before you start: open the app in a browser over http (not from a file), make sure the badge in the top bar says **Data: live public services** or **Data: demo layers**, and press **Settings > Reset workspace** if someone used it before you. Everything in the demo runs in the browser; nothing is sent anywhere and no real company names are used in the seeded data.

Timing: steps 1 to 4 are about four minutes, 5 to 9 about six. If you are short of time, skip step 7 (tie to a second client) and step 8 (the import).

---

## 1. Start screen (30 seconds)

**Do:** Open the page. One question appears: **What best describes you?** with seven tiles and a **Something else** line.

**Say:** "This is the whole setup. One tap. It only sets defaults: who the clients are, which starter criteria load, where you begin."

**Click:** **Broker or advisor** (for a grocer or bank prospect you can instead click the second tile, *Retailer, bank, operator or franchise sourcing its own sites*, and the rest of the script still works; the client list then has one row, your own company).

**What appears:** A one-paragraph opening in the Assistant tab and four chips: **Set up a client**, **Start a project**, **Just look for sites**, **Bring in what I already have**.

**Why it matters:** Three words run the whole workspace: clients, projects, sites. A client is one row with one flag, internal or external, so a brokerage and a grocer sourcing its own stores use the same screens.

*Optional aside:* type a few words into **Something else** (for example "we are a farm family with land to sell") and press Enter. A clear description is taken as it is; a vague one gets one line, "Closest match: Landowner or seller. Use it?", with **Yes** and the two next-best tiles. Nothing is chosen until you tap.

## 2. Set up a client (1 minute)

**Click:** **Set up a client** (or type "Set up a client").

**Type:** a client name, for example `Catawba Ridge Credit Union` (any name works; this one is made up).

**What appears:** "What are they looking for?" with asset chips. **Tap** `Bank branch`, then **Next**. "Where should I look?" **Tap** `Iredell` and `Mecklenburg`, then **Next**. A confirmation card shows the client, what they want, the area, and the words *criteria assumed*.

**Click:** **Looks right**.

**Say:** "Three questions, each with a default. The criteria are assumed from a starter profile; nothing is asked that the starter can answer."

**What appears:** "...is set up as a client with Bank branch criteria (assumed; edit any of it) in Iredell, Mecklenburg" and two buttons, **Run the first search** and **Start a project**. The **Working in** selector in the top bar now names the client.

**Why it matters:** From here on every search, site, message and decision lands on this client's record automatically.

## 3. Search on real basemaps (1.5 minutes)

**Click:** the **Assistant** tab and type (or pick the first suggestion chip):

> Show me 2 to 4 acre corners on roads over 20,000 cars a day between Huntersville and Mooresville for a grocery store, nothing in the floodplain.

**What appears:** A criteria card: acres, traffic, corner, flood, the places named, each with its source ("your request" or "profile"). Nothing has run yet.

**Say:** "It shows me what it understood before anything runs. If I disagree, I change the number here."

**Click:** **Run**. The search area is drawn on the map, parcels are queried and overlaid with flood, wetlands, traffic, zoning and census layers, then ranked and coloured (green pass, amber close, red excluded).

**While it runs, do:** change the basemap with the selector in the top bar (gray canvas, imagery, streets) and press **3D** once, then again to come back.

**What appears:** "Done in ... seconds" with counts (pool, pass, close) and a ranked list. The top bar badge says which layers were live and which were demo.

**Why it matters:** Every number comes from public GIS layers on the map, with the source and vintage attached. It is a search record already: it is kept, it can be filed under a client or promoted to a project later.

## 4. Site file and knowledge block (1 minute)

**Click:** the **Sites** tab, then the first result (the guided demo's step 4, *Open the best site*, does the same).

**What appears:** The site file: score, facts with sources (parcel, traffic, flood, wetland, zoning, demographics, slope), the zoning path and timeline, a test-fit drawn on the parcel, and near the top a **Knowledge** block with a count and the newest entry date, and the line "Not in any project yet" or "Considered in N projects".

**Point at:** one fact's source line ("Mecklenburg County GIS ... live").

**Click:** **Rings** to draw 1, 2 and 3 mile trade areas; **Drive time** for the isochrone.

**Say:** "A site exists once in the workspace however many clients look at it. What the land is rolls up to every project and client that touches it; what a client thinks about it stays with that client."

**Why it matters:** The knowledge block is the memory. Nothing you learn about a site is ever retyped.

## 5. Promote the search into a project (45 seconds)

**Click:** **Track** on two or three site files (open each from the Sites tab; the outline appears on the map), then in the Assistant type:

> Save these for Catawba Ridge Credit Union

(or the general form: "Make this a project called Huntersville corners for Catawba Ridge Credit Union").

**What appears:** "Done: ... is a project for [client]; N tracked parcels are shortlisted, the search log is in the project's knowledge base, and nothing was re-run." and an **Open the project** button.

**Click:** **Open the project**. The project record shows the stage chips, the sites with shortlist / select / reject chips, the search it came from, tasks, and its own Knowledge block.

**Try:** press **reject** on one site. A strip of reason chips appears (price, access, too small, competitor, timing, committee, other). Tap `price` and `access`, then **Done**.

**Say:** "That reason is now on the client's record. Next time we search for this bank, the assistant knows they passed on this corner because of price and access."

**Why it matters:** A search becomes a project with a name, a client and a shortlist in one sentence; the work is never redone.

## 6. The workspace tree (30 seconds)

**Click:** the **Workspace** tab.

**What appears:** Clients, then their projects (one row each with a site count, open tasks and a knowledge count; the chevron unfolds the sites), then Unassigned projects, Searches (unfiled) and People. The strip at the top jumps to each section.

**Say:** "This is the portfolio. The client's page is the portfolio; there is no separate object to maintain."

## 7. Tie the project to a second client (30 seconds)

The guided demo (top bar, **Guided demo**, step 1) seeds three synthetic clients: a grocer, a bank and a storage operator. With the project still in context, type:

> This is for Greenfork Market too

**What appears:** "... is now also for Greenfork Market." If the two clients want the same asset type in the same county the assistant adds: "could compete for the same land; I'll keep their offers and notes apart."

**Also show:** open any client record; under Projects there is **Tie an existing project** with a list (unassigned projects first, then other clients' projects with their primary client in brackets) and a **Tie** button. In the tree, a shared project is listed in full under its first client and as a one-line link under the others.

**Why it matters:** A project can belong to several clients. Shared land knowledge rolls up to both; each client's prices and rejections stay private to that client.

## 8. A thread with approval (1 minute)

**Click:** open a site file and press **Ask the owner**.

**What appears:** A message composer in the chat: recipients (the owner of record is pre-selected and marked as outside the workspace), a subject, a message box.

**Type:** a line such as "We represent a buyer interested in your parcel; is it available?" and press **Send**.

**What appears:** "External message to [owner], so I'm asking: send ...? Nothing leaves until you approve" with **Approve and send (simulated)**.

**Click:** **Approve and send (simulated)**. The message is marked sent and filed on the site, the project and the client.

**Then type:**

> What did Marcus say about Brawley

(Marcus is the grocer's seeded contact; the answer lists any messages or says there are none yet.) Also try "Who haven't we heard from on Statesville" and "What is due".

**Say:** "Your team sends at once. Anyone outside the workspace waits for one approval. Zoning and permit statements wait for the named reviewer."

**Why it matters:** Every conversation is anchored to the site, the project and the client it is about, and the replies feed the knowledge base.

## 9. Import with undo (1.5 minutes)

**Click:** the **Import** tab, then **Load sample tracker**, then **Read and propose**.

**What appears:** A proposal card: "What I read", the file as a pill, four counts (clients, projects, sites, people), the columns it mapped, the proposed records with a confidence and a source row on each, at most three questions as chips with the default pre-selected, and a button **Create N records** (or **Write N: x new, y updates** when some rows match records you already have, each marked "looks like an update of ...").

**Say:** "Nothing is written yet. Three questions at most, each with a default. Every record will cite its file and row."

**Click:** **Create N records**. Then **Open the workspace**: the imported clients, projects and sites are in the tree.

**Click:** **Undo this import** in the chat (or under Previous imports on the Import tab). Everything the import created is removed and nothing else is touched.

**Also mention:** drop an xlsx, a KML or KMZ, a GeoJSON, an email (.eml) or a mailbox (.mbox). Emails become contacts and thread notes on the site or project they name; the card lists them under Correspondence. Re-uploading the same tracker is a delta: rows with the same parcel ID or the same name and address update in place.

**Why it matters:** Moving from a spreadsheet or another system is one drop, a glance at the proposal and one confirmation; it can be undone in one action for 30 days.

## 10. Package (1 minute)

**Type:**

> Make a package of the top three for the grocer and send it to Dana for review.

**What appears:** A plan card. **Click** **Approve**. The package is assembled with a map snapshot and a test-fit for each site and opens as a printable document; it is stored as an artefact on the client.

**Click:** the **Package** tab. Sending is locked until the zoning paths are reviewed (the guided demo's last step simulates the reviewer's sign-off). Once reviewed, **Send** opens an approval thread exactly like step 8.

**Say:** "The package is the output the client sees. Every fact in it still carries its source and whether it was live or demo, and every zoning statement shows who reviewed it."

**Why it matters:** The deliverable is generated from the same records, so it is never out of date and never retyped.

Close with the **Workspace** tab: the client, the project, the sites, the thread and the import are all there, each with its knowledge block, and everything you did landed in the tree without filing anything by hand.

---

## If something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| Badge says **Data: demo layers** and the map has no basemap tiles | No internet, or the GIS hosts are blocked. The app has switched to the embedded demo layers for the Lake Norman area. | Carry on; every step works on demo data and each fact says "demo". Say so out loud: "offline, so these are the demo layers". |
| Badge says **Data: unavailable (...)** and a search fails with "Live only mode: ... unavailable" | Settings has **Data mode: live only** and a service did not answer. | Settings > Data mode > **auto**, then run the search again. |
| Badge says **Data: live + demo fallback** | Most layers were live; one (often zoning in Huntersville, Cornelius or Davidson, or the self-storage supply estimate) used demo data. | Fine for the demo; the Layers & data tab shows which. |
| The top bar badge says **Rules engine**, or a criteria card says "compiled with the rules engine instead" | No language-model key is configured (the Settings model id is blank by default), or the stored key was rejected or the call failed. | Nothing to do; the rules engine understands every phrase in this script. Do not paste a key during a demo. |
| "I don't know [name] yet" after "save these for ..." | The client has not been set up. | Click the **Set up a client** chip it offers, or use a seeded client (Greenfork Market, Bluegill Savings Bank, Boxwood Self Storage) after running the guided demo's step 1. |
| "Nothing is tracked yet" | You promoted before tracking any site. | Open a site file, press **Track**, say it again. |
| The spreadsheet import says "spreadsheet parsing unavailable offline; export as CSV" | The xlsx reader could not be loaded and the built-in fallback could not read the workbook. | Save the sheet as CSV and drop that, or paste the rows. |
| The page is blank or the map never appears | The SDK did not load (file:// URL or a blocked CDN). | Serve the folder over http (`python3 -m http.server 8080`) and reload. |
| Something looks stuck | A long screen on a slow connection. | Wait for "Done in ..."; or press **Settings > Reset workspace** and start again from step 1 (it takes two minutes to get back here). |

On a phone or a narrow window the map is a short strip at the top, the chat takes the rest, draw tools sit behind the **Tools** button, and records open as a sheet from the bottom. Everything in this script works there too.
