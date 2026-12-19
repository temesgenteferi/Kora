"use client";

import { useRef, useState } from "react";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Photo } from "@/components/Photo";
import { Button } from "@/components/Button";
import Link from "next/link";
import { practices, team, teamHref } from "@/lib/content";
import a from "./about.module.css";
import s from "./leadership.module.css";

const slugOf = (name: string) => practices.find((p) => p.name === name)?.slug ?? "";

/**
 * Leadership: the partners as large name rows. On hover, the partner's portrait follows the cursor
 * (touch screens and phones show a small portrait in the row instead). Names and portraits are SAMPLE until launch.
 */
export function Leadership() {
  const wrap = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<number | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <section data-theme="light" data-ground="light" className={a.section} aria-labelledby="leadership-title">
      <div className={a.wrap}>
        <div className={`${a.grid} ${a.headRow}`}>
          <div className={a.head}>
            <Label>Leadership</Label>
            <Headline id="leadership-title" size="display-m" lead="The partners" tone="who stay on the file." />
          </div>
          <p className={a.headLede}>
            Every matter is led by one partner from the first call to the last signature. These are the people you will speak to.
          </p>
        </div>
        <div
          ref={wrap}
          className={s.wrap}
          onMouseMove={(e) => {
            const r = wrap.current?.getBoundingClientRect();
            if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
          }}
          onMouseLeave={() => setOn(null)}
        >
          <ul className={s.list}>
            {team.map((p, i) => (
              <li key={p.name} className={`${a.grid} ${s.row}`} data-on={on === i ? "" : undefined} onMouseEnter={() => setOn(i)}>
                <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                <p className={s.name}>
                  <Link href={teamHref(p)}>{p.name}</Link>
                </p>
                <p className={s.role}>{p.role}</p>
                <a className={s.practice} href={`/practice/${slugOf(p.practice)}`}>
                  {p.practice}
                </a>
                <span className={s.arrow} aria-hidden="true">
                  →
                </span>
                <div className={s.thumb} aria-hidden="true">
                  <Photo src={p.photo} alt="" focus={p.focus} className={s.fill} />
                </div>
              </li>
            ))}
          </ul>
          <div
            className={s.cursor}
            data-show={on !== null ? "" : undefined}
            style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)` }}
            aria-hidden="true"
          >
            {team.map((p, i) => (
              <div key={p.name} className={s.cursorImg} data-on={on === i ? "" : undefined}>
                <Photo src={p.photo} alt="" focus={p.focus} className={s.fill} />
              </div>
            ))}
          </div>
        </div>
        <div className={s.more}>
          <Button variant="text" href="/team" arrow>
            Meet the team
          </Button>
        </div>
      </div>
    </section>
  );
}
