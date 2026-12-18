import { Label } from "../Label";
import { Headline } from "../Headline";
import { Button } from "../Button";
import { BookButton } from "../site/BookButton";
import s from "./Closing.module.css";

type Props = { label?: string; lead?: string; tone?: string };

/**
 * 10 · Closing (Amperos R17). One last statement and the main action, on warm black above the footer.
 * Other pages pass their own words, so the statement is never repeated across pages (brand rule 3).
 */
export function Closing({ label = "Book a consultation", lead = "Talk to us before the decision,", tone = "not after." }: Props) {
  return (
    <section data-theme="dark" data-ground="dark" className={s.section} aria-labelledby="closing-title">
      <div className={s.wrap}>
        <Label>{label}</Label>
        <Headline as="h2" id="closing-title" size="display-l" lead={lead} tone={tone} className={s.title} />
        <div className={s.actions}>
          <BookButton arrow>Book a consultation</BookButton>
          <Button variant="text" href="/contact" arrow>
            Contact details
          </Button>
        </div>
      </div>
    </section>
  );
}
