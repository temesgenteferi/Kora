import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { CtaCard } from "@/components/site/CtaCard";
import { BookButton } from "@/components/site/BookButton";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Photo } from "@/components/Photo";
import { LiveTime } from "@/components/offices/LiveTime";
import { officeHref, offices, practices, practiceHref, team, teamHref } from "@/lib/content";
import t from "@/components/team/team.module.css";
import s from "@/components/offices/offices.module.css";

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return offices.map((o) => ({ id: o.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const o = offices.find((x) => x.id === id);
  if (!o) return {};
  const path = officeHref(o);
  return {
    title: `${o.city} office`,
    description: `KORA's ${o.role.toLowerCase()} in ${o.city}: what it covers, the partners there, hours and how to visit.`,
    alternates: { canonical: path },
    openGraph: { url: path, title: `${o.city} | KORA`, description: o.line, images: ["/og.png"] },
  };
}

const pad = (n: number) => String(n).padStart(2, "0");
const Arrow = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

/**
 * One office: photo hero with live local time, what the office covers and the practices led from it beside a
 * sticky visit card, the partners there, the other office, and the page's CTA. Details are SAMPLE until launch.
 */
export default async function OfficePage({ params }: Params) {
  const { id } = await params;
  const index = offices.findIndex((x) => x.id === id);
  if (index < 0) notFound();
  const o = offices[index];
  const people = team.filter((p) => p.office === o.city);
  const led = practices.filter((p) => people.some((x) => x.name === p.lead));
  const other = offices[(index + 1) % offices.length];
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address)}`;

  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section data-theme="light" data-ground="light" className={t.hero} aria-labelledby="office-title">
          <div className={`${t.wrap} ${t.grid} ${t.profileHero}`}>
            <div className={t.profileIntro}>
              <nav aria-label="Breadcrumb">
                <ol className={t.crumbs}>
                  <li>
                    <Link href="/offices">Offices</Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">
                    {pad(index + 1)} of {pad(offices.length)}
                  </li>
                </ol>
              </nav>
              <p className={t.profileRole}>{o.role}</p>
              <h1 id="office-title" className={`${t.profileName} ${s.officeName}`}>
                {o.city}
              </h1>
              <p className={t.profileLine}>{o.line}</p>
              <div className={s.heroTime}>
                <LiveTime office={o} size="s" />
              </div>
              <div className={t.profileCta}>
                <BookButton arrow>{`Book in ${o.city}`}</BookButton>
              </div>
            </div>
            <div className={t.profilePhoto}>
              <Photo src={o.photo} alt={`${o.city} office surroundings`} priority className={t.fill} />
            </div>
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={t.section} aria-labelledby="covers-title">
          <div className={`${t.wrap} ${t.grid} ${t.profileBody}`}>
            <div className={t.article}>
              <Label as="h2">
                <span id="covers-title">The office</span>
              </Label>
              <p className={t.bioLead}>{o.covers}</p>
              <p className={t.bio}>{o.visit}</p>
              {led.length ? (
                <div className={t.articleBlock}>
                  <Label as="h2">{`Led from ${o.city}`}</Label>
                  <ul className={s.practiceRows}>
                    {led.map((p) => (
                      <li key={p.slug}>
                        <Link href={practiceHref(p)} className={s.practiceRow}>
                          <span className={s.practiceName}>{p.name}</span>
                          <span className={s.practiceLead}>Led by {p.lead}</span>
                          <Arrow className={s.arrow} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
            <aside className={t.aside} aria-label="Visit">
              <Label>Visit</Label>
              <dl className={t.glance}>
                <div>
                  <dt>Address</dt>
                  <dd>
                    {o.address}
                    <br />
                    <a href={maps} className={s.mapLink} target="_blank" rel="noopener noreferrer">
                      Open in Maps
                      <Arrow className={s.arrow} />
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Hours</dt>
                  <dd>{o.hours}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{o.phone}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${o.email}`}>{o.email}</a>
                  </dd>
                </div>
              </dl>
              <BookButton full arrow>{`Book in ${o.city}`}</BookButton>
            </aside>
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={t.section} aria-labelledby="people-title">
          <div className={t.wrap}>
            <div className={t.othersHead}>
              <div className={t.head}>
                <Label>{`Partners in ${o.city}`}</Label>
                <Headline id="people-title" size="heading-1" lead="Who you meet" tone="when you visit." />
              </div>
            </div>
            <ul className={t.others}>
              {people.map((x) => (
                <li key={x.slug}>
                  <Link href={teamHref(x)} className={t.other}>
                    <span className={t.otherPhoto}>
                      <Photo src={x.photo} alt="" focus={x.focus} className={t.fill} />
                    </span>
                    <span className={t.otherText}>
                      <span className={t.otherName}>{x.name}</span>
                      <span className={t.otherRole}>{x.role}</span>
                    </span>
                    <Arrow className={t.otherArrow} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={t.section} aria-labelledby="other-title">
          <div className={t.wrap}>
            <Link href={officeHref(other)} className={s.other}>
              <span className={s.otherText}>
                <span className={s.label} id="other-title">
                  The other office · {other.role}
                </span>
                <span className={s.otherCity}>{other.city}</span>
              </span>
              <span className={s.otherTime}>
                <LiveTime office={other} size="s" />
              </span>
              <Arrow className={s.otherArrow} />
            </Link>
          </div>
        </section>

        <CtaCard
          joined
          id="office-cta-title"
          label={`Meet in ${o.city}`}
          lead="Bring the decision,"
          tone="we bring the partner."
          text={`Book a consultation at the ${o.city} office, in person or online. We reply within one working day.`}
          photo={{
            src: "/img/offices-cta.webp",
            alt: "A partner greeting a client at the door of a wood-panelled reception, sunlight across the stone floor",
            focus: "38% 50%",
            focusPhone: "36% 45%",
          }}
          flip
        />
      </main>
      <Footer />
    </>
  );
}
