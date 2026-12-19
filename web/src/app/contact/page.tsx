import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { BookingForm } from "@/components/contact/BookingForm";
import { booking, officeHref, offices } from "@/lib/content";
import s from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a consultation with KORA in Addis Ababa or Johannesburg. Tell us about the decision in front of you and a lawyer will reply.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact | KORA", description: "Book a consultation with KORA in Addis Ababa or Johannesburg.", images: ["/og.png"] },
};

const next = [
  { t: "We read your note", d: "A lawyer, not a form system, reads what you send." },
  { t: "We call you back", d: booking.response + "." },
  { t: "A first conversation", d: "About the decision in front of you. You leave knowing which questions matter." },
];

export default function Contact() {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section data-theme="light" data-ground="light" className={s.hero} aria-labelledby="contact-title">
          <div className={s.wrap}>
            <Label>Contact</Label>
            <Headline as="h1" id="contact-title" size="display-l" lead="Book a consultation." tone="Start with the decision." className={s.title} />
          </div>
        </section>

        <section data-theme="light" data-ground="light" className={s.book} aria-label="Booking form">
          <div className={`${s.wrap} ${s.bookGrid}`}>
            <div className={s.formCol}>
              <BookingForm />
            </div>
            <aside className={s.next} aria-labelledby="next-title">
              <Label as="h2">
                <span id="next-title">What happens next</span>
              </Label>
              <ol className={s.steps}>
                {next.map((n, i) => (
                  <li key={n.t}>
                    <span className={s.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={s.stepTitle}>{n.t}</span>
                    <span className={s.stepText}>{n.d}</span>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </section>

        <section id="offices" data-theme="sand" data-ground="sand" className={s.offices} aria-labelledby="offices-title">
          <div className={s.wrap}>
            <Label as="h2">
              <span id="offices-title">Offices</span>
            </Label>
            <div className={s.officeGrid}>
              {offices.map((o) => (
                <article key={o.id} id={o.id} className={s.office}>
                  <h3 className={s.city}>
                    <Link href={officeHref(o)}>{o.city}</Link>
                  </h3>
                  <p className={s.role}>{o.role}</p>
                  <dl className={s.details}>
                    <div><dt>Address</dt><dd>{o.address}</dd></div>
                    <div><dt>Phone</dt><dd>{o.phone}</dd></div>
                    <div><dt>Email</dt><dd>{o.email}</dd></div>
                    <div><dt>Hours</dt><dd>{o.hours}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
