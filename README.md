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

## Deploy (Cloudflare Workers, static assets)

The site is static: `web/wrangler.jsonc` tells Cloudflare to publish `web/out`.

| Setting (Worker → Settings → Build) | Value |
|---|---|
| Root directory | `web` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Build variables | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FORMSPREE_ID` (see `web/.env.example`) |

The Worker's name in the dashboard must match `name` in `web/wrangler.jsonc`. Both variables are read at build time: after changing one, run a new build.

Stand-in photos and review screenshots are kept out of git on purpose, so the live site shows "Photo to come" placeholders until the real photos are added to `web/public/img/`.
