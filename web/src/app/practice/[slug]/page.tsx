import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { BookButton } from "@/components/site/BookButton";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Photo } from "@/components/Photo";
import { Closing } from "@/components/home/Closing";
import { practices, practiceHref, team } from "@/lib/content";
import s from "../practice.module.css";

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

/** One practice: hero, what we advise on, questions clients bring (sand), who leads it, other practices, closing. */
export default async function PracticePage({ params }: Params) {
  const { slug } = await params;
  const index = practices.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = practices[index];
  const lead = team.find((t) => t.name === p.lead);
  const num = String(index + 1).padStart(2, "0");

  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section data-theme="light" data-ground="light" className={s.hero} aria-labelledby="practice-title">
          <div className={`${s.wrap} ${s.grid}`}>
            <div className={s.heroHead}>
              <nav aria-label="Breadcrumb">
                <ol className={s.crumbs}>
                  <li>
                    <Link href="/practice">Practice areas</Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">{num}</li>
                </ol>
              </nav>
              <Headline as="h1" id="practice-title" size="display-l" lead={p.name} className={s.title} />
            </div>
            <p className={s.lede}>{p.intro}</p>
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={s.services} aria-labelledby="services-title">
          <div className={`${s.wrap} ${s.grid}`}>
            <div className={s.servicesHead}>
              <Label>What we advise on</Label>
              <Headline id="services-title" size="heading-1" lead={p.summary} />
            </div>
            <ol className={s.servicesList}>
              {p.services.map((x, i) => (
                <li key={x.t}>
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.itemTitle}>{x.t}</span>
                  <span className={s.itemText}>{x.d}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section data-theme="sand" data-ground="sand" className={s.questions} aria-labelledby="questions-title">
          <div className={s.wrap}>
            <div className={s.questionsHead}>
              <Label>Questions clients bring</Label>
              <Headline id="questions-title" size="heading-1" lead="If one of these is on your desk," tone="start here." />
            </div>
            <ul className={s.qList}>
              {p.questions.map((q) => (
                <li key={q} className={s.q}>
                  <p className={s.qText}>{q}</p>
                  <BookButton variant="text" arrow>
                    Ask us
                  </BookButton>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {lead ? (
          <section data-theme="light" data-ground="light" className={s.lead} aria-labelledby="lead-title">
            <div className={`${s.wrap} ${s.grid}`}>
              <Photo src={lead.photo} alt={`Portrait of ${lead.name}`} focus={lead.focus} className={s.leadPhoto} standIn />
              <div className={s.leadBody}>
                <Label>Who leads it</Label>
                <h2 id="lead-title" className={s.leadName}>
                  {lead.name}
                </h2>
                <p className={s.leadRole}>
                  {lead.role} · {lead.practice}
                </p>
                <p className={s.leadLine}>{lead.line}</p>
                <BookButton arrow>Book a consultation</BookButton>
              </div>
            </div>
          </section>
        ) : null}

        <section data-theme="sand" data-ground="sand" className={s.others} aria-labelledby="others-title">
          <div className={s.wrap}>
            <Label as="h2" className={s.othersHead}>
              <span id="others-title">Other practice areas</span>
            </Label>
            <ul className={s.othersList}>
              {practices
                .filter((x) => x.slug !== p.slug)
                .map((x) => (
                  <li key={x.slug}>
                    <Link href={practiceHref(x)}>
                      <span>{x.name}</span>
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </section>

        <Closing label={p.name} lead={p.closing.lead} tone={p.closing.tone} />
      </main>
      <Footer />
    </>
  );
}
