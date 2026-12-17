"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Label } from "../Label";
import { Headline } from "../Headline";
import { Photo } from "../Photo";
import { Reveal } from "../Reveal";
import { BookButton } from "../site/BookButton";
import s from "./Approach.module.css";

const steps = [
  {
    title: "Consultation",
    text: "A first conversation about the decision in front of you, not a sales call. You leave knowing which questions matter.",
    doc: "Consultation note",
    rows: [["Matter", "Market entry"], ["Decision", "Structure and timing"], ["Open questions", "Three"], ["Next", "Scope and fee"]],
  },
  {
    title: "Scope and fee",
    text: "Before work starts, we put in writing what we will do, who will do it and what it will cost.",
    doc: "Engagement letter",
    rows: [["Scope", "Defined deliverables"], ["Team", "Named lawyers"], ["Fee", "Fixed or capped"], ["Timeline", "Agreed dates"]],
  },
  {
    title: "Advice",
    text: "Advice you can act on: the options, the risks in plain words and what we recommend.",
    doc: "Advice memo",
    rows: [["Options", "Compared side by side"], ["Risks", "Ranked by likelihood"], ["Recommendation", "One, with reasons"], ["Length", "Short enough to read"]],
  },
  {
    title: "Follow-through",
    text: "We stay with the matter through filings, negotiations and the questions that come after.",
    doc: "Matter tracker",
    rows: [["Filings", "Tracked"], ["Negotiation", "Led or supported"], ["Closing", "Checked"], ["Review", "After 90 days"]],
  },
];

const DURATION = 6000;

/**
 * 5 · How we work (Harvey R14 layout, R18 tabs). Head left, copy and action right, wide photo,
 * then four steps with a preview of what you receive. Auto-advances until touched; arrow keys move.
 */
export function Approach() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const choose = (i: number, focus = false) => {
    setAuto(false);
    setStep(i);
    if (focus) tabs.current[i]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const n = steps.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      choose((step + 1) % n, true);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      choose((step - 1 + n) % n, true);
    }
  };

  const running = auto && inView;
  const current = steps[step];

  return (
    <section id="approach" data-theme="light" data-ground="light" className={s.section} aria-labelledby="approach-title">
      <div className={s.wrap}>
        <div className={s.head}>
          <Label>How we work</Label>
          <Headline id="approach-title" size="display-l" lead="Clear advice" tone="for complex markets." />
        </div>
        <div className={s.side}>
          <p className={s.body}>
            We combine legal expertise with commercial understanding, so the advice fits the decision in front of you, not just the law behind it.
          </p>
          <BookButton arrow>Book a consultation</BookButton>
        </div>

        <Reveal className={s.photoWrap}>
          <Photo
            src="/img/temp/p2-approach.webp"
            alt="A client listens closely during a meeting, seen past a colleague's shoulder"
            focus="50% 40%"
            className={s.photo}
          />
        </Reveal>

        <div ref={root} className={s.steps}>
          <div role="tablist" aria-label="How a matter runs" aria-orientation="vertical" className={s.tablist} onKeyDown={onKey}>
            {steps.map((st, i) => (
              <button
                key={st.title}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`step-tab-${i}`}
                aria-selected={step === i}
                aria-controls="step-panel"
                tabIndex={step === i ? 0 : -1}
                className={s.tab}
                onClick={() => choose(i)}
              >
                <span className={s.tabNum}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.tabTitle}>{st.title}</span>
                <span className={s.bar} aria-hidden="true">
                  {step === i ? (
                    <span
                      key={`${i}-${running}`}
                      className={s.fill}
                      data-running={running}
                      style={{ animationDuration: `${DURATION}ms` }}
                      onAnimationEnd={() => setStep((cur) => (cur + 1) % steps.length)}
                    />
                  ) : null}
                </span>
              </button>
            ))}
          </div>

          <div role="tabpanel" id="step-panel" aria-labelledby={`step-tab-${step}`} className={s.panel}>
            <p className={s.panelText} key={`t-${step}`}>
              {current.text}
            </p>
            <figure className={s.doc} key={`d-${step}`} aria-label={`Sample ${current.doc}`}>
              <div className={s.docHead}>
                <span className={s.docTitle}>{current.doc}</span>
                <span className={s.docTag}>Sample</span>
              </div>
              <dl className={s.docRows}>
                {current.rows.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
