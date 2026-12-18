import s from "./about.module.css";

/**
 * The brand essence drawn: a line that starts tangled on the left and runs out straight to the right.
 * The tangle keeps its proportions at every width; only the straight run stretches. Draws once on load
 * (CSS only), shown whole under reduced motion. Decorative, so hidden from screen readers.
 */
export function EssenceLine() {
  return (
    <div className={s.essence} aria-hidden="true">
      <div className={s.essenceRow}>
        <svg className={s.essenceSvg} viewBox="0 0 400 120">
          <path
            className={s.essencePath}
            d="M0 60 C 30 10, 70 110, 104 52 S 52 6, 96 30 S 196 118, 170 70 S 98 20, 184 36 S 282 104, 246 82 S 214 30, 300 50 S 352 64, 400 60"
          />
        </svg>
        <span className={s.essenceRun} />
        <span className={s.essenceDot} />
      </div>
      <div className={s.essenceEnds}>
        <span>Complexity</span>
        <span>Clarity</span>
      </div>
    </div>
  );
}
