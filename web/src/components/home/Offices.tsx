import { Label } from "../Label";
import { Headline } from "../Headline";
import { Photo } from "../Photo";
import { Reveal } from "../Reveal";
import { officeHref, offices } from "@/lib/content";
import s from "./Offices.module.css";

/** 8 · Offices (Ivo R11). Two cities as photo cards; each opens its office page; full contact details live there and on Contact. */
export function Offices() {
  return (
    <section id="offices" data-theme="sand" data-ground="sand" className={s.section} aria-labelledby="offices-title">
      <div className={s.wrap}>
        <div className={s.head}>
          <Label>Offices</Label>
          <Headline id="offices-title" size="heading-1" lead="Two offices," tone="one corridor." />
        </div>
        <div className={s.grid}>
          {offices.map((o, i) => (
            <Reveal key={o.id} delay={i * 100} className={s.cell}>
              <a href={officeHref(o)} className={s.card}>
                <Photo src={o.photo} alt={`${o.city} office surroundings`} className={s.photo} />
                <span className={s.meta}>
                  <span className={s.role}>{o.role}</span>
                  <span className={s.city}>{o.city}</span>
                  <span className={s.line}>{o.line}</span>
                  <span className={s.more}>
                    Visit the office
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
