import styles from "./Logo.module.css";

/**
 * KORA lockup, placed whole from the brand files in /public/brand (never redrawn).
 * The file follows the ground through the --logo role token.
 */
export function Logo({ height, className }: { height?: number; className?: string }) {
  return (
    <span
      role="img"
      aria-label="KORA"
      className={[styles.logo, className].filter(Boolean).join(" ")}
      style={height ? { height } : undefined}
    />
  );
}
