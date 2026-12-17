"use client";

import { useRef } from "react";
import { Label } from "../Label";
import { useScrollProgress } from "./useScrollProgress";
import s from "./Statement.module.css";

const lead =
  "KORA is a strategic legal partner for businesses, corporations and investors. We help you navigate complexity, manage risk and make decisions with confidence, in Ethiopia, South Africa";
const tone = "and across the borders between them.";

/** 2 · Statement (O&G R4 text flow). Words go from 30% to full ink as the paragraph moves up the view. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  // starts when the paragraph's top is at 85% of the view, done when it reaches 25%
  useScrollProgress(ref, (_r, vh) => [vh * 0.85, vh * 0.25]);

  const words = [...lead.split(" ").map((w) => ({ w, tone: false })), ...tone.split(" ").map((w) => ({ w, tone: true }))];

  return (
    <section data-theme="sand" data-ground="sand" className={s.section} aria-labelledby="statement-label">
      <div className={s.wrap}>
        <Label as="h2" className={s.label}>
          <span id="statement-label">Who we are</span>
        </Label>
        <p ref={ref} className={s.text} style={{ ["--n" as string]: words.length }}>
          <span className="visually-hidden">
            {lead} {tone}
          </span>
          <span aria-hidden="true">
            {words.map((x, i) => (
              <span key={i} className={x.tone ? `${s.word} ${s.tone}` : s.word} style={{ ["--i" as string]: i }}>
                {x.w}{" "}
              </span>
            ))}
          </span>
        </p>
      </div>
    </section>
  );
}
