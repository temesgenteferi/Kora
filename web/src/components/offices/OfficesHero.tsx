import Link from "next/link";
import { BookButton } from "@/components/site/BookButton";
import { Label } from "@/components/Label";
import { Photo } from "@/components/Photo";
import { officeHref, offices, officesPage } from "@/lib/content";
import s from "./OfficesTop.module.css";

const Arrow = () => (
  <svg className={s.arrow} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

/** Offices hero: the headline row (as Team), then each city as a wide photo tile with its name over it, linking to its page. */
export function OfficesHero() {
  return (
    <section data-theme="light" data-ground="light" className={s.hero} aria-labelledby="offices-title">
      <div className={s.wrap}>
        <div className={`${s.grid} ${s.headTop}`}>
          <div className={s.intro}>
            <Label>Offices</Label>
            <h1 id="offices-title" className={s.title}>
              Two cities, <span>one working day.</span>
            </h1>
          </div>
          <div className={s.aside}>
            <p className={s.lede}>{officesPage.lede}</p>
            <BookButton arrow>Book a consultation</BookButton>
          </div>
        </div>
        <ul className={s.windows}>
          {offices.map((o) => (
            <li key={o.id}>
              <Link href={officeHref(o)} className={s.window}>
                <Photo src={o.heroPhoto.src} alt={o.heroPhoto.alt} focus={o.heroPhoto.focus} priority className={s.fill} />
                <span className={s.windowShade} aria-hidden="true" />
                <span className={s.windowText} data-theme="dark">
                  <span className={s.kicker}>{o.role}</span>
                  <span className={s.windowCity}>{o.city}</span>
                  <span className={s.windowLink}>
                    Visit the office
                    <Arrow />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
