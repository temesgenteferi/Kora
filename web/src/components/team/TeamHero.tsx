import { BookButton } from "@/components/site/BookButton";
import { Label } from "@/components/Label";
import { teamPage } from "@/lib/content";
import { Moments } from "./Moments";
import s from "./TeamHero.module.css";

/**
 * Team hero: the headline and booking on one row, then three moments in a matter (before you book, in the room,
 * after signing) as staggered photos that drift on scroll. Names no partner, so it does not repeat the partner rows below.
 */
export function TeamHero() {
  return (
    <section data-theme="light" data-ground="light" className={s.hero} aria-labelledby="team-title">
      <div className={s.wrap}>
        <div className={`${s.grid} ${s.head}`}>
          <div className={s.intro}>
            <Label>Team</Label>
            <h1 id="team-title" className={s.title}>
              Know who is <span>on your file.</span>
            </h1>
          </div>
          <div className={s.aside}>
            <p className={s.lede}>
              Every matter at KORA is led by a partner you can name before you book. Here is who they are, where they sit and what
              they lead.
            </p>
            <BookButton arrow>Book a consultation</BookButton>
          </div>
        </div>
        <Moments items={teamPage.moments} />
      </div>
    </section>
  );
}
