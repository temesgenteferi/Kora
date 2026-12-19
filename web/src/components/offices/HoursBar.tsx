"use client";

import { useEffect, useState } from "react";
import { hhmm, officeNow } from "./officeTime";
import { offices } from "@/lib/content";
import s from "./offices.module.css";

/** One shared day, in Addis Ababa time: each office's hours as a bar, the overlap marked, and a "now" line. */
const from = 7;
const to = 19;
const base = offices[0].utc;
const pct = (h: number) => `${((h - from) / (to - from)) * 100}%`;

export function HoursBar() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => {
      const n = officeNow(offices[0]);
      setNow(n.day >= 1 && n.day <= 5 && n.h >= from && n.h <= to ? n.h : null);
    };
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const spans = offices.map((o) => ({ o, a: o.open + (base - o.utc), b: o.close + (base - o.utc) }));
  const lo = Math.max(...spans.map((x) => x.a));
  const hi = Math.min(...spans.map((x) => x.b));
  const ticks = Array.from({ length: to - from + 1 }, (_, i) => from + i).filter((h) => h % 2 === 1);

  return (
    <div className={s.bars}>
      <ol className={s.scale} aria-hidden="true">
        {ticks.map((h) => (
          <li key={h} style={{ left: pct(h) }}>
            {hhmm(h)}
          </li>
        ))}
      </ol>
      <div className={s.track}>
        <span className={s.overlap} style={{ left: pct(lo), width: `calc(${pct(hi)} - ${pct(lo)})` }} aria-hidden="true" />
        {spans.map(({ o, a, b }) => (
          <div key={o.id} className={s.row}>
            <p className={s.rowLabel}>
              {o.city}
              <span>
                {hhmm(o.open)}–{hhmm(o.close)} {o.zone}
              </span>
            </p>
            <div className={s.lane}>
              <span className={s.bar} style={{ left: pct(a), width: `calc(${pct(b)} - ${pct(a)})` }} />
            </div>
          </div>
        ))}
        {now !== null ? (
          <span className={s.now} style={{ left: pct(now) }}>
            <span>Now</span>
          </span>
        ) : null}
      </div>
      <p className={s.scaleNote}>Times shown in Addis Ababa time (EAT, UTC+3). Johannesburg is one hour behind.</p>
    </div>
  );
}
