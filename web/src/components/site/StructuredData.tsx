import { site } from "@/lib/site";
import { offices } from "@/lib/content";

/**
 * schema.org LegalService for search engines. Only confirmed facts: name, site, description and the two cities.
 * Add address, phone and logo once KORA confirms them (they are placeholders today).
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: site.fullName,
    url: site.url,
    description: site.description,
    areaServed: [
      { "@type": "Country", name: "Ethiopia" },
      { "@type": "Country", name: "South Africa" },
    ],
    location: offices.map((o) => ({ "@type": "Place", name: `${site.name} ${o.city}`, address: { "@type": "PostalAddress", addressLocality: o.city } })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
