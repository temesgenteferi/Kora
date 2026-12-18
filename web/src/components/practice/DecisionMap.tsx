"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { decisions, practices, practiceHref } from "@/lib/content";
import s from "./practice.module.css";

/**
 * Where practices meet (new, built for KORA): choose a decision on the left, see the practice areas it
 * touches, in the order they come up, on the right. Vertical tabs; arrow keys move between them.
 */
export function DecisionMap() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const d = decisions[i];

  const go = (n: number) => {
    const next = (n + decisions.length) % decisions.length;
    setI(next);
    tabs.current[next]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      go(i + 1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      go(i - 1);
    }
  };

  return (
    <div className={s.map}>
      <div className={s.mapTabs} role="tablist" aria-orientation="vertical" aria-label="Decisions" onKeyDown={onKey}>
        {decisions.map((x, n) => (
          <button
            key={x.title}
            ref={(el) => {
              tabs.current[n] = el;
            }}
            type="button"
            role="tab"
            id={`decision-tab-${n}`}
            aria-selected={n === i}
            aria-controls="decision-panel"
            tabIndex={n === i ? 0 : -1}
            className={s.mapTab}
            onClick={() => setI(n)}
          >
            <span className={s.num}>{String(n + 1).padStart(2, "0")}</span>
            <span>{x.title}</span>
          </button>
        ))}
      </div>

      <div className={s.mapPanel} role="tabpanel" id="decision-panel" aria-labelledby={`decision-tab-${i}`} key={d.title}>
        <p className={s.mapLine}>{d.line}</p>
        <ol className={s.mapSteps}>
          {d.steps.map((st, n) => {
            const p = practices.find((x) => x.slug === st.slug)!;
            return (
              <li key={st.slug} style={{ ["--n" as string]: n }}>
                <span className={s.num}>{String(n + 1).padStart(2, "0")}</span>
                <Link href={practiceHref(p)} className={s.mapPractice}>
                  {p.name}
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </Link>
                <span className={s.mapText}>{st.d}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
