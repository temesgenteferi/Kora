"use client";

import { useRef, useState } from "react";
import { Label } from "../Label";
import { Headline } from "../Headline";
import { Photo } from "../Photo";
import { BookButton } from "../site/BookButton";
import Link from "next/link";
import { team, teamHref } from "@/lib/content";
import s from "./Team.module.css";


/** 6 · Team (O&G R5). Portrait slider: drag or swipe on touch, arrows on desktop; native scroll-snap underneath. */
export function Team() {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState({ start: true, end: false });

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    setAt({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
  };
  const move = (dir: 1 | -1) => {
    const el = track.current;
    const item = el?.querySelector("li");
    if (!el || !item) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (item.getBoundingClientRect().width + gap), behavior: "smooth" });
  };

  return (
    <section id="team" data-theme="light" data-ground="light" className={s.section} aria-labelledby="team-title">
      <div className={s.wrap}>
        <div className={s.head}>
          <div className={s.headText}>
            <Label>Team</Label>
            <Headline id="team-title" size="heading-1" lead="The people" tone="who read the detail." />
          </div>
          <div className={s.arrows}>
            <button type="button" className={s.arrow} onClick={() => move(-1)} disabled={at.start} aria-label="Previous people">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 8H3.5M7.5 4l-4 4 4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <button type="button" className={s.arrow} onClick={() => move(1)} disabled={at.end} aria-label="Next people">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <ul ref={track} className={s.track} onScroll={onScroll} aria-label="Partners">
        {team.map((p) => (
          <li key={p.name} className={s.person}>
            <Photo src={p.photo} alt={`Portrait of ${p.name}, ${p.role}`} focus={p.focus} className={s.portrait} />
            <p className={s.name}>
              <Link href={teamHref(p)}>{p.name}</Link>
            </p>
            <p className={s.role}>
              {p.role} · {p.practice}
            </p>
            <p className={s.line}>{p.line}</p>
          </li>
        ))}
        <li className={`${s.person} ${s.join}`}>
          <p className={s.joinTitle}>Every matter is led by a partner, from the first call.</p>
          <p className={s.joinText}>Tell us what you are deciding and we will match you with the right lead.</p>
          <BookButton variant="text" arrow>
            Book a consultation
          </BookButton>
        </li>
      </ul>
    </section>
  );
}
