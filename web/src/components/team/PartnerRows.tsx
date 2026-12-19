import Link from "next/link";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { practices, practiceHref, team, teamHref } from "@/lib/content";
import s from "./team.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** Team overview: one editorial spread per partner, portrait and words alternating sides. Names, bios and portraits are SAMPLE. */
export function PartnerRows() {
  return (
    <ol className={s.spreads}>
      {team.map((p, i) => {
        const leads = practices.filter((x) => x.lead === p.name);
        return (
          <Reveal as="li" key={p.slug} className={`${s.grid} ${s.spread} ${i % 2 === 1 ? s.flip : ""}`}>
            <Link href={teamHref(p)} className={s.spreadPhoto} tabIndex={-1} aria-hidden="true">
              <Photo src={p.photo} alt="" focus={p.focus} className={s.fill} />
            </Link>
            <div className={s.spreadText}>
              <p className={s.kicker}>
                <span>
                  {pad(i + 1)} / {pad(team.length)}
                </span>
                <span>
                  {p.role} · {p.office}
                </span>
              </p>
              <h3 className={s.spreadName}>
                <Link href={teamHref(p)}>{p.name}</Link>
              </h3>
              <p className={s.spreadBio}>{p.bio[0]}</p>
              <div className={s.leads}>
                <p className={s.leadsLabel}>Leads</p>
                <ul>
                  {leads.map((x) => (
                    <li key={x.slug}>
                      <Link href={practiceHref(x)}>{x.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Button variant="text" href={teamHref(p)} arrow>
                {`${p.first}'s profile`}
              </Button>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
