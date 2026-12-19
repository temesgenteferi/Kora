# KORA — references

Status: **steps 3–4 done; step 5 awaiting approval** (base: Outten & Golden, measured 2026-12-17) · Source: `Moodboard_Kora.pdf` + 5 links. Images extracted to `studio/moodboard/ref-NN.jpg`.

## Sites
| Site | What it is | Referenced for |
|---|---|---|
| outtengolden.com (O&G) | Employment law firm; serif display + sans, white/sand, deep teal ink | Hero + scroll animation, nav dropdown, CTA dropdown, text flow, about slider, news hero |
| quinngtl.com (Quinn) | International tax & legal advisory; dark brown, light serif, orange accents | Numbered scroll list, services section |
| harvey.ai | Legal AI; off-white, serif headings, editorial photography | FAQ, image layout, customer story slider |
| ivo.ai | Contract AI; warm beige, olive green, serif | Offices section, testimonial slider |
| amperos.com | Revenue AI; dark photo hero, serif, warm neutrals | Cards with CTA, context + logo strip, footer, hero text-flow link |

## Every reference, with its purpose
| # | Image | Site | Purpose (user's note) | For KORA |
|---|---|---|---|---|
| R1 | ref-14 | O&G | Hero and hero scroll animation | **Home hero.** Centred serif statement; image grows on scroll |
| R2 | ref-10 | O&G | Navigation menu dropdown. For KORA: on the right, next to the CTA; nav links instead of the search bar | **Nav.** Full-width mega menu with image tiles + link columns |
| R3 | ref-15 | O&G | CTA dropdown | **Book a consultation** menu: call, intake form, offices + hours |
| R4 | ref-13 | O&G | Text flow animation | **Intro statement.** Words fill from muted to ink on scroll |
| R5 | ref-12 | O&G | Slider on about page | **About / story** block, text + portrait slider |
| R6 | ref-02 | O&G | Hero and link | **Featured matter / insight** banner, full-bleed photo, serif headline, link |
| R7 | ref-01 | Amperos (captioned O&G) | Text flow and link | **Hero announcement pill** ("Case study" + scrolling text + arrow) |
| R8 | ref-17 | Quinn | Scroll slide and animation | **Practice list.** Intro sentence + numbered rows on dark ground |
| R9 | ref-08 | Quinn | Clean services section | **Practice detail.** Title left, bullet list right, ruled rows |
| R10 | ref-09 | Amperos | Cards with CTA | **Sector / audience cards** with key points + Learn more |
| R11 | ref-11 | Ivo | Offices section | **Offices:** Addis Ababa + Johannesburg cards with photo |
| R12 | ref-16 | Ivo | Slider | **Testimonial slider** (real quotes only, per brand rules) |
| R13 | ref-05 | Harvey | Slider and story section | **Client story** with portrait, quote, progress bars |
| R14 | ref-04 | Harvey | Clean layout, good use of image | **Section layout:** headline left, copy + CTA right, wide image below |
| R15 | ref-18 | Harvey | Clean FAQ section | **FAQ** accordion |
| R16 | ref-06 | Amperos | Context, middle horizontal line, logo slider | **Context strip** + rule + client/partner logo marquee |
| R17 | ref-07 | Amperos | Clean footer | **Footer:** closing CTA, logo, link columns |
| R18 | ref-03 | Harvey | *No caption* | Open: use-case tabs with a preview panel? |

## Notes
- Brand rules apply to R12, R13, R16: no invented testimonials or client logos. Until real ones exist these sections are either left out or built as clearly marked placeholders.
- Quinn's headline "Complex tax. Clear solutions." is very close to KORA's essence; KORA's copy must not echo it.

## Base candidates (step 4) — user picked A, Outten & Golden
- **A · Outten & Golden.** 7 of 18 references; a law firm with the same serif-and-sans structure, light ground, editorial restraint. Gives hero, nav, CTA menu, text flow and section rhythm.
- **B · Quinn.** Closest positioning (international advisory, cross-border); darker, more dramatic rhythm with numbered scroll lists. Fewer references (2).

