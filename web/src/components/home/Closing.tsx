import { Label } from "../Label";
import { Headline } from "../Headline";
import { Button } from "../Button";
import { BookButton } from "../site/BookButton";
import s from "./Closing.module.css";

/** 10 · Closing (Amperos R17). One last statement and the main action, on warm black above the footer. */
export function Closing() {
  return (
    <section data-theme="dark" data-ground="dark" className={s.section} aria-labelledby="closing-title">
      <div className={s.wrap}>
        <Label>Book a consultation</Label>
        <Headline as="h2" id="closing-title" size="display-l" lead="Talk to us before the decision," tone="not after." className={s.title} />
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
