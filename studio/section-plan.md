# KORA: section plan

Status: **confirmed** 2026-12-17 (user: "Let's start building"); first iteration built (step 7)

Pages for launch: **Home** and **Contact** (brief). Every value comes from the approved system (`web/src/styles/tokens.css`).
Each section has one job. "Ref" points to `studio/references.md`. "P#" is a photo slot; all photos are marked placeholders until the user's photos arrive, and no photo is used twice.

Grounds: **Paper** (light), **Sand**, **Green**, **Warm black** (dark). Neighbours on the same ground share one gap.

---

## Site-wide

| Part | Job | Ref | Content | Notes |
|---|---|---|---|---|
| Header | Find your way, book from anywhere | R2 | Logo · Practice, Approach, Offices, Contact · Menu · Book a consultation | Fixed 80px (64 phone); takes the ground of the section under it; on scroll down hides, on scroll up returns. |
| Menu panel | All destinations in one view | R2 | Left: four typographic tiles on Stone (01 Practice, 02 How we work, 03 Team, 04 Offices), each with a one-line summary. Right: link columns (practice areas; Contact; offices with phone) | Wipes down from the top (400ms, reveal ease). **No photos**, so no photo repeats a section's. Under 1024 the header links live here. |
| Booking panel | The fastest way to start | R3 | Three wide buttons: Book online (→ Contact form), Call Addis Ababa, Call Johannesburg. Right: office hours and response time | Same wipe. Phone numbers and hours are placeholders, marked. |
| Footer | Close every page the same way | R17 | Logo, one-line positioning, link columns (Practice, Firm, Contact), both offices, legal line, © | Warm black. Sits under the closing section on Home; alone on Contact. |

---

## Home

| # | Section | Ground | Job (one line) | Ref | Content | Component / motion | Photo |
|---|---|---|---|---|---|---|---|
| 1 | **Hero** | Paper | State the promise and offer the main action | R1, R7 | One eyebrow line "Legal & advisory · Addis Ababa · Johannesburg". H1 centred at page width in two lines: "Legal insight for confident / business decisions." (first line fills the page). Support line, Book a consultation + Our practice. Option B, 2026-12-19 | Centred hero. Photo below starts as an inset rounded frame (64px) and opens to full width over one screen of scroll (scrubbed, reduced motion shows it open) | **P1** · Addis Ababa business district or a meeting room with daylight, wide 16:9 |
| 2 | **Statement** | Sand | Say who KORA is and why it's different, in one paragraph | R4 | display-m: "KORA is a strategic legal partner for businesses, corporations and investors… *and across the borders between them.*" | Text flow: words go from 30% to full ink as you scroll | none |
| 3 | **Who we work with** | Paper | Let each reader see themselves | R10 | Three cards: Businesses, Investors, Institutions; 3 points each; "Discuss your matter" opens the booking panel | Card (subgrid rows). Cards rise in on entry (750ms, stagger 80ms) | none |
| 4 | **Practice** | Green | Show the full range in one scan | R8, R9 | Sticky left: label, "Full-service counsel, *one team.*", short line. Right: six numbered rows (Corporate & commercial, Investment & market entry, Banking & finance, Employment, Regulatory & compliance, Disputes); each opens to three plain-language points | Numbered list; the row in view brightens, others stay muted (Quinn scroll); rows are `details` so they work without JS | none |
| 5 | **How we work** | Paper | Show what working with KORA is like, step by step | R14, R18 | Head: "Clear advice *for complex markets.*" left; copy + Book right. Below: four tabs: 1 Consultation, 2 Scope and fee, 3 Advice, 4 Follow-through; each tab shows a short paragraph and a document-style preview card (what you receive at that step) | Harvey layout + tabs with a preview panel; tabs auto-advance every 6s until touched; arrow keys work | **P2** · wide image under the head: a working session, hands and documents, 16:7 |
| 6 | **Team** | Paper | Put faces to the firm | R5 | Left: "People who read the detail, *so you can see the decision.*" + short firm story. Right: slider of partner portraits with name, role, practice | Text + portrait slider (drag, arrows, keys) | **P3, P4, P5** · partner portraits, 4:5. Names: "Partner name to come", marked |
| 7 | **Insight** | Paper (full-bleed photo) | Show KORA thinks ahead | R6 | Full-bleed photo; bottom-left: label "Insight · placeholder", serif headline "Entering Ethiopia: *what changes in 2027*", "Read the guide" link | Feature banner; photo slow-scales 1.06 → 1 on entry | **P6** · Ethiopian industry or infrastructure, 21:9 |
| 8 | **Offices** | Sand | Show where KORA is and how to reach each office | R11 | Intro line + two cards: Addis Ababa (head office), Johannesburg (South Africa office); each: photo, one line, "Get directions" | Office cards, photo inside the card | **P7** Addis Ababa, **P8** Johannesburg, 3:2 |
| 9 | **FAQ** | Paper | Answer what stops people booking | R15 | 5 questions: What happens in a first consultation? How are fees set? Do you work across Ethiopia and South Africa? Which languages do you advise in? Is what I share confidential? Answers are drafts, marked | Accordion on native `details`, one open at a time | none |
| 10 | **Closing** | Warm black | Ask for the consultation one last time | — | "Talk to us before the decision, *not after.*" Book a consultation + Our offices; both offices listed right | Closing section, then footer on the same ground | none |

