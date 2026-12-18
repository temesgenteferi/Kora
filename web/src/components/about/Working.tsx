import { Reveal } from "@/components/Reveal";
import { about } from "@/lib/content";
import s from "./about.module.css";

const lower = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);

/** What working with KORA is like: what you get, with what it replaces underneath. */
export function Working() {
  return (
    <ol className={s.ways}>
      {about.contrasts.map((c, i) => (
        <Reveal as="li" key={c.kora} className={s.way}>
          <span className={s.wayNum}>{String(i + 1).padStart(2, "0")}</span>
          <div>
            <p className={s.wayTitle}>{c.kora}.</p>
            <p className={s.wayInstead}>Instead of {lower(c.instead)}.</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
