"use client";

import { useEffect, useRef, type RefObject } from "react";
import { Label } from "@/components/Label";
import { Photo } from "@/components/Photo";
import { BookButton } from "@/components/site/BookButton";
import a from "./about.module.css";
import x from "./sections.module.css";
import s from "./heroExplorations.module.css";

/* Saved explorations: About hero options A–I with scroll motion (2026-12-19). F was chosen and lives in web/src/components/about/AboutHero.tsx; the rest are kept here. See studio/references.md → Saved patterns. */

const lede =
  "KORA is a strategic legal partner for businesses, corporations and investors. We go beyond the legal question to help you navigate complexity, manage risk and decide with confidence.";
const photo = { src: "/img/about-hero.webp", alt: "A long sunlit corridor with one person walking towards the light", focus: "62% 50%" };

/**
 * Writes scroll progress (0 → 1) to --p on the element. `range` maps the element's top edge, as a share of the viewport
 * height, to progress 0 and 1. Reduced motion pins it at 1.
 */
function useProgress(ref: RefObject<HTMLElement | null>, range: [number, number] | "through", onProgress?: (p: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      onProgress?.(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (range === "through") p = -r.top / Math.max(1, r.height - vh);
      else p = (vh * range[0] - r.top) / (vh * (range[0] - range[1]));
      const v = Math.min(1, Math.max(0, p));
      el.style.setProperty("--p", v.toFixed(4));
      onProgress?.(v);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref, range, onProgress]);
}

function Facts() {
  return (
    <div className={`${a.grid} ${x.factsRow}`}>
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
  );
}

/* ---------- A · Opening frame: a photo in the middle opens from a narrow window to full width ---------- */
const rangeA: [number, number] = [1, 0.15];
export function HeroOpening() {
  const media = useRef<HTMLDivElement>(null);
  useProgress(media, rangeA);
  return (
    <section data-theme="light" data-ground="light" className={a.hero}>
      <div className={a.wrap}>
        <div className={s.loadIn}>
          <Label>About KORA</Label>
          <h1 className={x.oneLine}>
            Clarity <span>in complexity.</span>
          </h1>
        </div>
        <div ref={media} className={s.opening}>
          <div className={s.openingClip}>
            <Photo {...photo} className={s.openingImg} />
          </div>
        </div>
        <Facts />
      </div>
    </section>
  );
}

/* ---------- F · Zoom out: a full-screen photo shrinks into a framed picture, uncovering the headline above it ---------- */
/* While the photo still covers the top of the screen, the header reads it as a dark ground */
const zoomGround = (p: number) => {
  const pin = document.querySelector<HTMLElement>("[data-zoom-pin]");
  if (pin) pin.dataset.ground = p < 0.3 ? "dark" : "light";
};
export function HeroZoomOut() {
  const stage = useRef<HTMLDivElement>(null);
  useProgress(stage, "through", zoomGround);
  return (
    <section data-theme="light" data-ground="light" className={s.zoomSection}>
      <div ref={stage} className={s.zoomStage}>
        <div className={s.zoomPin} data-zoom-pin="" data-ground="dark">
          <div className={`${a.wrap} ${s.zoomHead}`}>
            <Label>About KORA</Label>
            <h1 className={x.oneLine}>
              Clarity <span>in complexity.</span>
            </h1>
          </div>
          <div className={s.zoomMedia}>
            <Photo {...photo} className={s.zoomImg} />
          </div>
        </div>
      </div>
      <div className={a.wrap}>
        <Facts />
      </div>
    </section>
  );
}

/* ---------- H · Slices: the photo arrives in three vertical slices that settle into one picture at different speeds ---------- */
const rangeH: [number, number] = [1, 0.25];
export function HeroSlices() {
  const media = useRef<HTMLDivElement>(null);
  useProgress(media, rangeH);
  return (
    <section data-theme="light" data-ground="light" className={a.hero}>
      <div className={a.wrap}>
        <div className={s.loadIn}>
          <Label>About KORA</Label>
          <h1 className={x.oneLine}>
            Clarity <span>in complexity.</span>
          </h1>
        </div>
        <div ref={media} className={s.slices} role="img" aria-label={photo.alt}>
          {[0, 1, 2].map((i) => (
            <span key={i} className={s.slice} data-i={i} />
          ))}
        </div>
        <Facts />
      </div>
    </section>
  );
}

/* ---------- B · Window: a photo window sits in the middle of the headline and widens as you scroll ---------- */
const rangeB: [number, number] = [0.35, -0.25];
export function HeroWindow() {
  const head = useRef<HTMLDivElement>(null);
  useProgress(head, rangeB);
  return (
    <section data-theme="light" data-ground="light" className={a.hero}>
      <div className={a.wrap}>
        <div ref={head} className={s.loadIn}>
          <Label>About KORA</Label>
          <h1 className={`${x.oneLine} ${s.windowLine}`}>
            <span className={s.word}>Clarity</span>
            <span className={s.window} aria-hidden="true">
              <Photo {...photo} alt="" focus="58% 50%" className={s.windowImg} />
            </span>
            <span className={s.wordTone}>in complexity.</span>
          </h1>
        </div>
        <Facts />
      </div>
    </section>
  );
}

