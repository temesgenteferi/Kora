# KORA — website brief

Status: **confirmed 2026-12-14** (step 1 of Website Studio done)

## Product
KORA, Legal & Advisory: a modern, full-service legal consultancy for businesses, corporations and investors. Primary market Ethiopia, with an office in South Africa. Positioned as a strategic legal partner, not a traditional firm.
Source: `KORA Brand Identity Brief.pdf`.

## Audience
- Business owners, executives and corporations
- Growing companies and established enterprises
- Local and international investors
- Institutions and businesses with cross-border legal needs

## Brand essence and message
- Essence: Clarity in Complexity.
- Core message: Legal insight for confident business decisions.
- Personality: intelligent, confident, progressive, dependable, approachable.
- Tone: clear, authoritative, precise; no legal jargon, no stiff corporate language.
- Identity route: Direction A, "The Clean Copy" (`kora-directions.html`), carried by the final logo in `Logos/` (K-bars symbol + serif KORA) and its palette: green #46614B, warm black #2B2723, off-white #FAF8F4, pale lime #F5FFDD.

## Goal of the site
- Primary action: **Book a consultation**, the call to action on every page.
- Quality target: Awwwards-level.

## Pages for launch
Home and Contact. Practice areas, about/team and insights appear as sections on Home, not separate pages, for launch.

## Content status
Placeholders, each marked as placeholder. No invented stats, testimonials or credentials presented as real.

## Language
English only.

## Stack and hosting
Next.js + TypeScript, App Router, CSS Modules on CSS tokens, static export. **Host: Cloudflare Workers with static assets** (root `web`, build `npm run build`, deploy `npx wrangler deploy`, config `web/wrangler.jsonc`). **Booking form: Formspree** (set `NEXT_PUBLIC_FORMSPREE_ID`). Domain still to choose (`NEXT_PUBLIC_SITE_URL`).