**Held until real content exists (brand rule 2):** client testimonial slider (R12), client story (R13), client logo strip (R16). They will be added as sections when real quotes and approved logos arrive; nothing is invented in their place.

---

## Contact

| # | Section | Ground | Job (one line) | Ref | Content | Component / motion | Photo |
|---|---|---|---|---|---|---|---|
| 1 | **Page hero** | Paper | Confirm this is where you book | R1 (smaller) | Label "Contact". H1 display-l: "Book a consultation, *we reply within one working day.*" (response time placeholder, marked) | Page hero, left aligned | none |
| 2 | **Booking form** | Paper, form on Stone | Collect what KORA needs to prepare | — | Form: name, company, email, phone, country, matter type (the six practices + "Not sure"), preferred office, message, consent. Side: "What happens next" in three short steps | Form with inline validation and a sent state; handler chosen at build (static-friendly) | none |
| 3 | **Offices in detail** | Sand | Everything needed to call or visit | — | Two columns: address, phone, email, hours, "Open in Maps" per office. All placeholders, marked | Plain detail list, **no photos** (Home already shows the offices) | none |
| 4 | Footer | Warm black | — | R17 | as site-wide | | |

---

## Duplicate check (whole site)

- **Photos:** P1–P8 are each used once. Menu tiles and Contact offices use no photos.
- **Headlines:** each used once. "Clear advice for complex markets" (How we work), "Talk to us before the decision" (closing, Home only), "Legal insight for confident business decisions" (hero only). The system-page samples are not part of the site.
- **Offices:** Home shows them as photo cards (where and why); Contact as a detail list (how to reach). Different job, different form, different copy.
- **Booking:** header button and closing section open the booking panel; the panel's "Book online" leads to the Contact form. One form on the site.
- **Practice:** full list once (Home 4); the menu links into it, the form's select reuses the names only.

## Photo slots

| Slot | Where | Subject | Ratio | Focal point |
|---|---|---|---|---|
| P1 | Home hero | Addis Ababa business district or daylight meeting room | 16:9 | centre, phone: 60% 50% |
| P2 | How we work | Working session, documents, hands | 16:7 | centre |
| P3–P5 | Team | Partner portraits | 4:5 | face, top third |
| P6 | Insight | Ethiopian industry or infrastructure | 21:9 | left third (text sits bottom-left) |
| P7 | Offices | Addis Ababa | 3:2 | centre |
| P8 | Offices | Johannesburg | 3:2 | centre |

## Open questions

