import type { ReactNode } from "react";
import styles from "./Section.module.css";

export type Ground = "light" | "sand" | "green" | "dark";

type Props = {
  ground?: Ground;
  /** "s" uses the smaller section padding (O&G 120 instead of 160). */
  size?: "default" | "s";
  id?: string;
  className?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
};

/** A full-width band on one ground. Sets data-theme and data-ground together so the rhythm rule holds. */
export function Section({ ground = "light", size = "default", id, className, children, ...rest }: Props) {
  return (
    <section
      id={id}
      data-theme={ground}
      data-ground={ground}
      className={[styles.section, size === "s" ? styles.small : "", className].filter(Boolean).join(" ")}
      {...rest}
    >
      <div className={styles.wrap}>{children}</div>
    </section>
  );
}

/** 16-column grid (8 on phones) inside the page margins. */
export function Grid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={[styles.grid, className].filter(Boolean).join(" ")}>{children}</div>;
}
