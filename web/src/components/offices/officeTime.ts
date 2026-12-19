/** Local time and open status for an office, from its IANA time zone. Client-side only (depends on now). */
export type Hours = { tz: string; open: number; close: number };

export const hhmm = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function officeNow(o: Hours, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: o.tz,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = days.indexOf(get("weekday"));
  const h = Number(get("hour")) + Number(get("minute")) / 60;
  const time = `${get("hour")}:${get("minute")}`;
  const weekday = day >= 1 && day <= 5;
  const isOpen = weekday && h >= o.open && h < o.close;
  let status: string;
  if (isOpen) status = `Open now · closes ${hhmm(o.close)}`;
  else if (weekday && h < o.open) status = `Closed · opens today at ${hhmm(o.open)}`;
  else if (day >= 1 && day <= 4) status = `Closed · opens tomorrow at ${hhmm(o.open)}`;
  else status = `Closed · opens Monday at ${hhmm(o.open)}`;
  return { time, h, day, isOpen, status };
}
