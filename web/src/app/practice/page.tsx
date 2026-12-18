import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { practices, practiceHref } from "@/lib/content";
import s from "./practice.module.css";

export const metadata: Metadata = {
  title: "Practice areas",
  description:
    "Corporate, investment, finance, employment, regulatory and disputes: six areas of law from one team in Addis Ababa and Johannesburg.",
  alternates: { canonical: "/practice" },
  openGraph: { url: "/practice", title: "Practice areas | KORA", description: "Six areas of law, one team around your decision.", images: ["/og.png"] },
};

/**
 * Practice overview: the deeper version of Home's practice list (brand rule 3). Each area shows its
 * summary and every service, then links on. No Home section is repeated; booking stays in the header.
 */
export default function PracticeIndex() {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section data-theme="light" data-ground="light" className={s.hero} aria-labelledby="practice-title">
          <div className={`${s.wrap} ${s.grid}`}>
            <div className={s.heroHead}>
              <Label>Practice areas</Label>
              <Headline as="h1" id="practice-title" size="display-l" lead="Six areas of law," tone="one team around your decision." className={s.title} />
            </div>
            <p className={s.lede}>Bring the whole matter. We staff it around the decision, not around a department.</p>
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={s.index} aria-label="All practice areas">
          <div className={s.wrap}>
            <ol className={s.indexList}>
              {practices.map((p, i) => (
                <li key={p.slug} className={`${s.grid} ${s.indexRow}`}>
                  <span className={s.indexNum}>{String(i + 1).padStart(2, "0")}</span>
                  <div className={s.indexHead}>
                    <h2 className={s.indexName}>
                      <Link href={practiceHref(p)}>{p.name}</Link>
                    </h2>
                    <p className={s.indexSummary}>{p.summary}</p>
                  </div>
                  <ul className={s.indexServices} aria-label={`${p.name} services`}>
                    {p.services.map((x) => (
                      <li key={x.t}>{x.t}</li>
                    ))}
                  </ul>
                  <Link href={practiceHref(p)} className={s.indexMore} aria-hidden="true" tabIndex={-1}>
                    View practice
                    <svg viewBox="0 0 16 16">
                      <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
