import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Section, Grid, type Ground } from "@/components/Section";
import { Label } from "@/components/Label";
import { Headline } from "@/components/Headline";
import { Button } from "@/components/Button";
import { Pill } from "@/components/Pill";
import { Card } from "@/components/Card";
import { Logo } from "@/components/Logo";
import s from "./system.module.css";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false },
};

const grounds: { g: Ground; name: string }[] = [
  { g: "light", name: "Paper" },
  { g: "sand", name: "Sand" },
  { g: "green", name: "Green" },
  { g: "dark", name: "Warm black" },
];

const palette: { name: string; hex: string; role: string; token: string; textOn?: string }[] = [
  { name: "Paper", hex: "#FAF8F4", role: "Logo off-white. The main ground; buttons on green and warm black.", token: "--kora-offwhite" },
  { name: "Sand", hex: "#F3EFE9", role: "Warm tint. Quiet sections between Paper ones.", token: "--kora-sand" },
  { name: "Stone", hex: "#E9E3DA", role: "Warm tint. Cards, panels and singled-out tags.", token: "--kora-stone" },
  { name: "Green", hex: "#46614B", role: "Logo green. The main button and feature sections.", token: "--kora-green" },
  { name: "Warm black", hex: "#2B2723", role: "Logo black. Headlines, text and the closing section.", token: "--kora-black" },
  { name: "Lime", hex: "#F5FFDD", role: "Logo lime. Only as text on green buttons, never a ground.", token: "--kora-lime", textOn: "--kora-green" },
];

/* Contrast of each role against its ground, from tokens.css */
/* Action shows the button text against its fill */
const ratios: Record<Ground, { ink: string; muted: string; action: string }> = {
  light: { ink: "13.97", muted: "5.62", action: "6.59" },
  sand: { ink: "13.00", muted: "5.21", action: "6.59" },
  green: { ink: "6.44", muted: "5.03", action: "13.97" },
  dark: { ink: "13.97", muted: "6.16", action: "13.97" },
};

const typeScale = [
  { token: "display-xl", spec: "Source Serif 4 text cut · 76 / 84 · phone 40", lead: "Legal insight", tone: "for confident business decisions." },
  { token: "display-l", spec: "Source Serif 4 text cut · 56 / 62 · phone 34", lead: "Entering Ethiopia,", tone: "structured from day one." },
  { token: "display-m", spec: "Source Serif 4 text cut · 48 / 56 · phone 30", lead: "We read the detail so your team can see the decision clearly." },
  { token: "heading-1", spec: "Source Serif 4 text cut · 40 / 46 · phone 28", lead: "Counsel for businesses", tone: "and investors" },
  { token: "heading-2", spec: "Source Serif 4 text cut · 32 / 37 · phone 24", lead: "Corporate and commercial" },
  { token: "heading-3", spec: "Source Serif 4 text cut · 24 / 30 · phone 20", lead: "Market entry and foreign investment" },
] as const;

const bodyScale = [
  { token: "body-l", spec: "Geist 400 · 20 / 31 · phone 18", cls: "bodyL", text: "Full-service legal counsel for businesses and investors in Ethiopia and South Africa." },
  { token: "body", spec: "Geist 400 · 16 / 25", cls: "body", text: "We advise on corporate structures, investment, finance, employment and disputes, in plain language and with the commercial picture in view." },
  { token: "small", spec: "Geist 400 · 14 / 22", cls: "small", text: "Captions, card points, form hints and footer links." },
  { token: "label", spec: "Geist 500 · 13 · +4% · caps", cls: "label", text: "Corporate & commercial" },
] as const;

const spaces = [4, 8, 12, 16, 24, 32, 40, 56, 80, 120, 160];

const practice = [
  "Corporate & commercial",
  "Investment & market entry",
  "Banking & finance",
  "Employment",
  "Regulatory & compliance",
  "Disputes",
];

