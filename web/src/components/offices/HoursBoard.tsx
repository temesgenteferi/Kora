"use client";

import type { Hours } from "./officeTime";
import { useOfficeNow } from "./useOfficeNow";
import s from "./OfficesHours.module.css";

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
/** The strip shows 06:00 to 20:00, each office in its own local time. */
const from = 6;
const to = 20;
const pct = (h: number) => `${((Math.min(Math.max(h, from), to) - from) / (to - from)) * 100}%`;

/** A thin day strip: the open hours as a line and, on weekdays, a dot for the current local time. */
export function DayStrip({ office, span, shared }: { office: Hours; span: [number, number]; shared?: boolean }) {
  const now = useOfficeNow(office);
  const show = now && now.day >= 1 && now.day <= 5 && now.h >= from && now.h <= to;
  return (
    <span className={s.strip} data-shared={shared || undefined} aria-hidden="true">
      <span className={s.stripSpan} style={{ left: pct(span[0]), width: `calc(${pct(span[1])} - ${pct(span[0])})` }} />
      {[8, 12, 16].map((h) => (
        <span key={h} className={s.stripTick} style={{ left: pct(h) }} />
      ))}
      {show ? <span className={s.stripNow} style={{ left: pct(now.h) }} /> : null}
    </span>
  );
}

/** Live local time with the weekday under it. */
export function BoardTime({ office }: { office: Hours & { zone: string } }) {
  const now = useOfficeNow(office);
  return (
    <span className={s.timeCell}>
      <span className={s.time}>
        <time suppressHydrationWarning>{now ? now.time : "--:--"}</time>
        <span className={s.zone}>{office.zone}</span>
      </span>
      <span className={s.sub} suppressHydrationWarning>
        {now ? days[now.day] : "Local time"}
      </span>
    </span>
  );
}

/** Open or closed now, and when that changes. */
export function BoardStatus({ office }: { office: Hours }) {
  const now = useOfficeNow(office);
  return (
    <span className={s.status} data-open={now ? now.isOpen : undefined}>
      <span className={s.dot} aria-hidden="true" />
      {now ? now.status : "Local time"}
    </span>
  );
}
