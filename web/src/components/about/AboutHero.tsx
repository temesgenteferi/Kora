"use client";

import { useRef } from "react";
import { Label } from "@/components/Label";
import { Photo } from "@/components/Photo";
import { BookButton } from "@/components/site/BookButton";
import { useScrollProgress } from "./useScrollProgress";
import a from "./about.module.css";
import x from "./sections.module.css";
import s from "./aboutHero.module.css";

const lede =
  "KORA is a strategic legal partner for businesses, corporations and investors. We go beyond the legal question to help you navigate complexity, manage risk and decide with confidence.";

/* While the photo still covers the top of the screen, the header reads it as a dark ground */
const setGround = (p: number) => {
  const pin = document.querySelector<HTMLElement>("[data-zoom-pin]");
  if (pin) pin.dataset.ground = p < 0.3 ? "dark" : "light";
};

/**
 * About hero, "Zoom out": the page opens on a full-screen photo that shrinks into a framed picture as you scroll,
 * uncovering "Clarity in complexity." above it; the positioning, two facts and booking follow on paper.
 * Other hero explorations are kept in studio/patterns/about-hero-explorations/.
 */
export function AboutHero() {
  const stage = useRef<HTMLDivElement>(null);
  useScrollProgress(stage, "through", setGround);
  return (
    <section data-theme="light" data-ground="light" className={s.section} aria-labelledby="about-title">
      <div ref={stage} className={s.stage}>
        <div className={s.pin} data-zoom-pin="" data-ground="dark">
          <div className={`${a.wrap} ${s.head}`}>
            <Label>About KORA</Label>
            <h1 id="about-title" className={x.oneLine}>
              Clarity <span>in complexity.</span>
            </h1>
          </div>
          <div className={s.media}>
            <Photo
              src="/img/about-hero.webp"
              alt="A long sunlit corridor with one person walking towards the light"
              focus="62% 50%"
              priority
              className={s.img}
            />
          </div>
        </div>
      </div>
      <div className={a.wrap}>
        <div className={`${a.grid} ${x.factsRow} ${s.facts}`}>
          <p className={x.factsLede}>{lede}</p>
          <dl className={x.facts}>
            <div>
              <dt>Offices</dt>
              <dd>Addis Ababa · Johannesburg</dd>
            </div>
            <div>
              <dt>Practice</dt>
              <dd>Six areas, one team</dd>
            </div>
          </dl>
          <div className={x.factsCta}>
            <BookButton arrow>Book a consultation</BookButton>
          </div>
        </div>
      </div>
    </section>
  );
}
