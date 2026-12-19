import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { LiveTime } from "./LiveTime";
import { hhmm } from "./officeTime";
import { offices } from "@/lib/content";
import s from "./OfficesTop.module.css";

const words = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const base = offices[0].utc;
const from = Math.max(...offices.map((o) => o.open + base - o.utc));
const to = Math.min(...offices.map((o) => o.close + base - o.utc));
const gap = base - offices[1].utc;

/** Working hours: each city's live time large, side by side, with its hours, and the shared hours stated once below. */
export function OfficesHours() {
  return (
    <section data-theme="sand" data-ground="sand" className={s.section} aria-labelledby="hours-title">
      <div className={s.wrap}>
        <div className={`${s.grid} ${s.headRow}`}>
          <div className={s.head}>
            <Label>Working hours</Label>
            <Headline id="hours-title" size="display-m" lead={`${words[to - from]} hours a day`} tone="both offices are open." />
          </div>
          <p className={s.headText}>
            Johannesburg is one hour behind Addis Ababa, so a file that needs both offices moves the same day, not overnight.
          </p>
        </div>
        <ul className={s.clocks}>
          {offices.map((o) => (
            <li key={o.id} className={s.clockCol}>
              <span className={s.kicker}>{o.city}</span>
              <LiveTime office={o} />
              <span className={s.clockHours}>
                Open {hhmm(o.open)}–{hhmm(o.close)} {o.zone}, Monday to Friday
              </span>
            </li>
          ))}
        </ul>
        <p className={s.sharedLine}>
          <span className={s.kicker}>Both open</span>
          {hhmm(from)}–{hhmm(to)} {offices[0].zone} · {hhmm(from - gap)}–{hhmm(to - gap)} {offices[1].zone}
        </p>
      </div>
    </section>
  );
}
