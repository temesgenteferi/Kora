"use client";

import { useEffect, useState } from "react";
import type { LegalSection } from "@/lib/legal";
import s from "./legal.module.css";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Contents: a sticky numbered list on desktop that marks the section being read;
 * a closed "Contents" disclosure above the text on tablet and phone.
 */
export function LegalToc({ sections }: { sections: LegalSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections.map((x) => document.getElementById(x.id)).filter((e): e is HTMLElement => !!e);
    let frame = 0;
    // The section being read: the last one whose top has passed 40% of the screen
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let id = els[0]?.id;
      for (const e of els) if (e.getBoundingClientRect().top <= line) id = e.id;
      setActive(id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  const list = (
    <ol className={s.tocList}>
      {sections.map((x, i) => (
        <li key={x.id}>
          <a href={`#${x.id}`} className={s.tocLink} aria-current={active === x.id ? "location" : undefined}>
            <span className={s.tocNum}>{num(i)}</span>
            {x.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav className={s.toc} aria-label="Contents">
        <p className={s.tocHead}>Contents</p>
        {list}
      </nav>
      <details className={s.tocMobile}>
        <summary className={s.tocSummary}>
          Contents
          <span className={s.tocCount}>{sections.length} sections</span>
        </summary>
        {list}
      </details>
    </>
  );
}
