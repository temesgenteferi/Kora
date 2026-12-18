"use client";

import { useState } from "react";
import { BookButton } from "../site/BookButton";
import s from "./practice.module.css";

function Chevron({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** O&G "Has this happened to you?": one question at a time, a counter and arrows, and a way to ask it. */
export function QuestionSlider({ questions }: { questions: readonly string[] }) {
  const [i, setI] = useState(0);
  const n = questions.length;
  const pad = (x: number) => String(x).padStart(2, "0");

  return (
    <div className={s.slider}>
      <div className={s.sliderTop}>
        <p className={s.counter} aria-hidden="true">
          {pad(i + 1)} <span>/ {pad(n)}</span>
        </p>
        <div className={s.arrows}>
          <button type="button" className={s.arrow} aria-label="Previous question" onClick={() => setI((i - 1 + n) % n)}>
            <Chevron back />
          </button>
          <button type="button" className={s.arrow} aria-label="Next question" onClick={() => setI((i + 1) % n)}>
            <Chevron />
          </button>
        </div>
      </div>
      <p className={s.question} aria-live="polite" key={i}>
        <span className={s.srOnly}>
          Question {i + 1} of {n}:{" "}
        </span>
        {questions[i]}
      </p>
      <div className={s.progress} aria-hidden="true">
        {questions.map((q, k) => (
          <span key={q} data-on={k <= i} />
        ))}
      </div>
      <BookButton arrow>Ask us about it</BookButton>
    </div>
  );
}
