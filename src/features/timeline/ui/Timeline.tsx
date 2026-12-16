import Image from "next/image";
import Link from "next/link";
import { covers } from "@/features/projects/model/covers";
import { trackedProjects, trackOf } from "../model/timeline";
import Months from "./Months";
import TrackBar from "./TrackBar";
import s from "./timeline.module.css";

export default function Timeline() {
  return (
    <section id="projects" className={s.section}>
      <h1 className={s.heading}>만들고 계속 고칩니다</h1>
      <div className={s.head}>
        <p className={s.legend}>
          <span><i className={s.keyBar} />만들고 쓴 기간</span>
          <span><i className={s.keyMark} />고친 날, 누르면 내용이 나옵니다</span>
        </p>
        <Months />
      </div>
      <ul className={s.rows}>
        {trackedProjects.map((p) => {
          const track = trackOf(p.slug)!;
          const c = covers[p.slug];
          return (
            <li key={p.slug} className={s.row}>
              <Link href={`/projects/${p.slug}`} className={s.name}>
                <Image src={c.src} alt="" width={c.width} height={c.height} sizes="280px" loading="eager" style={{ objectPosition: c.position }} />
                <span>
                  <b>{p.short}</b>
                  {p.state}
                </span>
              </Link>
              <TrackBar track={track} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
