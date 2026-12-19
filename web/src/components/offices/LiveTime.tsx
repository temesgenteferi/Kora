"use client";

import { useEffect, useState } from "react";
import { officeNow, type Hours } from "./officeTime";
import s from "./offices.module.css";

/**
 * An office's local time and whether it is open, updated each minute. Renders a neutral placeholder on the
 * server, so the static page never shows a stale time.
 */
export function LiveTime({ office, size = "l" }: { office: Hours & { zone: string }; size?: "l" | "s" }) {
  const [now, setNow] = useState<ReturnType<typeof officeNow> | null>(null);
  useEffect(() => {
    const tick = () => setNow(officeNow(office));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, [office]);

  return (
    <div className={s.live} data-size={size}>
      <p className={s.clock}>
        <time suppressHydrationWarning>{now ? now.time : "--:--"}</time>
        <span className={s.zone}>{office.zone}</span>
      </p>
      <p className={s.status} data-open={now ? now.isOpen : undefined}>
        <span className={s.dot} aria-hidden="true" />
        {now ? now.status : "Local time"}
      </p>
    </div>
  );
}
