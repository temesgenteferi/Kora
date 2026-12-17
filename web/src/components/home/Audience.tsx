import { Label } from "../Label";
import { Headline } from "../Headline";
import { Card } from "../Card";
import { Reveal } from "../Reveal";
import { BookButton } from "../site/BookButton";
import s from "./Audience.module.css";

const audiences = [
  {
    label: "Businesses",
    title: "Growing companies and established enterprises",
    points: ["Company set-up and governance", "Contracts and commercial terms", "Employment and workforce"],
  },
  {
    label: "Investors",
    title: "Local and international investors",
    points: ["Market entry and licensing", "Deal structuring and due diligence", "Protecting your investment"],
  },
  {
    label: "Institutions",
    title: "Institutions with cross-border needs",
    points: ["Regulatory and compliance", "Matters in Ethiopia and South Africa", "Disputes and arbitration"],
  },
];

/** 3 · Who we work with (Amperos R10). Each reader finds themselves; the action opens booking. */
export function Audience() {
  return (
    <section data-theme="light" data-ground="light" className={s.section} aria-labelledby="audience-title">
      <div className={s.wrap}>
        <div className={s.head}>
          <Label>Who we work with</Label>
          <Headline id="audience-title" size="heading-1" lead="Counsel for businesses" tone="and the people who invest in them" />
        </div>
        <div className={s.cards}>
          {audiences.map((a, i) => (
            <Reveal key={a.label} delay={i * 80} className={s.cell}>
              <Card
                label={a.label}
                title={a.title}
                points={a.points}
                action={
                  <BookButton variant="text" arrow>
                    Discuss your matter
                  </BookButton>
                }
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
