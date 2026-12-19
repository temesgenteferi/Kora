"use client";

import { useEffect, useState } from "react";
import { officeNow, type Hours } from "./officeTime";

/** Live local time for an office, updated every 20 seconds; null until mounted, so the static page never shows a stale time. */
export function useOfficeNow(o: Hours) {
  const [now, setNow] = useState<ReturnType<typeof officeNow> | null>(null);
  useEffect(() => {
    const tick = () => setNow(officeNow(o));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, [o]);
  return now;
}
