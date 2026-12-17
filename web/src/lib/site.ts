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

/** Public pages, in sitemap order. Review pages (/system…) are left out and kept from search. */
export const pages = [
  { path: "/", priority: 1, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
];
