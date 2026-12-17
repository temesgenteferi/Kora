"use client";

import { useRef } from "react";
import { Label } from "../Label";
import { Headline } from "../Headline";
import { Button } from "../Button";
import { Photo } from "../Photo";
import { BookButton } from "../site/BookButton";
import { useScrollProgress } from "./useScrollProgress";
import s from "./Hero.module.css";

/**
 * 1 · Hero (O&G R1, Amperos R7 pill). Promise and main action, centred.
 * The photo below starts as an inset rounded frame and opens to full width over one screen of scroll.
 */
export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  // 0 when the stage reaches the top of the view, 1 after 85% of its sticky travel
  useScrollProgress(stage, (rect, vh) => [0, -(rect.height - vh) * 0.85]);

  return (
    <section data-theme="light" data-ground="light" className={s.hero} aria-labelledby="hero-title">
      <div className={s.copy}>
        <p className={s.pill}>
          <span className={s.dot} aria-hidden="true" />
          Addis Ababa · Johannesburg
        </p>
        <Label className={s.label}>Legal &amp; advisory</Label>
        <Headline as="h1" id="hero-title" size="display-xl" lead="Legal insight" tone="for confident business decisions." className={s.title} />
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
              src="/img/temp/p1-hero.webp"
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
