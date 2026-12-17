import type { ElementType } from "react";
import styles from "./Headline.module.css";

export type HeadlineSize = "display-xl" | "display-l" | "display-m" | "heading-1" | "heading-2" | "heading-3";

type Props = {
  as?: ElementType;
  size: HeadlineSize;
  /** The headline in full ink. */
  lead: string;
  /** Optional end of the sentence, dropped to the muted tone. The only accent a headline has. */
  tone?: string;
  className?: string;
  id?: string;
};

/** Every heading is Source Serif 4, upright. The accent is tone, never style. */
export function Headline({ as: Tag = "h2", size, lead, tone, className, id }: Props) {
  return (
    <Tag id={id} className={[styles.h, styles[size], className].filter(Boolean).join(" ")}>
      {lead}
      {tone ? (
        <>
          {" "}
          <span className={styles.tone}>{tone}</span>
        </>
      ) : null}
    </Tag>
  );
}
