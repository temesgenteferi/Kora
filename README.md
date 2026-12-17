# KORA Legal & Advisory

Brand identity and website for KORA, a legal and advisory firm in Addis Ababa and Johannesburg.

- `web/`: the site (Next.js, static export)
- `studio/`: brief, brand rules, references, section plan and every design decision (`decisions.md`)
- `Logos/`: the brand logo files, placed whole and never redrawn

## Run locally

```
cd web
npm install
npm run dev
```

## Deploy (Cloudflare Pages)

| Setting | Value |
|---|---|
| Root directory | `web` |
| Build command | `npm run build` |
| Output directory | `out` |
| Variables | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FORMSPREE_ID` (see `web/.env.example`) |

Stand-in photos and review screenshots are kept out of git on purpose, so the live site shows "Photo to come" placeholders until the real photos are added to `web/public/img/`.