1. Is a 2027 market-entry guide real or planned? If not, section 7 shows a marked placeholder topic.
2. Response time and office hours for the booking panel and Contact page.
3. Partner names, roles and portraits (P3–P5).

## Practice areas (v2, 2026-12-18): deeper than Home, no Home sections repeated

Home already has: photo-opening hero, text-flow statement, audience cards, green numbered practice list, process tabs, team slider, insight banner, offices, FAQ, closing band. None of those come back here; booking stays in the header.

**/practice** (overview)
1. Split hero · Paper · O&G Issues: title + lede + jump list left, tall photo right (spare 09b)
2. Practice index · Paper · O&G Issues grid: filter by client (All / Businesses / Investors / Institutions); six tiles, two of them photo tiles (spares 03, 08), the rest on stone; filtered-out tiles fade
3. Where practices meet · Green · new: pick a decision (entering Ethiopia, raising finance, restructuring, a deal going wrong) and see which practices it touches, in order, each linking to its page

**/practice/[slug]** (six pages, one template)
1. Title hero · Sand · O&G issue page: centred label "Practice 02 / 06", large title, summary
2. Advice + sticky aside · Paper · O&G article layout + Quinn rows: intro set large, then five service rows that brighten as they cross the middle of the view; aside on stone with lead partner (small portrait), who it is for, offices, booking
3. Is this your question? · Warm black · O&G "Has this happened to you?": one question at a time, arrows and 1 / 3 counter, "Ask us about it" opens booking
4. Often paired with · Paper · O&G related issues: two large links to related practices + link to all areas

No photo, headline or statement repeats across pages.

## About (2026-12-18): the firm behind the decisions, deeper than Home, no Home sections repeated

Home's section types, none of which come back here: centred hero with opening photo, text-flow statement, audience cards, numbered practice list, process tabs, team slider, insight banner, office photo cards, FAQ, closing band.

References studied live: O&G About (label + big serif statement, split text and photo, "Three offices. One O&G."), Quinn About (two-line typographic H1, "What drives us" values row).

| # | Section | Ground | Job (one line) | Ref | Content | Component / motion | Photo |
|---|---|---|---|---|---|---|---|
| 1 | **Zoom-out hero** | Paper | Say what KORA stands for, with one strong opening image | Awwwards scroll heroes | Opens on a full-screen photo; scrolling shrinks it into a framed picture and uncovers label "About KORA" + H1 "Clarity in complexity." above it. Then positioning lede, facts (Offices; Practice), Book a consultation | Hero F of nine, chosen 2026-12-19; pinned 200vh stage; reduced motion shows the end state | about-hero.webp (generated stand-in, used once) |
| 2 | **Pillars** | Paper, panels on Stone | Show the four things the firm is built on | Quinn "What drives us" | Expertise, Clarity, Integrity, Forward thinking (brief §6), each with a line and "In practice" | New: horizontal accordion, the open panel widens and shows its text; click, hover or arrow keys; stacked list on phones | none |
| 2b | **Why now** | Warm black | Show why the advice matters now | new | "Ethiopia is opening. The decisions are getting bigger." (three lines), lede on the right. Five public reforms 2020–2025 scroll on the right, each linking to its practice; a large year, "01 / 05" counter and progress line hold still on the left and follow the reform in view | A2 "Sticky year", chosen 2026-12-19; stacks with the year above each reform below 1024 | none |
| 3 | **Corridor** | Green | Show one firm across two markets | Harvey figures on hairline rows | "Two cities. One file." with lede, then four figures on hairline rows: 2 offices, 4,085 km, 1 hour, 1 partner, each with one plain sentence | Version A "Editorial", chosen 2026-12-18; rows reveal on entry | none |
| 3b | **Leadership** | Paper | Put names to the promise that one partner stays on the file | Hover-reveal name lists | Label + H2 "The partners who stay on the file." + lede; three numbered rows (name, role, practice link); portrait follows the cursor on hover, small portrait per row on touch; Meet the team link | Option A of four, chosen 2026-12-19 | Home team portraits (SAMPLE), hover only |
| 4 | **Working with us** | Paper | Show what working with KORA is like | Harvey sticky heading beside a list | "Less to read. More to act on." pinned on the left; four numbered statements on the right, each with a small "Instead of …" line | Sticky heading on desktop, stacks below 1024 | none |
| 5 | **CTA card** | Paper | The page's one action | shared CtaCard | "See what clarity looks like / on your own matter." | CtaCard, joined | shared CTA photo |

