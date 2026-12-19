"use client";

import type { Hours } from "./officeTime";
import { useOfficeNow } from "./useOfficeNow";
import s from "./OfficesHours.module.css";

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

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
