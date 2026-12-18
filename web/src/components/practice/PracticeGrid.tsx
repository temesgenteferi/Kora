"use client";

import Link from "next/link";
import { useState } from "react";
import { Photo } from "../Photo";
import { BookButton } from "../site/BookButton";
import { audiences, practices, practiceHref } from "@/lib/content";
import s from "./practice.module.css";

type Filter = "All" | (typeof audiences)[number];

/** Two practices carry a photo tile; the rest are type on stone (O&G Issues grid). */
const photos: Record<string, { src: string; focus: string }> = {
  "corporate-commercial": { src: "/img/practice-tile-a.webp", focus: "50% 50%" },
  disputes: { src: "/img/practice-tile-b.webp", focus: "50% 40%" },
};

function Arrow() {
  return (
    <svg className={s.tileArrow} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Practice index (O&G Issues R-index): filter by who you are, six tiles in a bento grid. Tiles that don't
 * match the filter fade back but stay reachable, so the grid never reflows.
 */
export function PracticeGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const matches = (p: (typeof practices)[number]) => filter === "All" || (p.for as readonly string[]).includes(filter);
  const count = practices.filter(matches).length;

  return (
    <div className={s.index}>
      <div className={s.filterBar}>
        <div className={s.filters} role="group" aria-label="Filter practice areas by client">
          {(["All", ...audiences] as Filter[]).map((f) => (
            <button key={f} type="button" className={s.filter} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <p className={s.count} aria-live="polite">
          {filter === "All" ? "Six practice areas" : `${count} of 6 areas for ${filter.toLowerCase()}`}
        </p>
      </div>

      <ul className={s.bento}>
        {practices.map((p, i) => {
          const photo = photos[p.slug];
          const on = matches(p);
          return (
            <li key={p.slug} className={`${s.tile} ${photo ? s.photoTile : ""}`} data-slot={i} data-dim={!on}>
              <Link href={practiceHref(p)} className={s.tileLink} tabIndex={on ? 0 : -1} aria-hidden={!on}>
                {photo ? (
                  <>
                    <Photo src={photo.src} alt="" focus={photo.focus} className={s.tilePhoto} />
                    <span className={s.tileShade} aria-hidden="true" />
                  </>
                ) : null}
                <span className={s.tileTop}>
                  <span className={s.tileNum}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.tileFor}>{p.for.join(" · ")}</span>
                </span>
                <span className={s.tileBody}>
                  <span className={s.tileName}>{p.name}</span>
                  <span className={s.tileSummary}>{p.summary}</span>
                </span>
                <Arrow />
              </Link>
            </li>
          );
        })}
        <li className={`${s.tile} ${s.routeTile}`} data-theme="dark">
          <span className={s.tileTop}>
            <span className={s.tileNum}>Not sure?</span>
          </span>
          <span className={s.tileBody}>
            <span className={s.tileName}>Describe the decision. We will route it.</span>
            <span className={s.tileSummary}>Most matters touch more than one area. One partner leads and brings in the rest.</span>
          </span>
          <BookButton variant="text" arrow>
            Book a consultation
          </BookButton>
        </li>
      </ul>
    </div>
  );
}
