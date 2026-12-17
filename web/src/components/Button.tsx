import type { ReactNode } from "react";
import styles from "./Button.module.css";

type Props = {
  variant?: "filled" | "outline" | "text";
  size?: "default" | "s";
  href?: string;
  arrow?: boolean;
  full?: boolean;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  "aria-haspopup"?: "dialog";
};

export function Button({ variant = "filled", size = "default", href, arrow, full, children, className, type = "button", onClick, ...aria }: Props) {
  const cls = [styles.btn, styles[variant === "text" ? "link" : variant], size === "s" ? styles.small : "", full ? styles.full : "", className]
    .filter(Boolean)
    .join(" ");
  const inner = (
    <>
      <span className={styles.label}>{children}</span>
      {arrow ? (
        <svg className={styles.arrow} viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ) : null}
    </>
  );
  return href ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <button type={type} className={cls} onClick={onClick} {...aria}>
      {inner}
    </button>
  );
}
