import Image from "next/image";
import Link from "next/link";
import { teamProjects } from "@/features/timeline/model/timeline";
import { covers } from "../model/covers";
import s from "./team.module.css";

export default function TeamProjects() {
  return (
    <section id="team" className={s.section}>
      <h2>팀으로 만든 것, 2023</h2>
      <ul>
        {teamProjects.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`}>
              <Image src={covers[p.slug].src} alt="" width={covers[p.slug].width} height={covers[p.slug].height} sizes="240px" />
              <span>
                <b>{p.short}</b>
                {p.tagline}
                <br />
                {p.results[0]}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
