import type { ReactNode } from "react";
import styles from "./Pill.module.css";

/** A short tag, such as a practice or jurisdiction. "marked" sets it on the sunken tint to single one out. */
export function Pill({ children, marked }: { children: ReactNode; marked?: boolean }) {
  return <span className={[styles.pill, marked ? styles.marked : ""].filter(Boolean).join(" ")}>{children}</span>;
}
