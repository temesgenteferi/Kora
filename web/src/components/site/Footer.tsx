import Link from "next/link";
import { Logo } from "../Logo";
import { Label } from "../Label";
import { BookButton } from "./BookButton";
import { officeHref, offices, practices, practiceHref } from "@/lib/content";
import s from "./Footer.module.css";

/** Footer (Amperos R17): sits on warm black, under the closing section on Home and alone on Contact. */
export function Footer() {
  return (
    <footer data-theme="dark" data-ground="dark" className={s.footer}>
      <div className={s.inner}>
        <div className={s.brand}>
          <Logo className={s.logo} />
          <p className={s.line}>Legal insight for businesses and investors in Ethiopia, South Africa and between them.</p>
          <BookButton size="s">Book a consultation</BookButton>
        </div>

        <nav className={s.cols} aria-label="Footer">
          <div>
            <Label>Practice</Label>
            <ul>
              {practices.map((p) => (
                <li key={p.name}>
                  <Link href={practiceHref(p)}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Label>Firm</Label>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/#approach">How we work</Link></li>
              <li><Link href="/team">Team</Link></li>
              <li><Link href="/#insight">Insight</Link></li>
              <li><Link href="/#faq">Questions</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <Label>Offices</Label>
            <ul>
              {offices.map((o) => (
                <li key={o.id}>
                  <Link href={officeHref(o)}>{o.city}</Link>
                  <span className={s.sub}>{o.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className={s.legal}>
          <p>© {new Date().getFullYear()} KORA Legal &amp; Advisory</p>
          <p>Information on this site is general guidance, not legal advice for your matter.</p>
          <ul className={s.legalLinks}>
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/terms">Terms</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
