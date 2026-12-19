"use client";

import { useEffect, type RefObject } from "react";

/**
 * Writes scroll progress (0 → 1) to --p on the element. `range` maps the element's top edge, as a share of the viewport
 * height, to progress 0 and 1. Reduced motion pins it at 1.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, range: [number, number] | "through", onProgress?: (p: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      onProgress?.(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (range === "through") p = -r.top / Math.max(1, r.height - vh);
      else p = (vh * range[0] - r.top) / (vh * (range[0] - range[1]));
      const v = Math.min(1, Math.max(0, p));
      el.style.setProperty("--p", v.toFixed(4));
      onProgress?.(v);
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
  }, [ref, range, onProgress]);
}
