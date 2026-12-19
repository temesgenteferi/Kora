"use client";

/**
 * Saved pattern: Horizontal track (option B from the About "Why now" review, 2026-12-19).
 * Not used on the site. Kept for future use; see studio/references.md → "Saved patterns".
 *
 * How it works: the section pins to the viewport while scrolling down moves a row of large cards
 * sideways. The outer box is made exactly as tall as the viewport plus the track's overflow, so the
 * sideways travel ends when the section unpins. On tablet and phone, and under reduced motion, it
 * falls back to a native swipeable row with scroll snap.
 *
 * To use: copy into web/src/components/<area>/, point the CSS import at track.module.css, pass items.
 * Put the section's own head (label, headline, lede) in `head`.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./track.module.css";

export type TrackItem = { key: string; kicker: string; big: string; title: string; line: string; link?: { href: string; label: string } };

export function Track({ head, items, theme = "green" }: { head: ReactNode; items: TrackItem[]; theme?: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [x, setX] = useState(0);
  const [h, setH] = useState<number | undefined>(undefined);

  useEffect(() => {
    const o = outer.current;
    const t = track.current;
    if (!o || !t) return;
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let dist = 0;
    const measure = () => {
      if (!mq.matches) {
        setH(undefined);
        setX(0);
        return;
      }
      dist = Math.max(0, t.scrollWidth - t.clientWidth);
      setH(window.innerHeight + dist);
    };
    const onScroll = () => {
      if (!mq.matches) return;
      const top = o.getBoundingClientRect().top;
      setX(Math.min(dist, Math.max(0, -top)));
    };
    measure();
    onScroll();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener("change", measure);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section data-theme={theme} data-ground={theme}>
      <div ref={outer} className={s.trackOuter} style={{ height: h }}>
        <div className={s.trackPin}>
          <div className={s.wrap}>
            {head}
            <ol ref={track} className={s.track}>
              {items.map((it) => (
                <li key={it.key} className={s.card} style={{ transform: `translate3d(${-x}px,0,0)` }}>
                  <div className={s.cardTop}>
                    <span className={s.cardNum}>{it.kicker}</span>
                    <span className={s.cardYear}>{it.big}</span>
                  </div>
                  <div className={s.cardBody}>
                    <p className={s.cardTitle}>{it.title}</p>
                    <p className={s.cardLine}>{it.line}</p>
                    {it.link ? (
                      <a className={s.link} href={it.link.href}>
                        {it.link.label} <span aria-hidden="true">→</span>
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
