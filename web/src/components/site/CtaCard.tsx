import { Label } from "../Label";
import { Headline } from "../Headline";
import { Button } from "../Button";
import { Photo } from "../Photo";
import { BookButton } from "./BookButton";
import { booking, offices } from "@/lib/content";
import s from "./CtaCard.module.css";

type Props = {
  label: string;
  lead: string;
  tone?: string;
  text: string;
  id?: string;
  /** Follows a section on the same light ground: share one gap instead of doubling it */
  joined?: boolean;
};

/**
 * Closing call to action for inner pages. Its own form, not a copy of Home's closing band: a full-width
 * photo card (spare 11, glass office at dusk) with the words on a warm shade to the right, both ways in
 * (book or call) and the facts a visitor needs before deciding. Each page passes its own words.
 */
export function CtaCard({ label, lead, tone, text, id = "cta-title", joined = false }: Props) {
  return (
    <section data-theme="light" data-ground="light" className={s.section} data-joined={joined || undefined} aria-labelledby={id}>
      <div className={s.wrap}>
        <div className={s.card} data-theme="dark">
          <div className={s.media}>
            <Photo
              src="/img/cta-glass-office.webp"
              alt="A lawyer standing in a glass-walled office at dusk, the city lit behind her"
              focus="30% 45%"
              focusPhone="36% 45%"
              className={s.photo}
            />
            <span className={s.shade} aria-hidden="true" />
          </div>

          <div className={s.body}>
            <Label>{label}</Label>
            <Headline id={id} size="display-l" lead={lead} tone={tone} className={s.title} />
            <p className={s.text}>{text}</p>
            <div className={s.actions}>
              <BookButton arrow>Book a consultation</BookButton>
              <Button variant="text" href="/contact#offices" arrow>
                Call an office
              </Button>
            </div>
            <dl className={s.facts}>
              <div>
                <dt>Reply</dt>
                <dd>{booking.response}</dd>
              </div>
              <div>
                <dt>Offices</dt>
                <dd>{offices.map((o) => o.city).join(" · ")}</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{booking.hours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
