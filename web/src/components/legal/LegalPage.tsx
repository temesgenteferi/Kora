import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Button } from "@/components/Button";
import { privacyEmail, type LegalDoc } from "@/lib/legal";
import { LegalToc } from "./LegalToc";
import s from "./legal.module.css";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * One template for every legal page: a quiet hero with the date and an "In short" summary,
 * numbered sections beside a sticky contents list, and a closing line to the person who answers.
 */
export function LegalPage({ doc, other }: { doc: LegalDoc; other: LegalDoc }) {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section data-theme="light" data-ground="light" className={s.hero} aria-labelledby="legal-title">
          <div className={s.wrap}>
            <div className={`${s.grid} ${s.heroHead}`}>
              <div className={s.heroIntro}>
                <Label>{doc.label}</Label>
                <Headline as="h1" id="legal-title" size="display-l" lead={doc.lead} tone={doc.tone} />
              </div>
              <div className={s.heroAside}>
                <p className={s.lede}>{doc.intro}</p>
                <p className={s.updated}>
                  Last updated <time>{doc.updated}</time>
                </p>
              </div>
            </div>

            <div className={s.short}>
              <p className={s.shortHead}>In short</p>
              <ol className={`${s.grid} ${s.shortList}`}>
                {doc.summary.map((line, i) => (
                  <li key={line} className={s.shortItem}>
                    <span className={s.shortNum}>{num(i)}</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={s.body} aria-label={`${doc.label} in full`}>
          <div className={`${s.wrap} ${s.grid}`}>
            <div className={s.tocCol}>
              <LegalToc sections={doc.sections} />
            </div>
            <div className={s.article}>
              {doc.sections.map((x, i) => (
                <section key={x.id} id={x.id} className={s.part} aria-labelledby={`${x.id}-title`}>
                  <span className={s.partNum}>{num(i)}</span>
                  <h2 id={`${x.id}-title`} className={s.partTitle}>
                    {x.title}
                  </h2>
                  <div className={s.prose}>
                    {x.body.map((b, j) =>
                      typeof b === "string" ? (
                        <p key={j}>{b}</p>
                      ) : (
                        <ul key={j}>
                          {b.list.map((li) => (
                            <li key={li}>{li}</li>
                          ))}
                        </ul>
                      ),
                    )}
                    {x.link ? (
                      <p>
                        <Link href={x.link.href} className={s.inline}>
                          {x.link.label}
                        </Link>
                      </p>
                    ) : null}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section data-theme="sand" data-ground="sand" className={s.close} aria-labelledby="legal-close-title">
          <div className={`${s.wrap} ${s.grid}`}>
            <div className={s.closeHead}>
              <Label>Questions</Label>
              <Headline id="legal-close-title" size="heading-1" lead="Something unclear?" tone="Ask us directly." />
            </div>
            <div className={s.closeBody}>
              <p className={s.closeText}>
                Write to us about this page or about any information we hold on you. We reply within 30 days, usually much sooner.
              </p>
              <a href={`mailto:${privacyEmail}`} className={s.closeMail}>
                {privacyEmail}
              </a>
              <div className={s.closeActions}>
                <Button href="/contact" variant="outline" arrow>
                  Contact KORA
                </Button>
                <Link href={other.path} className={s.closeOther}>
                  Read the {other.label.toLowerCase()}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
