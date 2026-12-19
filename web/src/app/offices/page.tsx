import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { CtaCard } from "@/components/site/CtaCard";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Reveal } from "@/components/Reveal";
import { officeHref, offices, officesPage } from "@/lib/content";
import { OfficesHero } from "@/components/offices/OfficesHero";
import { OfficesHours } from "@/components/offices/OfficesHours";
import s from "@/components/offices/offices.module.css";

export const metadata: Metadata = {
  title: "Offices",
  description: "KORA's offices in Addis Ababa and Johannesburg: local time, working hours, and which office to contact for your matter.",
  alternates: { canonical: "/offices" },
  openGraph: { url: "/offices", title: "Offices | KORA", description: "Two cities, one working day.", images: ["/og.png"] },
};

const Arrow = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

/**
 * Offices. The deeper version of Home's two office cards and Contact's detail list, repeating neither:
 * each city as a photo window, both clocks and the shared working day (sand), which office leads your file (dark), then the CTA.
 */
export default function OfficesPage() {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <OfficesHero />

        <OfficesHours />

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
