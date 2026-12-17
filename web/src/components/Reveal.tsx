"use client";

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react";
import s from "./Reveal.module.css";

type Props = { as?: ElementType; children: ReactNode; className?: string; delay?: number; style?: CSSProperties };

/** Rises in once when it enters the view (750ms, reveal ease). Shown at once under reduced motion. */
export function Reveal({ as: Tag = "div", children, className, delay = 0, style }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.dataset.in = "true";
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={[s.reveal, className].filter(Boolean).join(" ")} style={{ ...style, ["--delay" as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
