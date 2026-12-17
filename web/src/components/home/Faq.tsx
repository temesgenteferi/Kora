import { Label } from "../Label";
import { Headline } from "../Headline";
import { booking } from "@/lib/content";
import s from "./Faq.module.css";

const faqs = [
  {
    q: "What happens in the first consultation?",
    a: "We listen to the decision you are facing, ask the questions that matter and tell you plainly what kind of help you need, if any.",
  },
  {
    q: "How are fees set?",
    a: "After the first conversation we agree the scope in writing, with a fixed or capped fee wherever the work allows. No work starts before you agree.",
  },
  {
    q: "Can you advise on matters in both Ethiopia and South Africa?",
    a: "Yes. Our offices in Addis Ababa and Johannesburg work as one team for clients with interests in both countries.",
  },
  {
    q: "Do you work with foreign investors?",
    a: "Yes. Market entry, licensing, structure and foreign exchange questions are a large part of our work.",
  },
  {
    q: "How quickly will you reply?",
    a: `${booking.response}. If your matter is urgent, call the office nearest to you.`,
  },
];

/** 9 · FAQ (Harvey R15). Native <details> rows; heading sticky on the left at desktop. */
export function Faq() {
  return (
    <section id="faq" data-theme="light" data-ground="light" className={s.section} aria-labelledby="faq-title">
      <div className={s.wrap}>
        <div className={s.head}>
          <Label>Questions</Label>
          <Headline id="faq-title" size="heading-1" lead="Before you" tone="book." />
        </div>
        <div className={s.list}>
          {faqs.map((f) => (
            <details key={f.q} className={s.item} name="faq">
              <summary className={s.q}>
                <span>{f.q}</span>
                <span className={s.icon} aria-hidden="true" />
              </summary>
              <p className={s.a}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
