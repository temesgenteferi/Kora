import Link from "next/link";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { navLinks } from "@/lib/content";
import styles from "./Header.module.css";

type Ground = "light" | "sand" | "green" | "dark";

type Props = {
  ground?: Ground;
  fixed?: boolean;
  /** Which panel is open, if any (driven by SiteHeader) */
  open?: "menu" | "book" | null;
  hidden?: boolean;
  onMenu?: () => void;
  onBook?: () => void;
};

/**
 * Header (O&G: 80px, 64 on phones). Logo left, links in the middle where O&G has its search,
 * menu trigger on the right next to Book a consultation (brief).
 * Presentational: SiteHeader adds the panels, ground-following and hide-on-scroll.
 */
export function Header({ ground = "light", fixed = true, open = null, hidden = false, onMenu, onBook }: Props) {
  return (
    <header
      data-theme={ground}
      data-open={open ?? undefined}
      className={[styles.header, fixed ? styles.fixed : "", hidden ? styles.hidden : ""].filter(Boolean).join(" ")}
    >
      <div className={styles.inner}>
        <Link href="/" className={styles.home} aria-label="KORA home">
          <Logo className={styles.logo} />
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.menu}
            aria-expanded={open === "menu"}
            aria-controls="menu-panel"
            onClick={onMenu}
          >
            <span className={styles.menuText}>{open === "menu" ? "Close" : "Menu"}</span>
            <span className={styles.bars} aria-hidden="true" />
          </button>
          <Button size="s" className={styles.cta} onClick={onBook} aria-haspopup="dialog">
            <span className={styles.ctaLong}>{open === "book" ? "Close" : "Book a consultation"}</span>
            <span className={styles.ctaShort} aria-hidden="true">
              {open === "book" ? "Close" : "Book"}
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
}
