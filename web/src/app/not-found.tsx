import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Footer } from "@/components/site/Footer";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Button } from "@/components/Button";
import { BookButton } from "@/components/site/BookButton";
import s from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
};

const routes = [
  { href: "/", t: "Home", d: "Who we are and how we work" },
  { href: "/#practice", t: "Practice", d: "Six areas of law, one team" },
  { href: "/contact", t: "Contact", d: "Offices, hours and the booking form" },
];

/** 404: says plainly what happened and offers the three likeliest next steps. Exported as out/404.html. */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <section data-theme="light" data-ground="light" className={s.section} aria-labelledby="nf-title">
          <div className={s.wrap}>
            <div className={s.head}>
              <Label>Error 404</Label>
              <Headline as="h1" id="nf-title" size="display-l" lead="This page isn't here." tone="The rest of the site is." />
              <p className={s.text}>The link may be old, or the address mistyped. These are the pages people usually look for.</p>
              <div className={s.actions}>
                <Button href="/" arrow>
                  Back to home
                </Button>
                <BookButton variant="outline">Book a consultation</BookButton>
              </div>
            </div>
            <ul className={s.routes}>
              {routes.map((r, i) => (
                <li key={r.href}>
                  <Link href={r.href} className={s.route}>
                    <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={s.rt}>{r.t}</span>
                    <span className={s.rd}>{r.d}</span>
                    <svg className={s.arrow} viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
