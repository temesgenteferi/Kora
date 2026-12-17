import type { Metadata } from "next";
import { IBM_Plex_Serif, Inter_Tight, Literata, Schibsted_Grotesk, Source_Serif_4 } from "next/font/google";
import { Logo } from "@/components/Logo";
import styles from "./options.module.css";

const interTight = Inter_Tight({ subsets: ["latin"], preload: false, variable: "--font-inter-tight", weight: ["400", "500", "600"] });
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], preload: false, variable: "--font-schibsted", weight: ["400", "500", "600"] });

const sourceSerif = Source_Serif_4({ subsets: ["latin"], preload: false, variable: "--font-source-serif", axes: ["opsz"] });
const literata = Literata({ subsets: ["latin"], preload: false, variable: "--font-literata", axes: ["opsz"] });
const plexSerif = IBM_Plex_Serif({ subsets: ["latin"], preload: false, variable: "--font-plex-serif", weight: ["400", "500"] });

export const metadata: Metadata = { title: "Type and colour options", robots: { index: false } };

const sans = [
  { key: "a", name: "Geist", note: "Precise and engineered. Narrow, even rhythm; reads like a well-made instrument." },
  { key: "b", name: "Inter Tight", note: "Neutral and institutional. The calmest of the three; nothing draws attention to itself." },
  { key: "c", name: "Schibsted Grotesk", note: "Editorial grotesk from a newspaper house. Firmer shapes, a little more voice." },
] as const;

const serifs = [
  { key: "d", name: "Source Serif 4", note: "Closest free match to the Tiempos serif Ivo uses. Sturdy, upright, made for reading at any size." },
  { key: "e", name: "Literata", note: "Softer and warmer. Generous shapes that stay calm at headline size." },
  { key: "f", name: "IBM Plex Serif", note: "Most institutional. Squared, mechanical details; feels like a formal document." },
] as const;

const grounds = [
  { name: "Paper", hex: "#FAF8F4", role: "Main ground", from: "Logo off-white", ink: "#2B2723" },
  { name: "Sand", hex: "#F3EFE9", role: "Quiet sections", from: "New warm tint", ink: "#2B2723" },
  { name: "Stone", hex: "#E9E3DA", role: "Cards, panels", from: "New warm tint", ink: "#2B2723" },
  { name: "Green", hex: "#46614B", role: "Feature sections, main button", from: "Logo green", ink: "#FAF8F4" },
  { name: "Warm black", hex: "#2B2723", role: "Text, closing section", from: "Logo black", ink: "#FAF8F4" },
  { name: "Lime", hex: "#F5FFDD", role: "Text on green only, never a ground", from: "Logo lime", ink: "#2B2723" },
];

const practice = ["Corporate & commercial", "Investment & market entry", "Banking & finance", "Employment"];

function Specimen({ k }: { k: string }) {
  return (
    <div className={`${styles.specimen} ${styles.opt}`} data-opt={k}>
      <div className={`${styles.block} ${styles.paper}`}>
        <p className={styles.label}>Hero</p>
        <h2 className={styles.hero}>
          Legal insight <span className={styles.tone}>for confident business decisions.</span>
        </h2>
        <p className={styles.body}>
          We combine legal expertise with commercial understanding, so the advice fits the decision in front of you.
        </p>
        <div className={styles.actions}>
          <span className={styles.btn}>Book a consultation</span>
          <span className={styles.link}>Our practice →</span>
        </div>
      </div>

      <div className={`${styles.block} ${styles.sand}`}>
        <p className={styles.label}>Statement</p>
        <p className={styles.statement}>
          KORA is a strategic legal partner for businesses, corporations and investors in Ethiopia, South Africa{" "}
          <span className={styles.tone}>and across the borders between them.</span>
        </p>
      </div>

      <div className={`${styles.block} ${styles.green}`}>
        <p className={styles.label}>Practice</p>
        <ol className={styles.list}>
          {practice.map((p, i) => (
            <li key={p}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <span>{p}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className={`${styles.block} ${styles.paper}`}>
        <article className={styles.card}>
          <p className={styles.label}>Investors</p>
          <h3 className={styles.cardTitle}>Local and international investors</h3>
          <ul className={styles.points}>
            <li>Market entry and licensing</li>
            <li>Deal structuring and due diligence</li>
          </ul>
        </article>
      </div>

      <div className={`${styles.block} ${styles.dark}`}>
        <p className={styles.label}>Closing</p>
        <h3 className={styles.closing}>
          Talk to us before the decision, <span className={styles.tone}>not after.</span>
        </h3>
        <span className={`${styles.btn} ${styles.btnLight}`}>Book a consultation</span>
      </div>
    </div>
  );
}

export default function OptionsPage() {
  return (
    <main className={`${interTight.variable} ${schibsted.variable} ${sourceSerif.variable} ${literata.variable} ${plexSerif.variable} ${styles.page}`}>
      <header className={styles.top}>
        <Logo />
        <p className={styles.kicker}>Round 2 · type and colour · for review</p>
      </header>

      <section className={styles.intro}>
        <h1 className={styles.title}>
          Warm grounds, upright type, <span className={styles.tone}>no lime background.</span>
        </h1>
        <ul className={styles.changes}>
          <li>Newsreader and the italic accent are gone. Compare one sans for everything (A–C) with an upright serif for headlines only (D–F).</li>
          <li>The accent is now tone, not style: the end of a headline drops to muted, as Ivo and Harvey do.</li>
          <li>Lime leaves the grounds. It only appears as text on green, the way Ivo uses its pale green on olive.</li>
          <li>Two warm tints join the logo colours so pages can change ground without leaving the family.</li>
        </ul>
      </section>

      <section className={styles.palette} aria-label="Palette">
        {grounds.map((g) => (
          <div key={g.name} className={styles.swatch}>
            <div className={styles.chip} style={{ background: g.hex, color: g.ink }}>
              <span>Aa</span>
            </div>
            <p className={styles.swName}>{g.name}</p>
            <p className={styles.swMeta}>
              {g.hex} · {g.from}
            </p>
            <p className={styles.swMeta}>{g.role}</p>
          </div>
        ))}
      </section>

      <section className={styles.group} aria-label="Sans options">
        <div className={styles.groupHead}>
          <h2 className={styles.groupTitle}>Sans</h2>
          <p className={styles.groupNote}>One family for everything: headlines, text, labels and buttons.</p>
        </div>
        <div className={styles.compare}>
          {sans.map((o, i) => (
            <div key={o.key} className={styles.col}>
              <div className={`${styles.colHead} ${styles.opt}`} data-opt={o.key}>
                <p className={styles.optKey}>{String.fromCharCode(65 + i)}</p>
                <p className={styles.optName}>{o.name}</p>
                <p className={styles.optNote}>{o.note}</p>
              </div>
              <Specimen k={o.key} />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.group} aria-label="Serif options">
        <div className={styles.groupHead}>
          <h2 className={styles.groupTitle}>Serif headlines</h2>
          <p className={styles.groupNote}>Upright serif for headlines, statements and the practice list only. No italics. Text, labels and buttons stay in Geist.</p>
        </div>
        <div className={styles.compare}>
          {serifs.map((o, i) => (
            <div key={o.key} className={styles.col}>
              <div className={`${styles.colHead} ${styles.opt}`} data-opt={o.key}>
                <p className={styles.optKey}>{String.fromCharCode(68 + i)}</p>
                <p className={styles.optName}>{o.name}</p>
                <p className={styles.optNote}>{o.note}</p>
              </div>
              <Specimen k={o.key} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
