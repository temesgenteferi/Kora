import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { CtaCard } from "@/components/site/CtaCard";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Photo } from "@/components/Photo";
import { PracticeGrid } from "@/components/practice/PracticeGrid";
import { DecisionMap } from "@/components/practice/DecisionMap";
import s from "@/components/practice/practice.module.css";

export const metadata: Metadata = {
  title: "Practice areas",
  description:
    "Corporate, investment, finance, employment, regulatory and disputes: six areas of law from one team in Addis Ababa and Johannesburg.",
  alternates: { canonical: "/practice" },
  openGraph: { url: "/practice", title: "Practice areas | KORA", description: "Six areas of law, one team around your decision.", images: ["/og.png"] },
};

/**
 * Practice overview (v2). Deeper than Home's practice list, and none of Home's sections repeated:
 * split hero, a filterable index, and a map of where the practices meet. Booking stays in the header.
 */
export default function PracticeIndex() {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section data-theme="light" data-ground="light" className={s.splitHero} aria-labelledby="practice-title">
          <div className={`${s.wrap} ${s.grid}`}>
            <div className={s.splitHead}>
              <Label>Practice areas</Label>
              <Headline as="h1" id="practice-title" size="display-xl" lead="Six areas of law." tone="One team around your decision." className={s.splitTitle} />
              <p className={s.splitLede}>
                Pick the area your question sits in, or start from the decision and see which areas it touches. Either way, one partner leads it.
              </p>
            </div>
            <Photo
              src="/img/practice-hero.webp"
              alt="A lawyer with a briefcase walking along a sunlit stone colonnade"
              focus="50% 50%"
              className={s.splitPhoto}
              priority
            />
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={s.indexSection} aria-label="All practice areas">
          <div className={s.wrap}>
            <PracticeGrid />
          </div>
        </section>

        <section id="meet" data-theme="green" data-ground="green" className={s.meet} aria-labelledby="meet-title">
          <div className={s.wrap}>
            <div className={s.meetHead}>
              <Label>Where practices meet</Label>
              <Headline id="meet-title" size="heading-1" lead="Start from the decision," tone="not the area of law." />
            </div>
            <DecisionMap />
          </div>
        </section>

        <CtaCard
          label="Book a consultation"
          lead="Bring us the decision."
          tone="We bring the right partners."
          text="You don't need to know which area of law it falls under. Describe what you are weighing up, and one partner will lead it with the practices it needs."
        />
      </main>
      <Footer />
    </>
  );
}
