"use client";

import { useEffect, type RefObject } from "react";

/**
 * Writes a 0..1 scroll progress for `el` into the CSS variable `--p` on `target` (default: el).
 * `range(rect, vh)` returns [start, end] in px of rect.top travel; progress is linear between them.
 * Under reduced motion --p is 1 (end state).
 */
export function useScrollProgress(
  el: RefObject<HTMLElement | null>,
  range: (rect: DOMRect, vh: number) => [number, number],
  target?: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const node = el.current;
    const out = target?.current ?? node;
    if (!node || !out) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      out.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = node.getBoundingClientRect();
      const [a, b] = range(rect, window.innerHeight);
      const p = Math.min(1, Math.max(0, (a - rect.top) / (a - b)));
      out.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
    // range is a stable inline function per component; re-binding on every render is not needed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [el, target]);
}
