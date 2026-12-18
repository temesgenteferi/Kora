import { Label } from "../Label";
import { Headline } from "../Headline";
import { Button } from "../Button";
import { Photo } from "../Photo";
import { BookButton } from "./BookButton";
import { offices } from "@/lib/content";
import s from "./CtaCard.module.css";

type Props = {
  label: string;
  lead: string;
  tone?: string;
  text: string;
  id?: string;
  /** Follows a section on the same light ground: share one gap instead of doubling it */
  joined?: boolean;
  /** The page's own photo; defaults to the practice pages' glass office */
  photo?: { src: string; alt: string; focus?: string; focusPhone?: string };
  /** Photo on the right, words on the left */
  flip?: boolean;
};

const defaultPhoto = {
  src: "/img/cta-glass-office.webp",
  alt: "A lawyer standing in a glass-walled office at dusk, the city lit behind her",
  focus: "38% 50%",
  focusPhone: "38% 40%",
};

/**
 * Closing call to action for inner pages. Its own form, not a copy of Home's closing band: a split card,
 * photo on one half (each page can pass its own; flip puts it on the right), words on solid warm black, so no
 * text ever sits on the photo. Two ways in (book or call), then three facts as aligned rows.
 */
export function CtaCard({ label, lead, tone, text, id = "cta-title", joined = false, photo = defaultPhoto, flip = false }: Props) {
  return (
    <section data-theme="light" data-ground="light" className={s.section} data-joined={joined || undefined} aria-labelledby={id}>
      <div className={s.wrap}>
        <div className={s.card} data-theme="dark" data-flip={flip || undefined}>
          <div className={s.media}>
            <Photo src={photo.src} alt={photo.alt} focus={photo.focus} focusPhone={photo.focusPhone} className={s.photo} />
          </div>

          <div className={s.body}>
            <div className={s.top}>
            <Label>{label}</Label>
            <Headline id={id} size="display-m" lead={lead} tone={tone} className={s.title} />
            <p className={s.text}>{text}</p>
            <div className={s.actions}>
              <BookButton arrow>Book a consultation</BookButton>
              <Button variant="text" href="/contact#offices" arrow>
                Call an office
              </Button>
            </div>
            </div>
            <dl className={s.facts}>
              <div className={s.fact}>
                <dt>Reply</dt>
                <dd>Within one working day</dd>
              </div>
              <div className={s.fact}>
                <dt>Offices</dt>
                <dd>{offices.map((o) => o.city).join(" · ")}</dd>
              </div>
              <div className={s.fact}>
                <dt>Hours</dt>
                <dd>Monday to Friday, 8:30–17:30</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
