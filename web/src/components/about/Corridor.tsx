import { about } from "@/lib/content";
import { InView } from "./InView";
import s from "./about.module.css";

/**
 * Two cities, one file (O&G "Three offices. One O&G."): a coordinate line between Addis Ababa and
 * Johannesburg that draws in on entry, what each office leads, then three plain facts.
 */
export function Corridor() {
  const [a, b] = about.cities;
  return (
    <>
      <InView className={s.route}>
        {[a, b].map((c, i) => (
          <div key={c.city} className={s.node} data-side={i === 0 ? "start" : "end"}>
            <span className={s.nodeDot} aria-hidden="true" />
            <p className={s.coords}>{c.coords}</p>
            <h3 className={s.city}>{c.city}</h3>
            <p className={s.role}>{c.role}</p>
            <p className={s.leads}>{c.leads}</p>
          </div>
        ))}
        <span className={s.routeLine} aria-hidden="true" />
        <span className={s.routeTag} aria-hidden="true">
          {about.facts[0].value}
        </span>
      </InView>
      <dl className={s.facts}>
        {about.facts.map((f) => (
          <div key={f.value} className={s.factItem}>
            <dt className={s.factValue}>{f.value}</dt>
            <dd className={s.factLabel}>{f.label}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
