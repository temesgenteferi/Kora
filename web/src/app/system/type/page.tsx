import type { Metadata } from "next";
import { Fraunces, Literata, Noto_Serif_Display, Source_Serif_4 } from "next/font/google";
import { Logo } from "@/components/Logo";
import s from "./type.module.css";

/* Review page only. The reference crops in /_review are the user's mood board screenshots: remove before shipping. */

const literata = Literata({ subsets: ["latin"], preload: false, variable: "--f-literata", axes: ["opsz"] });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], preload: false, variable: "--f-source", axes: ["opsz"] });
const notoDisplay = Noto_Serif_Display({ subsets: ["latin"], preload: false, variable: "--f-noto", axes: ["wdth"] });
const fraunces = Fraunces({ subsets: ["latin"], preload: false, variable: "--f-fraunces", axes: ["opsz", "SOFT", "WONK"] });

export const metadata: Metadata = { title: "Typefaces matched to references", robots: { index: false } };

const rows = [
  {
    key: "1",
    ref: "Outten & Golden",
    refFont: "Bradford LL (Lineto)",
    img: "/_review/ref-14.jpg",
    match: "Literata",
    why: "Same sturdy, warm text-serif build as Bradford: low contrast, open counters, calm at large sizes.",
    licence: "Free (OFL)",
  },
  {
    key: "2",
    ref: "Ivo",
    refFont: "Tiempos Text (Klim)",
    img: "/_review/ref-11.jpg",
    match: "Source Serif 4, text cut",
    why: "Set at its text optical size, like Tiempos Text at headline size: firm wedges, moderate contrast, a little wide.",
    licence: "Free (OFL)",
  },
  {
    key: "3",
    ref: "Harvey",
    refFont: "Harvey Serif (custom)",
    img: "/_review/ref-04.jpg",
    match: "Noto Serif Display",
    why: "High contrast and sharp, tight at display sizes. The most editorial and the most premium of the four.",
    licence: "Free (OFL)",
  },
  {
    key: "4",
    ref: "Amperos",
    refFont: "Reckless (Displaay)",
    img: "/_review/ref-09.jpg",
    match: "Fraunces, soft and wonk off",
    why: "Contemporary, high x-height, slightly soft joins, as Reckless. Warmest and most modern.",
    licence: "Free (OFL)",
  },
] as const;

export default function TypeMatchPage() {
  return (
    <main className={`${literata.variable} ${sourceSerif.variable} ${notoDisplay.variable} ${fraunces.variable} ${s.page}`}>
      <header className={s.top}>
        <Logo />
        <p className={s.kicker}>Round 3 · typefaces matched to references · for review</p>
      </header>

      <section className={s.intro}>
        <h1 className={s.title}>
          Four references, <span className={s.tone}>four free matches.</span>
        </h1>
        <p className={s.lede}>
          Left: the reference as you captured it in the mood board. Right: the closest free typeface, set with KORA&apos;s words at a similar size. Text stays in Geist on every option; colours are the approved round 2 palette.
        </p>
      </section>

      {rows.map((r) => (
        <section key={r.key} className={s.row} data-f={r.key} aria-label={`Option ${r.key}, ${r.match}`}>
          <div className={s.meta}>
            <p className={s.num}>Option {r.key}</p>
            <p className={s.matchName}>{r.match}</p>
            <dl className={s.facts}>
              <div>
                <dt>Matches</dt>
                <dd>
                  {r.ref} · {r.refFont}
                </dd>
              </div>
              <div>
                <dt>Licence</dt>
                <dd>{r.licence}</dd>
              </div>
            </dl>
            <p className={s.why}>{r.why}</p>
          </div>

          <figure className={s.ref}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.img} alt={`${r.ref} reference from the mood board`} />
            <figcaption>Reference · {r.ref}</figcaption>
          </figure>

          <div className={s.kora}>
            <p className={s.label}>KORA · {r.match}</p>
            <h2 className={s.display}>
              Legal insight <span className={s.tone}>for confident business decisions.</span>
            </h2>
            <div className={s.pair}>
              <div className={s.card}>
                <h3 className={s.cardTitle}>Addis Ababa</h3>
                <p className={s.body}>Our head office, close to the decisions that shape Ethiopian business.</p>
              </div>
              <div className={s.card}>
                <h3 className={s.cardTitle}>Investment &amp; market entry</h3>
                <p className={s.sub}>Key points</p>
                <p className={s.body}>Licensing, structuring and due diligence.</p>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className={s.paid}>
        <h2 className={s.paidTitle}>
          The originals, <span className={s.tone}>if budget allows</span>
        </h2>
        <p className={s.lede}>
          Each reference uses a paid typeface. Any of them can replace its free match later without changing the layout: Tiempos Headline and Text (Klim), Reckless (Displaay), Bradford (Lineto). Klim and Displaay offer free trial files for testing before buying a web licence.
        </p>
      </section>
    </main>
  );
}
