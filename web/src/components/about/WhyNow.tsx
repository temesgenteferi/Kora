"use client";

import { useEffect, useRef, useState } from "react";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { about, practices } from "@/lib/content";
import a from "./about.module.css";
import s from "./whyNow.module.css";

const practiceName = (slug: string) => practices.find((p) => p.slug === slug)?.name ?? "";
const reforms = about.reforms;
const total = String(reforms.length).padStart(2, "0");

/**
 * Why now, on warm black. The headline sits in three lines on the left with the large year under it; the lede and the
 * five reforms share one edge on the right. The year, counter and progress follow the reform in the middle of the view.
 */
export function WhyNow() {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section data-theme="dark" data-ground="dark" className={a.section} aria-labelledby="why-title">
      <div className={a.wrap}>
        <div className={`${a.grid} ${a.headRow} ${s.headThree}`}>
          <div className={a.head}>
            <Label>Why now</Label>
            <Headline id="why-title" size="display-m" lead="Ethiopia is opening." tone="The decisions are getting bigger." />
          </div>
          <p className={`${a.headLede} ${s.ledeLeft}`}>
            Five years of reform have changed who can invest, how money moves and how companies raise capital. Each change is a decision
            someone has to get right.
          </p>
        </div>
        <div className={`${a.grid} ${s.stickyBody}`}>
          <div className={s.stickyAside} aria-hidden="true">
            <p key={active} className={s.bigYear}>
              {reforms[active].year}
            </p>
            <p className={s.counter}>
              {String(active + 1).padStart(2, "0")} / {total}
            </p>
            <div className={s.progress}>
              <span style={{ transform: `scaleX(${(active + 1) / reforms.length})` }} />
            </div>
          </div>
          <ol className={s.stickyList}>
            {reforms.map((r, i) => (
              <li
                key={r.title}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                data-i={i}
                data-on={i === active ? "" : undefined}
                className={s.stickyRow}
              >
                <span className={s.rowYear}>{r.year}</span>
                <p className={s.rowTitle}>{r.title}</p>
                <p className={s.rowLine}>{r.line}</p>
                <a className={s.link} href={`/practice/${r.slug}`}>
                  {practiceName(r.slug)} <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
