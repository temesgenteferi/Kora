import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { CtaCard } from "@/components/site/CtaCard";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Reveal } from "@/components/Reveal";
import { LiveTime } from "@/components/offices/LiveTime";
import { HoursBar } from "@/components/offices/HoursBar";
import { officeHref, offices, officesPage } from "@/lib/content";
import s from "@/components/offices/offices.module.css";

export const metadata: Metadata = {
  title: "Offices",
  description: "KORA's offices in Addis Ababa and Johannesburg: local time, working hours, and which office to contact for your matter.",
  alternates: { canonical: "/offices" },
  openGraph: { url: "/offices", title: "Offices | KORA", description: "Two cities, one working day.", images: ["/og.png"] },
};

const words = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const base = offices[0].utc;
const overlap = Math.min(...offices.map((o) => o.close + base - o.utc)) - Math.max(...offices.map((o) => o.open + base - o.utc));

const Arrow = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

/**
 * Offices. The deeper version of Home's two office cards and Contact's detail list, repeating neither:
 * both cities live (local time, open now), the shared working day, which office to contact, then the CTA.
 * No photos here: each city's photo belongs to its own page.
 */
export default function OfficesPage() {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section data-theme="light" data-ground="light" className={s.hero} aria-labelledby="offices-title">
          <div className={s.wrap}>
            <Label>Offices</Label>
            <h1 id="offices-title" className={s.title}>
              Two cities, <span>one working day.</span>
            </h1>
            <ul className={`${s.grid} ${s.cities}`}>
              {offices.map((o, i) => (
                <Reveal as="li" key={o.id} delay={i * 100}>
                  <div className={s.city}>
                    <span className={s.label}>{o.role}</span>
                    <h2 className={s.cityName}>{o.city}</h2>
                    <LiveTime office={o} />
                    <p className={s.cityLine}>{o.line}</p>
                    <Link href={officeHref(o)} className={s.cityLink}>
                      {`The ${o.city} office`}
                      <Arrow className={s.arrow} />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={s.section} aria-labelledby="hours-title">
          <div className={s.wrap}>
            <div className={`${s.grid} ${s.headRow}`}>
              <div className={s.head}>
                <Label>Working hours</Label>
                <Headline id="hours-title" size="display-m" lead={`${words[overlap]} hours a day`} tone="both offices are open." />
              </div>
              <p className={s.headText}>
                Johannesburg is one hour behind Addis Ababa, so most of the working day is shared. A file that needs both offices moves in the same day, not overnight.
              </p>
            </div>
            <HoursBar />
          </div>
        </section>

        <section data-theme="dark" data-ground="dark" className={s.section} aria-labelledby="route-title">
          <div className={s.wrap}>
            <div className={`${s.grid} ${s.headRow}`}>
              <div className={s.head}>
                <Label>Where to start</Label>
                <Headline id="route-title" size="display-m" lead="Which office" tone="leads your file." />
              </div>
              <p className={s.headText}>Either office can take your first call. This is where most files are led from.</p>
            </div>
            <ol className={s.routes}>
              {officesPage.route.map((r, i) => {
                const o = offices.find((x) => x.id === r.office);
                return (
                  <Reveal as="li" key={r.when} delay={i * 60} className={`${s.grid} ${s.route}`}>
                    <span className={s.routeNum}>{String(i + 1).padStart(2, "0")}</span>
                    <h3 className={s.routeWhen}>{r.when}</h3>
                    <p className={s.routeText}>{r.d}</p>
                    <span className={s.routeTo}>
                      {o ? (
                        <Link href={officeHref(o)} className={s.cityLink}>
                          {o.city}
                          <Arrow className={s.arrow} />
                        </Link>
                      ) : (
                        <Link href="/contact" className={s.cityLink}>
                          Either office
                          <Arrow className={s.arrow} />
                        </Link>
                      )}
                    </span>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </section>

        <CtaCard
          id="offices-cta-title"
          label="Visit or call"
          lead="Meet the partner on your file,"
          tone="in either city."
          text="Book a consultation and say which office suits you. We reply within one working day and set the meeting in person or online."
          photo={{
            src: "/img/offices-cta.webp",
            alt: "A partner greeting a client at the door of a wood-panelled reception, sunlight across the stone floor",
            focus: "38% 50%",
            focusPhone: "36% 45%",
          }}
        />
      </main>
      <Footer />
    </>
  );
}
