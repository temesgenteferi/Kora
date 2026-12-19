import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { CtaCard } from "@/components/site/CtaCard";
import { BookButton } from "@/components/site/BookButton";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Reveal } from "@/components/Reveal";
import { PartnerRows } from "@/components/team/PartnerRows";
import { offices, team, teamPage } from "@/lib/content";
import s from "@/components/team/team.module.css";

export const metadata: Metadata = {
  title: "Team",
  description: "The partners who lead KORA's work from Addis Ababa and Johannesburg, what each of them leads, and how your file is staffed.",
  alternates: { canonical: "/team" },
  openGraph: { url: "/team", title: "Team | KORA", description: "Know who is on your file.", images: ["/og.png"] },
};

const words = ["One", "Two", "Three", "Four", "Five", "Six"];

/**
 * Team. The deeper version of Home's portrait slider and About's partner rows, repeating neither:
 * type hero with facts, one editorial spread per partner, how a file is staffed (dark), joining KORA (sand),
 * and the page's own call to action.
 */
export default function TeamPage() {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section data-theme="light" data-ground="light" className={s.hero} aria-labelledby="team-title">
          <div className={s.wrap}>
            <Label>Team</Label>
            <h1 id="team-title" className={s.title}>
              Know who is <span>on your file.</span>
            </h1>
            <div className={`${s.grid} ${s.factsRow}`}>
              <p className={s.factsLede}>
                Every matter at KORA is led by a partner you can name before you book. Here is who they are, where they sit and what they lead.
              </p>
              <dl className={s.facts}>
                <div>
                  <dt>Partners</dt>
                  <dd>{words[team.length - 1]}, in two offices</dd>
                </div>
                <div>
                  <dt>Offices</dt>
                  <dd>{offices.map((o) => o.city).join(" · ")}</dd>
                </div>
              </dl>
              <div className={s.factsCta}>
                <BookButton arrow>Book a consultation</BookButton>
              </div>
            </div>
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={`${s.section} ${s.joined}`} aria-labelledby="partners-title">
          <div className={s.wrap}>
            <h2 id="partners-title" className={s.srOnly}>
              The partners
            </h2>
            <PartnerRows />
          </div>
        </section>

        <section data-theme="dark" data-ground="dark" className={s.section} aria-labelledby="staffing-title">
          <div className={s.wrap}>
            <div className={`${s.grid} ${s.headRow}`}>
              <div className={s.head}>
                <Label>How a file is staffed</Label>
                <Headline id="staffing-title" size="display-m" lead="Who does the work" tone="on your file." />
              </div>
            </div>
            <ol className={s.steps}>
              {teamPage.staffing.map((x, i) => (
                <Reveal as="li" key={x.t} className={s.step} delay={i * 80}>
                  <span className={s.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                  <p className={s.stepTitle}>{x.t}</p>
                  <p className={s.stepText}>{x.d}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section data-theme="sand" data-ground="sand" className={s.section} aria-labelledby="careers-title">
          <div className={`${s.wrap} ${s.grid} ${s.careers}`}>
            <div className={s.head}>
              <Label>Careers</Label>
              <Headline id="careers-title" size="display-m" lead="Lawyers who write" tone="for the client." />
            </div>
            <div className={s.careersBody}>
              <p>{teamPage.careers.text}</p>
              <a className={s.mail} href={`mailto:${teamPage.careers.email}`}>
                {teamPage.careers.email} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <CtaCard
          id="team-cta-title"
          label="Talk to a partner"
          lead="Start with the person"
          tone="who will stay on it."
          text="Tell us what you are deciding and which office suits you. A partner replies within one working day, before anything is signed."
          photo={{
            src: "/img/team-cta.webp",
            alt: "A partner listening across a polished meeting table, afternoon light on the wall behind her",
            focus: "64% 45%",
            focusPhone: "64% 40%",
          }}
          flip
        />
      </main>
      <Footer />
    </>
  );
}
