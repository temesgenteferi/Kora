"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { about } from "@/lib/content";
import s from "./about.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The four brand pillars as a horizontal accordion (Quinn "What drives us"). The open panel widens and shows
 * its text; hover, focus, click or the arrow keys move it. Below 900px it is a plain stacked list, all open.
 */
export function Pillars() {
  const [open, setOpen] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = about.pillars.length;
    const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % n : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + n) % n : -1;
    if (next < 0) return;
    e.preventDefault();
    setOpen(next);
    refs.current[next]?.focus();
  };

  return (
    <ul className={s.pillars}>
      {about.pillars.map((p, i) => (
        <li key={p.name} className={s.pillar} data-open={open === i || undefined} onMouseEnter={() => setOpen(i)}>
          <h3 className={s.pillarHead}>
            <button
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              className={s.pillarBtn}
              aria-expanded={open === i}
              aria-controls={`pillar-${i}`}
              onClick={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className={s.pillarNum}>{pad(i + 1)}</span>
              <span className={s.pillarName}>{p.name}</span>
            </button>
          </h3>
          <div id={`pillar-${i}`} className={s.pillarBody}>
            <p className={s.pillarLine}>{p.line}</p>
            <p className={s.pillarPractice}>
              <span className={s.pillarTag}>In practice</span>
              {p.practice}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
