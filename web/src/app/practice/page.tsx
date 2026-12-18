import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Card } from "@/components/Card";
import { Reveal } from "@/components/Reveal";
import { Closing } from "@/components/home/Closing";
import { practices, practiceHref } from "@/lib/content";
import s from "./practice.module.css";

export const metadata: Metadata = {
  title: "Practice areas",
  description:
    "Corporate, investment, finance, employment, regulatory and disputes: six areas of law from one team in Addis Ababa and Johannesburg.",
  alternates: { canonical: "/practice" },
  openGraph: { url: "/practice", title: "Practice areas | KORA", description: "Six areas of law, one team around your decision.", images: ["/og.png"] },
};

const staffing = [
  { t: "One partner leads", d: "A partner owns your matter from the first call and is the person you speak to throughout." },
  { t: "Specialists join when needed", d: "If a contract raises a tax, employment or licensing question, the right colleague joins without a new brief." },
  { t: "One scope, agreed first", d: "Every area the matter touches is in one written scope and fee, agreed before work starts." },
];

/** Practice overview: hero, six cards, how matters are staffed (green), closing. */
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

        <section data-theme="light" data-ground="light" className={s.cardsSection} aria-label="All practice areas">
          <div className={s.wrap}>
            <ul className={s.cards}>
              {practices.map((p, i) => (
                <Reveal key={p.slug} as="li" delay={(i % 3) * 80} className={s.cell}>
                  <Card label={String(i + 1).padStart(2, "0")} title={p.name} points={[...p.points]} href={practiceHref(p)} cta="View practice" />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section data-theme="green" data-ground="green" className={s.staff} aria-labelledby="staff-title">
          <div className={`${s.wrap} ${s.grid}`}>
            <div className={s.staffHead}>
              <Label>How matters are staffed</Label>
              <Headline id="staff-title" size="heading-1" lead="Most decisions touch" tone="more than one area of law." />
            </div>
            <ol className={s.staffList}>
              {staffing.map((x, i) => (
                <li key={x.t}>
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.itemTitle}>{x.t}</span>
                  <span className={s.itemText}>{x.d}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Closing label="Not sure which area?" lead="Describe the decision," tone="we will find the right people." />
      </main>
      <Footer />
    </>
  );
}
