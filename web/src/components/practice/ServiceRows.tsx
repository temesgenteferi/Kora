"use client";

import { useEffect, useRef, useState } from "react";
import s from "./practice.module.css";

type Service = { readonly t: string; readonly d: string };

/** Quinn R9 rows: each service brightens as it crosses the middle of the view; the rest stay muted. */
export function ServiceRows({ services }: { services: readonly Service[] }) {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <ol className={s.rows}>
      {services.map((x, i) => (
        <li
          key={x.t}
          ref={(el) => {
            rows.current[i] = el;
          }}
          data-index={i}
          data-active={active === i}
          className={s.row}
        >
          <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
          <span className={s.rowTitle}>{x.t}</span>
          <span className={s.rowText}>{x.d}</span>
        </li>
      ))}
    </ol>
  );
}
