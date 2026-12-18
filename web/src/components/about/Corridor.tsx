import { Reveal } from "@/components/Reveal";
import { about } from "@/lib/content";
import s from "./about.module.css";

/** The two-city corridor as four figures on hairline rows, after Harvey's company page. */
export function Corridor() {
  return (
    <ul className={s.figures}>
      {about.figures.map((f) => (
        <Reveal as="li" key={f.value} className={`${s.grid} ${s.figure}`}>
          <span className={s.figureValue}>{f.value}</span>
          <span className={s.figureText}>{f.text}</span>
        </Reveal>
      ))}
    </ul>
  );
}