---

# Base study: Outten & Golden (measured live, 2026-12-17)

Measured with scripts at 1440×900, 768×1024 and 375×812. Structure only: O&G's colours, fonts (Bradford LL display, Gerstner Programm sans), photos and copy are **not** taken.

## Grid
| | 1440 | 768 | 375 |
|---|---|---|---|
| Page max width | 1440 | — | — |
| Side margin | 30 | ~11 (scaled) | 19 |
| Columns | 16 | 16 | 8 |
| Gutter | 25 | 13.3 (scaled) | 7.7 (scaled) |
| Reading column | 1026 max (hero headline), 496 (6 cols) for side-by-side blocks, content often starts at col 2 (x=117) | | |

## Scaling (important)
O&G sets `html{font-size}` from the viewport (10px at 1440, 9.6px at 375) and everything is in rem, so the **whole page scales with width**. That shrinks phone body text to 11.5px. **KORA takes the proportions, not the method:** fluid `clamp()` with floors (body ≥16px, labels ≥13px, per our QA rule).

## Spacing (1440)
| Measure | Value | Rounded to scale |
|---|---|---|
| Section padding top / bottom | 120 / 120 (statement, cases), 160 / 160–184 (newsroom, recognition) | **120** and **160** |
| Label → headline | 37–57 (label 12px caps to 32–48px heading) | **40** (lands as 48 with line-height) |
| Headline → content | ~110–210 | **120** (large block gap) |
| Card / tile gap | 24 | **24** |
| Header height | 80 (fixed, transparent over hero) | **80** · 64 on phone |
| Logo inset | 64 from left, vertically centred | |

Rhythm: every section is a full-width colour band (white → yellow → grey → white → off-white → white → white); neighbouring white sections share one padding (160), they do not double. Backgrounds alternate to mark a change of subject, not every section.

## Type (1440, proportions)
| Role | Size / line-height | Tracking | Face | Notes |
|---|---|---|---|---|
| Hero h1 | 76 / 1.10 | −2% | serif display, 400 | centred, 1026 wide |
| Display statement (text flow) | 48 / 1.20 | −2% | serif display | full width, word-by-word reveal |
| Feature headline over photo | 56 / 1.20 | −2% | serif | client story |
| Section heading | 40 / 1.16 | −1% | sans 400 | |
| Sub heading | 32 / 1.15 | −1% | sans | |
| Card title | 24 / 1.40 | −1% | sans | |
| Big figure | 48 / 1.0 | −1% | sans | "By the numbers" |
| Body | 16 / 1.32 | 0 | sans | 14 / 1.7 in panels |
| Label | 12 / 1.0–1.4 | +10% | sans 500, uppercase | above every section heading |

Weights: display 400 only; sans 300–500. Italic serif exists but used sparingly.

