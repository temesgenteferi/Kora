import type { ReactNode } from "react";
import { Button } from "./Button";
import styles from "./Card.module.css";

type Props = {
  label: string;
  title: string;
  points: string[];
  href?: string;
  cta?: string;
  /** Replaces the link, e.g. a button that opens the booking panel */
  action?: ReactNode;
};

/** Practice or audience card (Amperos R10): title, key points, one link. */
export function Card({ label, title, points, href, cta = "Learn more", action }: Props) {
  return (
    <article className={styles.card}>
      <p className={styles.label}>{label}</p>
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.points}>
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      {action ? (
        <div className={styles.link}>{action}</div>
      ) : (
        <Button variant="text" href={href} arrow className={styles.link}>
          {cta}
        </Button>
      )}
    </article>
  );
}