const motion = [
  { name: "Smooth scroll", how: "Lenis, the page glides on wheel and touch", token: "—" },
  { name: "Hero photo opens", how: "Inset rounded frame (64px) grows to full width over one screen of scroll", token: "--ease-reveal" },
  { name: "Text flow", how: "Words of the statement go from 30% to full ink as you scroll", token: "scroll-linked" },
  { name: "Menu and booking panels", how: "Full-screen sheet wipes down from the top", token: "--dur-panel 400ms · --ease-reveal" },
  { name: "Buttons and links", how: "Colour and underline transitions", token: "--dur-ui 300ms · --ease-ui" },
  { name: "Reduced motion", how: "All durations drop to 0; scroll effects show their end state", token: "prefers-reduced-motion" },
];

export default function SystemPage() {
  return (
    <>
      <Header />
      <main>
        {/* Intro */}
        <Section ground="light" size="s" aria-labelledby="intro">
          <Grid>
            <div className={s.introText}>
              <Label>Design system · for approval</Label>
              <Headline as="h1" id="intro" size="display-xl" lead="Clarity in complexity," tone="made visible." className={s.introHead} />
            </div>
            <div className={s.introSide}>
              <p className={s.bodyL}>
                KORA&apos;s logo colours with two warm tints, Source Serif 4 for headings and Geist for text, set on the structure measured from Outten &amp; Golden. Every page is built from what is on this page and nothing else.
              </p>
              <nav aria-label="On this page" className={s.toc}>
                {["Colour", "Type", "Controls", "Grid", "Header", "Cards", "Sections", "Motion"].map((t) => (
                  <a key={t} href={`#${t.toLowerCase()}`}>
                    {t}
                  </a>
                ))}
              </nav>
            </div>
          </Grid>
        </Section>

        {/* Colour */}
        <Section ground="light" id="colour" aria-labelledby="colour-h">
          <div className={s.head}>
            <Label>Colour</Label>
            <Headline id="colour-h" size="heading-1" lead="Four logo colours," tone="two warm tints" />
          </div>
          <div className={s.swatches}>
            {palette.map((p) => (
              <figure key={p.hex} className={s.swatch}>
                <div
                  className={s.chip}
                  style={p.textOn ? { background: `var(${p.textOn})`, color: `var(${p.token})` } : { background: `var(${p.token})` }}
                  aria-hidden="true"
                >
                  {p.textOn ? "Aa" : null}
                </div>
                <figcaption>
                  <span className={s.swName}>{p.name}</span>
                  <code>{p.hex}</code>
                  <span className={s.swRole}>{p.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <h3 className={s.subHead}>Roles on each ground</h3>
          <p className={s.note}>Components only use roles. Each ground swaps the values, so the same component works everywhere. Ratios are contrast against the ground; all text passes AA.</p>
          <div className={s.groundGrid}>
            {grounds.map(({ g, name }) => (
              <div key={g} data-theme={g} className={s.groundCard}>
                <div className={s.gcTop}>
                  <Logo height={18} />
                  <span className={s.gcName}>{name}</span>
                </div>
                <dl className={s.roles}>
                  <div>
                    <dt style={{ color: "var(--ink)" }}>Ink</dt>
                    <dd>{ratios[g].ink}:1</dd>
                  </div>
                  <div>
                    <dt style={{ color: "var(--ink-muted)" }}>Muted</dt>
                    <dd>{ratios[g].muted}:1</dd>
                  </div>
                  <div>
                    <dt>
                      <span className={s.actionChip}>Action</span>
                    </dt>
                    <dd>{ratios[g].action}:1</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </Section>

        {/* Type */}
        <Section ground="light" id="type" aria-labelledby="type-h">
          <div className={s.head}>
            <Label>Type</Label>
            <Headline id="type-h" size="heading-1" lead="Source Serif speaks," tone="Geist explains." />
          </div>
          <div className={s.typeList}>
            {typeScale.map((t) => (
              <div key={t.token} className={s.typeRow}>
                <div className={s.typeMeta}>
                  <code>{t.token}</code>
                  <span>{t.spec}</span>
                </div>
                <Headline as="p" size={t.token} lead={t.lead} tone={"tone" in t ? t.tone : undefined} />
              </div>
            ))}
            {bodyScale.map((t) => (
              <div key={t.token} className={s.typeRow}>
                <div className={s.typeMeta}>
                  <code>{t.token}</code>
                  <span>{t.spec}</span>
                </div>
                {t.cls === "label" ? <Label>{t.text}</Label> : <p className={s[t.cls]}>{t.text}</p>}
              </div>
            ))}
          </div>
          <p className={s.note}>
            Every heading is Source Serif 4 at its text optical size (as Ivo sets Tiempos Text), upright, no italics. The one accent is tone: the end of a sentence drops to the muted colour. The <code>Headline</code> component takes one <code>tone</code> part, so a second can&apos;t be added. Phone sizes never go below 16px for body or 13px for labels.
          </p>
        </Section>

        {/* Controls */}
        <Section ground="light" id="controls" aria-labelledby="controls-h">
          <div className={s.head}>
            <Label>Controls</Label>
            <Headline id="controls-h" size="heading-1" lead="Buttons, links and tags" tone="on every ground" />
          </div>
          <div className={s.groundGrid}>
            {grounds.map(({ g, name }) => (
              <div key={g} data-theme={g} className={s.controlCard}>
                <span className={s.gcName}>{name}</span>
                <Button full>Book a consultation</Button>
                <Button variant="outline" full>
                  Call our Addis Ababa office
                </Button>
                <Button variant="text" arrow>
                  Read the market entry guide
                </Button>
                <div className={s.pills}>
                  <Pill>Ethiopia</Pill>
                  <Pill>South Africa</Pill>
                  <Pill marked>Cross-border</Pill>
                </div>
              </div>
            ))}
          </div>
          <p className={s.note}>Buttons are 48px tall (40 small), 2px radius, Geist 500 at 14px. Filled is the one main action per view: green with lime text on Paper and Sand, Paper with warm black on green and warm black. Outline is secondary; text links underline and draw out on hover.</p>
        </Section>

        {/* Grid */}
        <Section ground="light" id="grid" aria-labelledby="grid-h">
          <div className={s.head}>
            <Label>Grid and spacing</Label>
            <Headline id="grid-h" size="heading-1" lead="Sixteen columns," tone="eleven spaces" />
          </div>
          <Grid className={s.cols}>
            {Array.from({ length: 16 }, (_, i) => (
              <div key={i} className={s.col}>
                <span>{i + 1}</span>
              </div>
            ))}
          </Grid>
          <p className={s.note}>1440 max width · 16 columns (8 under 768) · gutter 24 → 12 · margin 32 → 16 · sections 160 → 80 (or 120 → 56), neighbours on the same ground share one gap.</p>
          <div className={s.spaces}>
            {spaces.map((n) => (
              <div key={n} className={s.space}>
                <code>{n}</code>
                <span style={{ width: `var(--space-${n})` }} />
              </div>
            ))}
          </div>
        </Section>

        {/* Header */}
        <Section ground="light" id="header" aria-labelledby="header-h">
          <div className={s.head}>
            <Label>Header</Label>
            <Headline id="header-h" size="heading-1" lead="Links where the base had search," tone="menu next to the action" />
          </div>
          <div className={s.headers}>
            {grounds.map(({ g, name }) => (
              <div key={g} className={s.headerDemo}>
                <span className={s.demoLabel}>{name}</span>
                <Header ground={g} fixed={false} />
              </div>
            ))}
          </div>
          <p className={s.note}>80px tall (64 on phones), sticky, sits on the ground of the section beneath it. Links hide under 1024; the menu panel then carries them. Menu and booking panels are built with the pages.</p>
        </Section>

        {/* Cards */}
        <Section ground="light" id="cards" aria-labelledby="cards-h">
          <div className={s.head}>
            <Label>Cards</Label>
            <Headline id="cards-h" size="heading-1" lead="Who we work with" />
          </div>
          <div className={s.cards}>
            <Card label="Businesses" title="Growing companies and established enterprises" points={["Company formation and governance", "Commercial contracts", "Employment and workforce"]} href="#cards" />
            <Card label="Investors" title="Local and international investors" points={["Market entry and licensing", "Deal structuring and due diligence", "Investment protection"]} href="#cards" />
            <Card label="Institutions" title="Institutions with cross-border needs" points={["Regulatory and compliance", "Ethiopia and South Africa matters", "Disputes and arbitration"]} href="#cards" />
          </div>
          <p className={s.placeholder}>Placeholder copy, drawn from the brand brief.</p>
        </Section>

        {/* Sample sections */}
        <div id="sections" />
        <Section ground="sand" aria-labelledby="sample-sand">
          <Grid>
            <div className={s.statement}>
              <Label>Sample section · sand · statement</Label>
              <Headline
                as="p"
                id="sample-sand"
                size="display-m"
                lead="KORA is a strategic legal partner for businesses, corporations and investors. We help you navigate complexity, manage risk and make decisions with confidence, in Ethiopia, South Africa"
                tone="and across the borders between them."
              />
            </div>
          </Grid>
        </Section>

        <Section ground="green" aria-labelledby="sample-green">
          <Grid>
            <div className={s.listIntro}>
              <Label>Sample section · green · practice</Label>
              <Headline id="sample-green" size="heading-1" lead="Full-service counsel," tone="one team." />
            </div>
            <ol className={s.numbered}>
              {practice.map((p, i) => (
                <li key={p}>
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.pName}>{p}</span>
                </li>
              ))}
            </ol>
          </Grid>
        </Section>

        <Section ground="light" aria-labelledby="sample-light">
          <Grid>
            <div className={s.splitHead}>
              <Label>Sample section · paper · layout</Label>
              <Headline id="sample-light" size="display-l" lead="Clear advice" tone="for complex markets." />
            </div>
            <div className={s.splitSide}>
              <p className={s.body}>We combine legal expertise with commercial understanding, so the advice fits the decision in front of you, not just the law behind it.</p>
              <Button arrow>Book a consultation</Button>
            </div>
            <div className={s.photo} role="img" aria-label="Placeholder for a photograph">
              <span>Photo placeholder · 16:7</span>
            </div>
          </Grid>
        </Section>

        <Section ground="dark" aria-labelledby="sample-dark">
          <Grid>
            <div className={s.closing}>
              <Label>Sample section · warm black · closing</Label>
              <Headline id="sample-dark" size="display-l" lead="Talk to us before the decision," tone="not after." />
              <div className={s.closingActions}>
                <Button>Book a consultation</Button>
                <Button variant="outline">Our offices</Button>
              </div>
            </div>
            <div className={s.offices}>
              <div>
                <Label>Addis Ababa</Label>
                <p className={s.body}>Head office · address to come</p>
              </div>
              <div>
                <Label>Johannesburg</Label>
                <p className={s.body}>South Africa office · address to come</p>
              </div>
            </div>
          </Grid>
        </Section>

        {/* Motion */}
        <Section ground="light" id="motion" aria-labelledby="motion-h">
          <div className={s.head}>
            <Label>Motion</Label>
            <Headline id="motion-h" size="heading-1" lead="Quiet," tone="like a document being read" />
          </div>
          <div className={s.motion}>
            {motion.map((m) => (
              <div key={m.name} className={s.motionRow}>
                <span className={s.mName}>{m.name}</span>
                <span className={s.body}>{m.how}</span>
                <code>{m.token}</code>
              </div>
            ))}
          </div>
          <p className={s.note}>Built and shown in the browser with the home page (step 7). Easing pair from the base: UI <code>cubic-bezier(.23, 1, .32, 1)</code>, reveals <code>cubic-bezier(.625, .05, 0, 1)</code>.</p>
        </Section>
      </main>
    </>
  );
}
