/**
 * Site-wide facts for metadata, sitemap and robots.
 * PLACEHOLDER: the domain is not chosen yet (studio/brief.md: host later). Set NEXT_PUBLIC_SITE_URL at build time
 * once it is; until then links in the sitemap and social tags point at this placeholder.
 */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kora.example").replace(/\/$/, ""),
  name: "KORA",
  fullName: "KORA Legal & Advisory",
  title: "KORA | Legal & Advisory in Ethiopia and South Africa",
  description:
    "Legal insight for confident business decisions. KORA advises businesses, corporations and investors in Ethiopia, South Africa and across the borders between them.",
  locale: "en",
};

/** Practice page slugs (kept here because content.ts imports this file); must match practices in content.ts. */
const practiceSlugs = ["corporate-commercial", "investment-market-entry", "banking-finance", "employment", "regulatory-compliance", "disputes"];

/** Partner profile slugs; must match team in content.ts. */
const officeSlugs = ["addis-ababa", "johannesburg"];
const teamSlugs = ["dawit-alemu", "naledi-mokoena", "yonas-bekele"];

/** Public pages, in sitemap order. Review pages (/system…) are left out and kept from search. */
export const pages = [
  { path: "/", priority: 1, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/practice", priority: 0.9, changeFrequency: "monthly" as const },
  ...practiceSlugs.map((slug) => ({ path: `/practice/${slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  { path: "/team", priority: 0.8, changeFrequency: "monthly" as const },
  ...teamSlugs.map((slug) => ({ path: `/team/${slug}`, priority: 0.6, changeFrequency: "monthly" as const })),
  { path: "/offices", priority: 0.7, changeFrequency: "monthly" as const },
  ...officeSlugs.map((slug) => ({ path: `/offices/${slug}`, priority: 0.6, changeFrequency: "monthly" as const })),
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
];
