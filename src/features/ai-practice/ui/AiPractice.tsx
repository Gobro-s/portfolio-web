import { aiPractice as ai } from "@/data/projects";
import s from "./ai.module.css";

export default function AiPractice() {
  return (
    <section id="ai" className={s.section}>
      <h2>{ai.heading}</h2>
      <div>
        <ul className={s.rules}>{ai.principles.map((l) => <li key={l}>{l}</li>)}</ul>
        <details className={s.more}>
          <summary>실제로 그렇게 한 일 {ai.evidence.length}가지</summary>
          <dl>
            {ai.evidence.map((e) => <div key={e.title}><dt>{e.title}</dt><dd>{e.body.join(" ")}</dd></div>)}
          </dl>
        </details>
      </div>
    </section>
  );
}
