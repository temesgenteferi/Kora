import { about } from "@/lib/content";
import { Reveal } from "../Reveal";
import s from "./about.module.css";

/** "Instead of / With KORA" (O&G "Working with O&G"): four rows, the KORA side in full ink. */
export function Contrasts() {
  return (
    <div className={s.contrasts}>
      <div className={s.contrastHead} aria-hidden="true">
        <span>Instead of</span>
        <span>With KORA</span>
      </div>
      <ol className={s.contrastList}>
        {about.contrasts.map((c, i) => (
          <Reveal as="li" key={c.kora} className={s.contrast} delay={i * 80}>
            <p className={s.instead}>
              <span className={s.srOnly}>Instead of: </span>
              {c.instead}
            </p>
            <svg className={s.contrastArrow} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <p className={s.kora}>
              <span className={s.srOnly}>With KORA: </span>
              {c.kora}
            </p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
