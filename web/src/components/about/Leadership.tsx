import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { practices, team } from "@/lib/content";
import a from "./about.module.css";
import s from "./sections.module.css";

const slugOf = (name: string) => practices.find((p) => p.name === name)?.slug ?? "";

/** Leadership: the partners as rows, no portraits (Home's team slider has them). Names are SAMPLE until launch. */
export function Leadership() {
  return (
    <section data-theme="light" data-ground="light" className={a.section} aria-labelledby="leadership-title">
      <div className={a.wrap}>
        <div className={`${a.grid} ${a.headRow}`}>
          <div className={a.head}>
            <Label>Leadership</Label>
            <Headline id="leadership-title" size="display-m" lead="The partners" tone="who stay on the file." />
          </div>
          <p className={a.headLede}>
            Every matter is led by one partner from the first call to the last signature. These are the people you will speak to.
          </p>
        </div>
        <ul className={s.people}>
          {team.map((p) => (
            <Reveal as="li" key={p.name} className={`${a.grid} ${s.person}`}>
              <p className={s.personName}>{p.name}</p>
              <p className={s.personRole}>{p.role}</p>
              <p className={s.personLine}>{p.line}</p>
              <a className={s.personLink} href={`/practice/${slugOf(p.practice)}`}>
                {p.practice} <span aria-hidden="true">→</span>
              </a>
            </Reveal>
          ))}
        </ul>
        <div className={s.peopleMore}>
          <Button variant="text" href="/#team" arrow>
            Meet the team
          </Button>
        </div>
      </div>
    </section>
  );
}
