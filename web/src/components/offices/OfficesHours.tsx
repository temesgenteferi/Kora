import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { BoardStatus, BoardTime, DayStrip } from "./HoursBoard";
import { hhmm } from "./officeTime";
import { offices } from "@/lib/content";
import s from "./OfficesHours.module.css";

const words = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const base = offices[0].utc;
const from = Math.max(...offices.map((o) => o.open + base - o.utc));
const to = Math.min(...offices.map((o) => o.close + base - o.utc));
/** The shared hours in an office's own local time */
const local = (o: (typeof offices)[number]) => [from - (base - o.utc), to - (base - o.utc)] as [number, number];
/** "Bole Sub-City" from "Bole Road, Bole Sub-City, Addis Ababa" */
const district = (o: (typeof offices)[number]) => o.address.split(", ").slice(-2, -1)[0];

/**
 * Working hours as a ruled board: one row per office (role and district, live time and weekday, open or closed,
 * hours with a small day strip), then the hours both offices are open, and a note on public holidays.
 */
export function OfficesHours() {
  return (
    <section data-theme="light" data-ground="light" className={s.section} aria-labelledby="hours-title">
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

        <div className={s.board} role="table" aria-label="Office hours">
          <div className={`${s.grid} ${s.boardHead}`} role="row">
            <span role="columnheader" className={s.cCity}>
              Office
            </span>
            <span role="columnheader" className={s.cTime}>
              Local time
            </span>
            <span role="columnheader" className={s.cStatus}>
              Now
            </span>
            <span role="columnheader" className={s.cHours}>
              Hours, Monday to Friday
            </span>
          </div>

          {offices.map((o) => (
            <div key={o.id} className={`${s.grid} ${s.row}`} role="row">
              <span role="cell" className={`${s.cCity} ${s.cityCell}`}>
                <span className={s.kicker}>{o.role}</span>
                <span className={s.city}>{o.city}</span>
                <span className={s.sub}>{district(o)}</span>
              </span>
              <span role="cell" className={s.cTime}>
                <BoardTime office={o} />
              </span>
              <span role="cell" className={s.cStatus}>
                <BoardStatus office={o} />
              </span>
              <span role="cell" className={`${s.cHours} ${s.hoursCell}`}>
                <span className={s.hours}>
                  {hhmm(o.open)}–{hhmm(o.close)} {o.zone}
                </span>
                <DayStrip office={o} span={[o.open, o.close]} />
              </span>
            </div>
          ))}

          <div className={`${s.grid} ${s.row} ${s.shared}`} role="row">
            <span role="cell" className={`${s.cCity} ${s.cityCell}`}>
              <span className={s.kicker}>Both offices</span>
              <span className={s.city}>Both open</span>
            </span>
            <span role="cell" className={s.cTime}>
              <span className={s.big}>{words[to - from]} hours</span>
            </span>
            <span role="cell" className={s.cStatus}>
              <span className={s.sub}>Most of each working day, Monday to Friday</span>
            </span>
            <span role="cell" className={`${s.cHours} ${s.hoursCell}`}>
              {offices.map((o) => (
                <span key={o.id} className={s.hours}>
                  {hhmm(local(o)[0])}–{hhmm(local(o)[1])} {o.zone}
                </span>
              ))}
              <DayStrip office={offices[0]} span={local(offices[0])} shared />
            </span>
          </div>
        </div>

        <p className={s.note}>
          Each office closes on its own country&apos;s public holidays. When a matter runs across both, we agree the dates with you at the start.
        </p>
      </div>
    </section>
  );
}
