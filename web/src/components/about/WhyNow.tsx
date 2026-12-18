import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Reveal } from "@/components/Reveal";
import { about, practices } from "@/lib/content";
import a from "./about.module.css";
import s from "./sections.module.css";

const practiceName = (slug: string) => practices.find((p) => p.slug === slug)?.name ?? "";

/** Why now: five public reforms, each linked to the practice it touches. */
export function WhyNow() {
  return (
    <section data-theme="sand" data-ground="sand" className={a.section} aria-labelledby="why-title">
      <div className={a.wrap}>
        <div className={`${a.grid} ${a.headRow}`}>
          <div className={a.head}>
            <Label>Why now</Label>
            <Headline id="why-title" size="display-m" lead="Ethiopia is opening." tone="The decisions are getting bigger." />
          </div>
          <p className={a.headLede}>
            Five years of reform have changed who can invest, how money moves and how companies raise capital. Each change is a decision
            someone has to get right.
          </p>
        </div>
        <ol className={s.timeline}>
          {about.reforms.map((r, i) => (
            <Reveal as="li" key={r.title} className={s.step} delay={i * 80}>
              <span className={s.stepYear}>{r.year}</span>
              <span className={s.stepDot} aria-hidden="true" />
              <p className={s.stepTitle}>{r.title}</p>
              <p className={s.stepLine}>{r.line}</p>
              <a className={s.stepLink} href={`/practice/${r.slug}`}>
                {practiceName(r.slug)} <span aria-hidden="true">→</span>
              </a>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
