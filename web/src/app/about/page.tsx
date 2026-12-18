import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { CtaCard } from "@/components/site/CtaCard";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { AboutHero } from "@/components/about/AboutHero";
import { WhyNow } from "@/components/about/WhyNow";
import { Leadership } from "@/components/about/Leadership";
import { Pillars } from "@/components/about/Pillars";
import { Corridor } from "@/components/about/Corridor";
import { Working } from "@/components/about/Working";
import s from "@/components/about/about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "KORA is a strategic legal partner for businesses, corporations and investors, working as one firm from Addis Ababa and Johannesburg.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About | KORA", description: "Clarity in complexity: the firm behind the decisions.", images: ["/og.png"] },
};

/**
 * About. The deeper version of Home's statement, with none of Home's sections repeated:
 * type-led hero, the four pillars, why now (five public reforms), the two cities as four figures, leadership (partner rows),
 * what working with KORA is like, and the page's own call to action. Layout after Harvey's company page.
 */
export default function About() {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <AboutHero />

        <section data-theme="light" data-ground="light" className={`${s.section} ${s.joined}`} aria-labelledby="pillars-title">
          <div className={s.wrap}>
            <div className={`${s.grid} ${s.headRow}`}>
              <div className={s.head}>
                <Label>What we are built on</Label>
                <Headline id="pillars-title" size="display-m" lead="Four pillars," tone="one way of working." />
              </div>
              <p className={s.headLede}>
                Our purpose is to help businesses move forward with clarity and confidence, through reliable legal guidance and strategic counsel.
              </p>
            </div>
            <Pillars />
          </div>
        </section>

        <WhyNow />

        <section data-theme="green" data-ground="green" className={s.section} aria-labelledby="corridor-title">
          <div className={s.wrap}>
            <div className={`${s.grid} ${s.headRow}`}>
              <div className={s.head}>
                <Label>Ethiopia and South Africa</Label>
                <Headline id="corridor-title" size="display-m" lead="Two cities." tone="One file." />
              </div>
              <p className={s.headLede}>
                We work from Addis Ababa and Johannesburg as one firm. A matter that crosses the border keeps one lead partner and one file, so nothing
                is lost between offices.
              </p>
            </div>
            <Corridor />
          </div>
        </section>

        <Leadership />

        <section data-theme="light" data-ground="light" className={`${s.section} ${s.joined}`} aria-labelledby="working-title">
          <div className={`${s.wrap} ${s.grid}`}>
            <div className={`${s.head} ${s.stickyHead}`}>
              <Label>Working with us</Label>
              <Headline id="working-title" size="display-m" lead="Less to read." tone="More to act on." />
            </div>
            <Working />
          </div>
        </section>

        <CtaCard
          joined
          flip
          id="about-cta-title"
          /* Stand-in from the generated set until the A1 photo (studio/photo-prompts.md) is made */
          photo={{
            src: "/img/about-cta.webp",
            alt: "Three colleagues walking together across a sunlit stone floor, seen from above",
            focus: "52% 45%",
            focusPhone: "52% 22%",
          }}
          label="Book a consultation"
          lead="See what clarity looks like"
          tone="on your own matter."
          text="Bring us one decision you are weighing up. A partner will tell you, in plain language, what matters and what to do next."
        />
      </main>
      <Footer />
    </>
  );
}
