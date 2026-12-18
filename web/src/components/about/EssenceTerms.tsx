"use client";

import { useEffect, useRef, type ReactNode } from "react";
import s from "./essence.module.css";

/*
 * About hero artwork (option C, chosen 2026-12-18): the questions a real decision brings, set in the serif.
 * On arrival they fade back and one line remains: one decision, and what to do next.
 */

/** Sets data-in once mounted and in view, so the CSS can play the settle once. */
function Stage({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => (el.dataset.in = "true"), 400);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} aria-hidden="true">
      {children}
    </div>
  );
}

const TERMS = [
  "Sector eligibility",
  "Capital registration",
  "Investment licence",
  "Foreign exchange",
  "Repatriation",
  "Board approval",
  "Withholding tax",
  "Due diligence",
  "Work permits",
  "Security over assets",
  "Regulator consent",
  "Shareholder agreement",
  "Arbitration seat",
  "Employment terms",
  "Licence renewal",
];
export function EssenceTerms() {
  return (
    <Stage className={s.terms}>
      <p className={s.termList}>
        {TERMS.map((t, i) => (
          <span key={t} className={s.term} style={{ ["--d" as string]: `${i * 40}ms` }}>
            {t}
          </span>
        ))}
      </p>
      <p className={s.termResult}>
        <span className={s.termArrow}>→</span> One decision, and what to do next.
      </p>
    </Stage>
  );
}