## Shape
- Radius: **4** on buttons, inputs, pills; **0** on photos and menu tiles; hero image starts with a **64** rounded clip that opens to 0.
- Borders: 0.8px warm grey (#DEDAD3) on outline buttons; hairline rules between list rows.

## Buttons
| Type | Height | Padding | Radius | Text |
|---|---|---|---|---|
| Header CTA (outline) | 50 | 12 / 16 | 4 | 12px caps, +10% |
| Primary in panel (filled) | 50 | full width | 4 | 12px caps |
| Secondary in panel (outline) | 50 | full width | 4 | 12px caps |
| Filter pill | 31 | 7 / 12 | 4 | 12px |
Hover: colour + background, 0.3s `cubic-bezier(0.23,1,0.32,1)`.

## Nav
- Fixed 80px header, transparent; logo left (x=64), menu button left (x=30), search bar centre, Contact Us right.
- **For KORA (user's note):** menu trigger on the right next to Book a consultation; nav links replace the search bar.
- **Menu panel:** full-width sheet from the top, wipes down via `clip-path: inset(0 0 100%) → inset(0)`. Left: 2×2 image tiles 410×350, gap 24, starting 30px under the header. Right (x≈985): link groups, each a 12px caps label + 16/22 links on a 32px step, groups ~220 apart.
- **CTA panel ("Contact Us"):** same full-screen wipe, 0.4s. Left, cols 2–7 (496 wide): stacked 50px buttons, 16 apart: filled primary, then outlined. Right, cols 10–15: 14/24 text with hours, phone number large (31px).
- Phone: header 64, menu button + logo + CTA; a bottom-fixed search bar (121px) — KORA drops this.

## Imagery
- Hero photo 1282×775 (~5:3), `object-fit: cover`, no overlay; news cards with text over photo bottom-left; 2×2 square-ish tiles in the menu; client-story portrait 596 wide beside a 56px serif headline.

## Motion
- Smooth scroll: **Lenis**.
- **Hero (R1):** section is 300vh; headline stays pinned while the photo below opens: `clip-path: inset(0 20% 20% round 64px)` + `scale(.9)` → `inset(0)` + `scale(1)`, complete after ~1 viewport of scroll.
- **Text flow (R4):** the statement is split into ~320 spans; each goes opacity **0.3 → 1** scrubbed by scroll, with a 3–4 span soft edge.
- Panels: clip-path wipes, 0.4s.
- Easing in use: `cubic-bezier(0.23,1,0.32,1)` (UI), `cubic-bezier(0.625,0.05,0,1)` (big reveals), a spring `linear()` for small pops. Durations 0.15 / 0.3 / 0.4 / 0.6 / 0.75 / 1 / 1.2s.

## Breakpoints
Two layouts: desktop (≥ ~768, 16 cols) and phone (8 cols). Between them the page just scales.

## Carried into KORA's system (proposal for step 5)
- 16-col grid (8 on phone), 1440 max, 30px margins (clamp 20–30), 24px gutter.
- Spacing scale: 4, 8, 12, 16, 24, 32, 40, 56, 80, 120, 160.
- Type proportions above, set in Newsreader (display/serif roles) and Geist (sans roles), labels in Geist Mono instead of tracked caps sans — the brand label style.
- Radius 4 / 0, with the 64px hero clip opening to 0.
- Fixed 80px header, clip-path panels, Lenis smooth scroll, hero clip-open, text-flow reveal, the same easing pair.

## Saved patterns (built, reviewed, not used yet)

| Pattern | Files | What it does | Good for | Notes |
|---|---|---|---|---|
| **Horizontal track** (2026-12-19) | `studio/patterns/horizontal-track/Track.tsx`, `track.module.css` | The section pins while scrolling down slides a row of large cards sideways; each card has a kicker ("01 / 05"), a big figure or year, a serif title, one line and a link. Tablet and phone fall back to a swipe row with snap; reduced motion gets the swipe row too. | Timelines, case studies, a process with 4–8 steps, insights rail | Was option B for About "Why now" (green). Don't place it next to another section on the same ground. Pinned height = viewport + track overflow, so travel ends exactly when it unpins. QA flags the off-screen cards as "over": expected. |
| **About hero explorations** (2026-12-19) | `studio/patterns/about-hero-explorations/HeroExplorations.tsx`, `heroExplorations.module.css` | Nine scroll-driven heroes on one headline: A Opening frame (photo window opens to full width), F Zoom out (chosen, live), H Slices (photo settles in three slices), B Window in the headline, C Stage (full-screen photo, headline rises), D Parting (headline splits, photo opens between), E Photo in the letters, G Masked lines + moving band, I Into focus (blur to sharp). All share one `useProgress` hook writing `--p` (0–1). | Any page hero that needs motion; A and H were the other favourites | E needs a mid-tone photo (bright areas force a 0.55 overlay to keep 3:1). I hides the H1 until scroll: start with less blur. D is centred, an exception to left alignment. Copy in with the hook from `web/src/components/about/useScrollProgress.ts`. |
