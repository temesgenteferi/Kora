"use client";

import { useEffect, useRef, useState } from "react";
import { Label } from "../Label";
import { Headline } from "../Headline";
import { Button } from "../Button";
import { practices, practiceHref } from "@/lib/content";
import s from "./Practice.module.css";

/**
 * 4 · Practice (Quinn R8, R9). Six numbered rows on green; the row in the middle of the view is lit,
 * the rest stay muted. Each row is a native <details>, so it opens without JavaScript.
 */
export function Practice() {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLDetailsElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section id="practice" data-theme="green" data-ground="green" className={s.section} aria-labelledby="practice-title">
      <div className={s.wrap}>
        <div className={s.intro}>
          <Label>Practice</Label>
          <Headline id="practice-title" size="heading-1" lead="Full-service counsel," tone="one team." />
          <p className={s.lede}>Six areas of law, handled by people who talk to each other. Bring the whole matter and we staff it around the decision.</p>
          <Button variant="outline" href="/practice" arrow className={s.all}>
            All practice areas
          </Button>
        </div>
        <ol className={s.list}>
          {practices.map((p, i) => (
            <li key={p.name}>
              <details
                ref={(el) => {
                  rows.current[i] = el;
                }}
                data-index={i}
                data-active={active === i}
                className={s.row}
              >
                <summary className={s.summary}>
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.name}>{p.name}</span>
                  <span className={s.icon} aria-hidden="true" />
                </summary>
                <ul className={s.points}>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <Button variant="text" href={practiceHref(p)} arrow className={s.more}>
                  View practice
                </Button>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
