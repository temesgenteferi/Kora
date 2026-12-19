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
import { ServiceRows } from "@/components/practice/ServiceRows";
import { practices, practiceHref, team, teamHref } from "@/lib/content";
import s from "@/components/team/team.module.css";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return team.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = team.find((x) => x.slug === slug);
  if (!p) return {};
  const path = teamHref(p);
  return {
    title: `${p.name}, ${p.role}`,
    description: `${p.name} is ${p.role.toLowerCase()} at KORA in ${p.office}. ${p.line}`,
    alternates: { canonical: path },
    openGraph: { url: path, title: `${p.name} | KORA`, description: p.line, images: ["/og.png"] },
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * One partner: portrait hero, profile with a sticky "at a glance" aside and the work they lead,
 * the other partners, and the Team call to action. SAMPLE people until launch.
 */
export default async function PartnerPage({ params }: Params) {
  const { slug } = await params;
  const index = team.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = team[index];
  const leads = practices.filter((x) => x.lead === p.name);
  const work: { t: string; d: string }[] = leads.flatMap((x) => x.services.map((v) => ({ t: v.t, d: v.d }))).slice(0, 6);
  const others = team.filter((x) => x.slug !== p.slug);

  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section data-theme="light" data-ground="light" className={s.hero} aria-labelledby="partner-title">
          <div className={`${s.wrap} ${s.grid} ${s.profileHero}`}>
            <div className={s.profileIntro}>
              <nav aria-label="Breadcrumb">
                <ol className={s.crumbs}>
                  <li>
                    <Link href="/team">Team</Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">
                    {pad(index + 1)} of {pad(team.length)}
                  </li>
                </ol>
              </nav>
              <p className={s.profileRole}>
                {p.role} · {p.office}
              </p>
              <h1 id="partner-title" className={s.profileName}>
                {p.name}
              </h1>
              <p className={s.profileLine}>{p.line}</p>
              <div className={s.profileCta}>
                <BookButton arrow>{`Book with ${p.first}`}</BookButton>
              </div>
            </div>
            <div className={s.profilePhoto}>
              <Photo src={p.photo} alt={`Portrait of ${p.name}, ${p.role}`} focus={p.focus} priority className={s.fill} />
            </div>
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={`${s.section} ${s.joined}`} aria-labelledby="profile-title">
          <div className={`${s.wrap} ${s.grid} ${s.profileBody}`}>
            <div className={s.article}>
              <Label as="h2">
                <span id="profile-title">Profile</span>
              </Label>
              <p className={s.bioLead}>{p.bio[0]}</p>
              <p className={s.bio}>{p.bio[1]}</p>
              {work.length ? (
                <div className={s.articleBlock}>
                  <Label as="h2">{`What ${p.first} works on`}</Label>
                  <ServiceRows services={work} />
                </div>
              ) : null}
            </div>
            <aside className={s.aside} aria-label="At a glance">
              <Label>At a glance</Label>
              <dl className={s.glance}>
                <div>
                  <dt>Role</dt>
                  <dd>{p.role}</dd>
                </div>
                <div>
                  <dt>Office</dt>
                  <dd>{p.office}</dd>
                </div>
                <div>
                  <dt>Leads</dt>
                  <dd>
                    <ul className={s.glanceLinks}>
                      {leads.map((x) => (
                        <li key={x.slug}>
                          <Link href={practiceHref(x)}>{x.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${p.email}`}>{p.email}</a>
                  </dd>
                </div>
              </dl>
              <BookButton full arrow>{`Book with ${p.first}`}</BookButton>
            </aside>
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={`${s.section} ${s.joined}`} aria-labelledby="others-title">
          <div className={s.wrap}>
            <div className={s.othersHead}>
              <div className={s.head}>
                <Label>Other partners</Label>
                <Headline id="others-title" size="heading-1" lead="The rest of the team," tone="on the same files." />
              </div>
            </div>
            <ul className={s.others}>
              {others.map((x) => (
                <li key={x.slug}>
                  <Link href={teamHref(x)} className={s.other}>
                    <span className={s.otherPhoto}>
                      <Photo src={x.photo} alt="" focus={x.focus} className={s.fill} />
                    </span>
                    <span className={s.otherText}>
                      <span className={s.otherName}>{x.name}</span>
                      <span className={s.otherRole}>
                        {x.role} · {x.office}
                      </span>
                    </span>
                    <svg className={s.otherArrow} viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaCard
          joined
          id="partner-cta-title"
          label={`Talk to ${p.first}`}
          lead="Start with the partner"
          tone="who will stay on it."
          text={`Tell us what you are deciding. ${p.first} replies within one working day, before anything is signed.`}
          photo={{
            src: "/img/team-cta.webp",
            alt: "A partner listening across a polished meeting table, afternoon light on the wall behind her",
            focus: "64% 45%",
            focusPhone: "64% 40%",
          }}
          flip
        />
      </main>
      <Footer />
    </>
  );
}
