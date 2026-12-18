import { Label } from "@/components/Label";
import { BookButton } from "@/components/site/BookButton";
import a from "./about.module.css";
import s from "./sections.module.css";

const lede =
  "KORA is a strategic legal partner for businesses, corporations and investors. We go beyond the legal question to help you navigate complexity, manage risk and decide with confidence.";

/** Type-led hero: the essence on one line, then the positioning, two facts and booking under a hairline. */
export function AboutHero() {
  return (
    <section data-theme="light" data-ground="light" className={a.hero} aria-labelledby="about-title">
      <div className={a.wrap}>
        <Label>About KORA</Label>
        <h1 id="about-title" className={s.oneLine}>
          Clarity <span>in complexity.</span>
        </h1>
        <div className={`${a.grid} ${s.factsRow}`}>
          <p className={s.factsLede}>{lede}</p>
          <dl className={s.facts}>
            <div>
              <dt>Offices</dt>
              <dd>Addis Ababa · Johannesburg</dd>
            </div>
            <div>
              <dt>Practice</dt>
              <dd>Six areas, one team</dd>
            </div>
          </dl>
          <div className={s.factsCta}>
            <BookButton arrow>Book a consultation</BookButton>
          </div>
        </div>
      </div>
    </section>
  );
}