Nav: header "Approach" becomes "About" (How we work stays reachable from the menu and footer). Footer Firm column gets About.

## Team (`/team`), built 2026-12-19

The deeper version of Home's portrait slider and About's partner rows; repeats neither.

| # | Section | Ground | Job | Content | Photo |
|---|---|---|---|---|---|
| 1 | **Type hero** | Paper | Promise that every file has a named partner | Label "Team", H1 "Know who is on your file.", lede, facts (Partners; Offices), Book a consultation | none |
| 2 | **Partner spreads** | Paper (joined) | Introduce each partner properly | One spread per partner, portrait and words alternating sides: number, role · office, name (links to profile), first bio paragraph, practices they lead, "{First}'s profile" | Team portraits (SAMPLE) |
| 3 | **How a file is staffed** | Dark | Explain who does the work | Three steps: one partner leads; a small team does the work; the other office joins the file | none |
| 4 | **Careers** | Sand | Invite lawyers to apply | H2 "Lawyers who write for the client.", what KORA looks for, careers email (SAMPLE) | none |
| 5 | **CTA card** | Paper | Book a partner | "Start with the person who will stay on it." | team-cta.webp (stand-in, repeats Home's approach photo; prompt in photo-prompts.md) |

## Partner profile (`/team/[slug]`), built 2026-12-19

| # | Section | Ground | Content |
|---|---|---|---|
| 1 | **Portrait hero** | Paper | Breadcrumb "Team / 0n of 03", role · office, H1 name, line, "Book with {First}"; portrait on the right, top aligned with the breadcrumb |
| 2 | **Profile** | Paper (joined) | Bio (serif lead + paragraph), "What {First} works on" (services of the practices they lead, ServiceRows); sticky "At a glance" aside: role, office, leads, email, Book |
| 3 | **Other partners** | Paper (joined) | The other two partners as small portrait tiles linking to their profiles |
| 4 | **CTA card** | Paper (joined) | "Start with the partner who will stay on it." with the shared Team photo |

## Offices (`/offices`), added 2026-12-19

The deeper version of Home's two office cards and Contact's detail list, repeating neither. No photos on the overview: each city's photo belongs to its own page.

| # | Section | Ground | Content | Component |
|---|---|---|---|---|
| 1 | Hero | Light | "Two cities, *one working day.*" Two columns: role, city, **live local time + open/closed**, one line, link to the city page | LiveTime |
| 2 | Working hours | Light | "Eight hours a day *both offices are open.*" Each office's hours as a bar on one shared day (Addis Ababa time), overlap shaded, a live "Now" line on weekdays | HoursBar |
| 3 | Where to start | Warm black | "Which office *leads your file.*" Four situations → the office that leads them (SAMPLE routing) | Route rows |
| 4 | CTA | Light | "Meet the partner on your file, *in either city.*" | CtaCard, `offices-cta.webp` (stand-in) |

## Office page (`/offices/[id]`)

| # | Section | Content |
|---|---|---|
| 1 | Hero | Crumbs, role, city (capped 112px so it stays one line), line, live time, "Book in {city}", city photo (P7/P8, its identity image, like a partner's portrait) |
| 2 | The office | What it covers + how to visit (SAMPLE), practices led from here (derived from the partners based there); sticky Visit card: address + Open in Maps, hours, phone (plain text), email, Book |
| 3 | Partners in {city} | Partner tiles |
| 4 | The other office | One wide link band with its live time |
| 5 | CTA | CtaCard, flipped |
