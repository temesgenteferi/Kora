"use client";

import { useRef } from "react";
import { Button } from "../Button";
import { Photo } from "../Photo";
import { BookButton } from "../site/BookButton";
import { useScrollProgress } from "./useScrollProgress";
import s from "./Hero.module.css";

/**
 * 1 · Hero (O&G R1). Promise and main action, centred at page width: one eyebrow line with the offices,
 * a two-line headline sized so its first line fills the page, the support line and the actions.
 * The photo below starts as an inset rounded frame and opens to full width over one screen of scroll.
 */
export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  // 0 when the stage reaches the top of the view, 1 after 85% of its sticky travel
  useScrollProgress(stage, (rect, vh) => [0, -(rect.height - vh) * 0.85]);

  return (
    <section data-theme="light" data-ground="light" className={s.hero} aria-labelledby="hero-title">
      <div className={s.copy}>
        <p className={s.eyebrow}>
          <span>Legal &amp; advisory</span>
          <span className={s.dot} aria-hidden="true" />
          <span>Addis Ababa · Johannesburg</span>
        </p>
        <h1 id="hero-title" className={s.title}>
          <span className={s.line}>
            Legal insight <span className={s.tone}>for confident</span>
          </span>{" "}
          <span className={`${s.line} ${s.tone}`}>business decisions.</span>
        </h1>
        <p className={s.support}>
          A strategic legal partner for businesses, corporations and investors, in Ethiopia, South Africa and across the borders between them.
        </p>
        <div className={s.actions}>
          <BookButton arrow>Book a consultation</BookButton>
          <Button variant="text" href="#practice" arrow>
            Our practice
          </Button>
        </div>
      </div>

      <div ref={stage} className={s.stage}>
        <div className={s.sticky}>
          <div className={s.frame}>
            <Photo
              src="/img/p1-hero.webp"
              alt="A professional walks through a band of late sun beside a modern office building"
              focus="50% 55%"
              focusPhone="45% 55%"
              className={s.photo}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
