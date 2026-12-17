import type { ElementType, ReactNode } from "react";
import styles from "./Label.module.css";

/** The small reference-style label that sits above every section heading. */
export function Label({ as: Tag = "p", children, className }: { as?: ElementType; children: ReactNode; className?: string }) {
  return <Tag className={[styles.label, className].filter(Boolean).join(" ")}>{children}</Tag>;
}
