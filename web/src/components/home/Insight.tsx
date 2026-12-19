import { Label } from "../Label";
import { Headline } from "../Headline";
import { Button } from "../Button";
import { Photo } from "../Photo";
import s from "./Insight.module.css";

/**
 * 7 · Insight (O&G R6). A photo panel inset within the page margins, one featured piece set on it.
 * PLACEHOLDER: whether a real market-entry guide exists is an open question (section plan).
 */
export function Insight() {
  return (
    <section
      id="insight"
      data-theme="light"
      data-ground="light"
      className={s.section}
      aria-labelledby="insight-title"
    >
      <div className={s.frame}>
        <div className={s.panel} data-theme="dark" data-ground="dark">
          <Photo
            src="/img/p6-insight.webp"
            alt="A long wood-panelled corridor striped with sunlight, one figure walking towards a bright doorway"
            focus="60% 50%"
            focusPhone="80% 50%"
            className={s.photo}
          />
          <div className={s.shade} aria-hidden="true" />
          <div className={s.inner}>
            <div className={s.card}>
              <Label>Insight · Guide</Label>
              <Headline
                id="insight-title"
                size="heading-1"
                lead="Entering the Ethiopian market:"
                tone="what to settle first."
              />
              <p className={s.text}>
                Licensing, structure, foreign exchange and staffing: the four
                questions to answer before you commit, in a short guide written
                for investors and boards.
              </p>
              <Button variant="outline" href="/contact" arrow>
                Ask for the guide
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