/* ---------- C · Stage: a full-bleed photo holds while the headline rises over it, then the facts follow on paper ---------- */
export function HeroStage() {
  const stage = useRef<HTMLDivElement>(null);
  useProgress(stage, "through");
  return (
    <section data-theme="dark" data-ground="dark" className={s.stageSection}>
      <div ref={stage} className={s.stage}>
        <div className={s.stagePin}>
          <div className={s.stageMedia}>
            <Photo {...photo} className={s.stageImg} />
          </div>
          <div className={s.stageShade} aria-hidden="true" />
          <div className={`${a.wrap} ${s.stageText}`}>
            <Label>About KORA</Label>
            <h1 className={s.stageTitle}>
              Clarity <span>in complexity.</span>
            </h1>
          </div>
        </div>
      </div>
      <div data-theme="light" data-ground="light" className={s.stageAfter}>
        <div className={a.wrap}>
          <Facts />
        </div>
      </div>
    </section>
  );
}

/* ---------- D · Parting: the headline's two halves move apart and a photo opens between them ---------- */
export function HeroParting() {
  const stage = useRef<HTMLDivElement>(null);
  useProgress(stage, "through");
  return (
    <section data-theme="light" data-ground="light" className={s.partSection}>
      <div ref={stage} className={s.partStage}>
        <div className={s.partPin}>
          <div className={`${a.wrap} ${s.partInner}`}>
            <div className={s.partTop}>
              <Label>About KORA</Label>
              <p className={s.partLine}>Clarity</p>
            </div>
            <div className={s.partMedia}>
              <Photo {...photo} className={s.partImg} />
            </div>
            <p className={`${s.partLine} ${s.partBottom}`}>in complexity.</p>
          </div>
        </div>
      </div>
      <div className={a.wrap}>
        <Facts />
      </div>
    </section>
  );
}

/* ---------- E · Photo in the letters: the headline is cut from the photo, which drifts inside the type as you scroll.
   Note: with a photo that has a bright area, the overlay must be strong (0.55 here) to keep 3:1, which mutes the effect. ---------- */
const rangeE: [number, number] = [0.6, -0.4];
export function HeroLetters() {
  const head = useRef<HTMLDivElement>(null);
  useProgress(head, rangeE);
  return (
    <section data-theme="light" data-ground="light" className={a.hero}>
      <div className={a.wrap}>
        <div ref={head} className={s.loadIn}>
          <Label>About KORA</Label>
          <h1 className={s.letters}>
            Clarity <span>in complexity.</span>
          </h1>
        </div>
        <Facts />
      </div>
    </section>
  );
}

/* ---------- G · Lines and a moving band: the headline rises out of masks on load; a band of places and practices slides with scroll ---------- */
const band = ["Addis Ababa", "Johannesburg", "Corporate & commercial", "Investment & market entry", "Banking & finance", "Employment", "Regulatory & compliance", "Disputes"];
const rangeG: [number, number] = [1, -0.6];
export function HeroBand() {
  const strip = useRef<HTMLDivElement>(null);
  useProgress(strip, rangeG);
  return (
    <section data-theme="light" data-ground="light" className={a.hero}>
      <div className={a.wrap}>
        <Label>About KORA</Label>
        <h1 className={`${x.oneLine} ${s.masked}`}>
          <span className={s.mask}>
            <span>Clarity</span>
          </span>{" "}
          <span className={`${s.mask} ${s.maskTone}`}>
            <span>in complexity.</span>
          </span>
        </h1>
      </div>
      <div ref={strip} className={s.band} aria-hidden="true">
        <div className={s.bandTrack}>
          {[...band, ...band].map((t, i) => (
            <span key={i} className={s.bandItem}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className={a.wrap}>
        <Facts />
      </div>
    </section>
  );
}

/* ---------- I · Into focus: the headline starts large and blurred and comes sharp as you scroll; the facts follow.
   Note: unreadable at the very top until the visitor scrolls; start with less blur if used. ---------- */
export function HeroFocus() {
  const stage = useRef<HTMLDivElement>(null);
  useProgress(stage, "through");
  return (
    <section data-theme="light" data-ground="light" className={s.focusSection}>
      <div ref={stage} className={s.focusStage}>
        <div className={s.focusPin}>
          <div className={a.wrap}>
            <Label>About KORA</Label>
            <h1 className={`${x.oneLine} ${s.focusTitle}`}>
              Clarity <span>in complexity.</span>
            </h1>
            <div className={s.focusFacts}>
              <Facts />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
