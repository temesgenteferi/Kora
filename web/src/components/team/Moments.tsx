"use client";

import { useEffect, useRef } from "react";
import type React from "react";
import { Photo } from "@/components/Photo";
import s from "./TeamHero.module.css";

export type Moment = {
  key: string;
  photo: { src: string; alt: string; focus?: string };
  kicker: string;
  title: string;
  text: string;
};

/** Three staggered moments, each photo drifting at its own speed as the page scrolls (still with reduced motion). */
export function Moments({ items }: { items: readonly Moment[] }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      el.style.setProperty("--y", String(Math.min(window.scrollY, 1200)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ol ref={ref} className={s.moments}>
      {items.map((x, i) => (
        <li key={x.key} className={s.moment} style={{ "--k": [0.04, 0.12, 0.08][i % 3] } as React.CSSProperties}>
          <span className={s.photo}>
            <Photo src={x.photo.src} alt={x.photo.alt} focus={x.photo.focus} priority className={s.fill} />
          </span>
          <div className={s.caption}>
            <span className={s.kicker}>{x.kicker}</span>
            <span className={s.capTitle}>{x.title}</span>
            <span className={s.capText}>{x.text}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
