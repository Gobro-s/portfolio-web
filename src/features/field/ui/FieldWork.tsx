import Link from "next/link";
import { fieldWork as f, projects } from "@/data/projects";
import s from "./field.module.css";

export default function FieldWork() {
  const bridged = projects.filter((p) => f.bridge.slugs.includes(p.slug));
  return (
    <>
      <header className={s.header}>
        <h1 className={s.title}>{f.title}</h1>
        <p className={s.lead}>{f.lead.join(" ")}</p>
        <p className={s.note}>{f.boundary}</p>
      </header>
      <ul className={s.list}>
        {f.items.map((item) => (
          <li key={item.name}>
            <div>
              <h2>{item.name}</h2>
              <p>{item.partner} · {item.period}</p>
            </div>
            <div className={s.body}>
              <p className={s.summary}>{item.summary}</p>
              <p className={s.scope}>{item.scope}</p>
              <details className={s.more}>
                <summary>자세히</summary>
                {item.body.map((l) => <p key={l}>{l}</p>)}
              </details>
            </div>
          </li>
        ))}
      </ul>
      <section className={s.bridge}>
        <h2>{f.bridge.heading}</h2>
        <p>{f.bridge.body}</p>
        <ul>{bridged.map((p) => <li key={p.slug}><Link href={`/projects/${p.slug}`}>{p.short}</Link></li>)}</ul>
      </section>
    </>
  );
}
