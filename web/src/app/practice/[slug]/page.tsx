import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { CtaCard } from "@/components/site/CtaCard";
import { BookButton } from "@/components/site/BookButton";
import { Button } from "@/components/Button";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { ServiceRows } from "@/components/practice/ServiceRows";
import { QuestionSlider } from "@/components/practice/QuestionSlider";
import { offices, practices, practiceHref, team, teamHref } from "@/lib/content";
import s from "@/components/practice/practice.module.css";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return practices.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = practices.find((x) => x.slug === slug);
  if (!p) return {};
  const path = practiceHref(p);
  return {
    title: p.name,
    description: `${p.summary} ${p.intro.split(". ")[0]}.`,
    alternates: { canonical: path },
    openGraph: { url: path, title: `${p.name} | KORA`, description: p.summary, images: ["/og.png"] },
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * One practice (v2): title hero (sand), advice with a sticky "at a glance" aside, one-at-a-time client
 * questions (dark), and the practices it is often paired with. No Home section is repeated.
 */
export default async function PracticePage({ params }: Params) {
  const { slug } = await params;
  const index = practices.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = practices[index];
  const lead = team.find((t) => t.name === p.lead);
  const paired = p.related.map((r) => practices.find((x) => x.slug === r)!).filter(Boolean);

  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section data-theme="sand" data-ground="sand" className={s.titleHero} aria-labelledby="practice-title">
          <div className={s.wrap}>
            <nav aria-label="Breadcrumb">
              <ol className={s.crumbs}>
                <li>
                  <Link href="/practice">Practice areas</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">
                  {pad(index + 1)} of {pad(practices.length)}
                </li>
              </ol>
            </nav>
            <h1 id="practice-title" className={s.bigTitle}>
              {p.name}
            </h1>
            <p className={s.titleSummary}>{p.summary}</p>
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={s.advice} aria-labelledby="advice-title">
          <div className={`${s.wrap} ${s.grid}`}>
            <div className={s.article}>
              <p className={s.intro}>{p.intro}</p>
              <div className={s.articleBlock}>
                <Label as="h2">
                  <span id="advice-title">What we advise on</span>
                </Label>
                <ServiceRows services={p.services} />
              </div>
            </div>

            <aside className={s.aside} aria-label="At a glance">
              <Label>At a glance</Label>
              <dl className={s.facts}>
                {lead ? (
                  <div>
                    <dt>Lead partner</dt>
                    <dd>
                      <Link href={teamHref(lead)} className={s.factName}>
                        {lead.name}
                      </Link>
                      <br />
                      <span className={s.factSub}>{lead.role}</span>
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt>For</dt>
                  <dd>{p.for.join(", ")}</dd>
                </div>
                <div>
                  <dt>Offices</dt>
                  <dd>{offices.map((o) => o.city).join(" · ")}</dd>
                </div>
              </dl>
              <BookButton full arrow>
                Book a consultation
              </BookButton>
            </aside>
          </div>
        </section>

        <section data-theme="dark" data-ground="dark" className={s.ask} aria-labelledby="ask-title">
          <div className={`${s.wrap} ${s.grid}`}>
            <div className={s.askHead}>
              <Label>Is this your question?</Label>
              <Headline id="ask-title" size="heading-1" lead="What clients ask us" tone="before they decide." />
            </div>
            <QuestionSlider questions={p.questions} />
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={s.paired} aria-labelledby="paired-title">
          <div className={s.wrap}>
            <div className={s.pairedHead}>
              <div>
                <Label>Often paired with</Label>
                <Headline id="paired-title" size="heading-1" lead="Matters rarely stay" tone="in one area." />
              </div>
              <Button variant="outline" href="/practice" arrow>
                All practice areas
              </Button>
            </div>
            <ul className={s.pairedGrid}>
              {paired.map((x) => (
                <li key={x.slug} className={s.tile}>
                  <Link href={practiceHref(x)} className={s.tileLink}>
                    <span className={s.tileTop}>
                      <span className={s.tileNum}>{pad(practices.indexOf(x) + 1)}</span>
                      <span className={s.tileFor}>{x.for.join(" · ")}</span>
                    </span>
                    <span className={s.tileBody}>
                      <span className={s.tileName}>{x.name}</span>
                      <span className={s.tileSummary}>{x.summary}</span>
                    </span>
                    <svg className={s.tileArrow} viewBox="0 0 16 16" aria-hidden="true">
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
          label={`Talk to the ${p.name.toLowerCase()} team`}
          lead={p.closing.lead}
          tone={p.closing.tone}
          text={`Tell us what you are deciding. ${p.lead} or a partner from the team replies within one working day, before anything is signed.`}
        />
      </main>
      <Footer />
    </>
  );
}
