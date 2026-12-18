import { about } from "@/lib/content";
import { InView } from "./InView";
import s from "./corridor.module.css";

/**
 * Two cities, one file. City details on the left; on the right both offices sit at their true latitude and
 * longitude on a quiet grid, joined by an arc that draws in on entry (option A, chosen 2026-12-18).
 */
const [addis, jozi] = about.cities;

/* ---------- A · Graticule: the two offices placed at their true latitude and longitude ---------- */
// Equirectangular frame, 20°E–45°E and 15°N–32°S, 12 units per degree
const X = (lon: number) => (lon - 20) * 12;
const Y = (lat: number) => (15 - lat) * 12;
const A = { x: X(38.74), y: Y(9.03) };
const J = { x: X(28.05), y: Y(-26.2) };

export function Corridor() {
  const lats = [10, 0, -10, -20, -30];
  const lons = [25, 30, 35, 40];
  return (
    <div className={`${s.grid} ${s.gratWrap}`}>
      <div className={s.gratText}>
        {[addis, jozi].map((c) => (
          <div key={c.city} className={s.gratCity}>
            <p className={s.coords}>{c.coords}</p>
            <h3 className={s.cityM}>{c.city}</h3>
            <p className={s.role}>{c.role}</p>
            <p className={s.leads}>{c.leads}</p>
          </div>
        ))}
        <p className={s.gratFacts}>
          {about.facts.map((f) => (
            <span key={f.value}>
              <strong>{f.value}</strong> {f.label}
            </span>
          ))}
        </p>
      </div>
      <InView className={s.gratMap}>
        <svg viewBox="-40 -10 440 584" className={s.gratSvg} aria-hidden="true">
          {lons.map((lon) => (
            <line key={lon} x1={X(lon)} x2={X(lon)} y1={0} y2={Y(-32)} className={s.gridLine} />
          ))}
          {lats.map((lat) => (
            <g key={lat}>
              <line x1={0} x2={X(45)} y1={Y(lat)} y2={Y(lat)} className={lat === 0 ? s.equator : s.gridLine} />
              <text x={X(45) + 8} y={Y(lat) + 4} className={s.gridText}>
                {lat === 0 ? "0° Equator" : `${Math.abs(lat)}° ${lat > 0 ? "N" : "S"}`}
              </text>
            </g>
          ))}
          <path className={s.arc} pathLength={1} d={`M ${A.x} ${A.y} Q ${A.x + 90} ${(A.y + J.y) / 2} ${J.x} ${J.y}`} />
          {[A, J].map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={14} className={s.halo} />
              <circle cx={p.x} cy={p.y} r={5} className={s.point} />
            </g>
          ))}
          <text x={A.x - 14} y={A.y + 4} textAnchor="end" className={s.pointText}>
            Addis Ababa
          </text>
          <text x={J.x - 14} y={J.y + 4} textAnchor="end" className={s.pointText}>
            Johannesburg
          </text>
          {/* On the arc's inner side at its midpoint (quadratic curve: 0.25·A + 0.5·control + 0.25·J) */}
          <text x={0.25 * A.x + 0.5 * (A.x + 90) + 0.25 * J.x - 16} y={(A.y + J.y) / 2 + 4} textAnchor="end" className={s.arcText}>
            4,085 km
          </text>
        </svg>
      </InView>
    </div>
  );
}
