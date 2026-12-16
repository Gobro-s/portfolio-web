import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { versionsOf } from "@/features/versions/model/versions";
import { trackOf } from "@/features/timeline/model/timeline";
import Months from "@/features/timeline/ui/Months";
import TrackBar from "@/features/timeline/ui/TrackBar";
import VersionList from "@/features/versions/ui/VersionList";
import { covers } from "../model/covers";
import { nextOf } from "../model/detail";
import CompareTable from "./CompareTable";
import { imageSize } from "../model/image-sizes";
import s from "./article.module.css";

function Lines({ lines }: { lines: string[] }) {
  return <>{lines.map((l) => <p key={l}>{l}</p>)}</>;
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={s.block}>
      <h2 className={s.blockTitle}>{title}</h2>
      <div className={s.blockBody}>{children}</div>
    </section>
  );
}

function Point({ point: h, open }: { point: Project["highlights"][number]; open: boolean }) {
  return (
    <details className={s.point} open={open}>
      <summary>
        {h.title}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l9 9 9-9" /></svg>
      </summary>
      <div className={h.images?.length ? `${s.inside} ${s.withFigure}` : s.inside}>
        <div className={s.lines}><Lines lines={h.body} /></div>
        {h.images?.length && (
          <div className={s.figures}>
            {h.images.map(({ src, caption }) => {
              const [width, height] = imageSize(src);
              return (
                <figure key={src} className={s.figure}>
                  <Image src={src} alt="" width={width} height={height} sizes="(min-width: 900px) 42vw, 94vw" />
                  <figcaption>{caption}</figcaption>
                </figure>
              );
            })}
          </div>
        )}
      </div>
    </details>
  );
}

export default function ProjectArticle({ project: p }: { project: Project }) {
  const versions = versionsOf(p.slug);
  const next = nextOf(p.slug);
  const cover = covers[p.slug];
  const track = trackOf(p.slug);
  return (
    <article>
      <header className={s.header}>
        <div>
        <h1 className={s.title}>{p.short}</h1>
        <p className={s.tagline}>{p.tagline}</p>
        <dl className={s.facts}>
          {p.name !== p.short && <div><dt>이름</dt><dd>{p.name}</dd></div>}
          <div><dt>기간</dt><dd>{p.period}</dd></div>
          <div><dt>상태</dt><dd>{p.state}</dd></div>
          <div><dt>맡은 일</dt><dd>{p.role}</dd></div>
        </dl>
        <ul className={s.results}>{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
        <figure className={s.cover}>
          <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} style={{ objectPosition: cover.position }} loading="eager" sizes="(min-width: 900px) 48vw, 94vw" />
          <figcaption>{cover.caption}</figcaption>
        </figure>
      </header>

      {track && <div className={s.trackBlock}><Months /><TrackBar track={track} /></div>}

      <Block title="왜 만들었나"><Lines lines={p.why} /></Block>
      {p.compare && <CompareTable compare={p.compare} />}
      {versions.length > 0 && <Block title="고친 기록"><VersionList items={versions} /></Block>}
      <Block title="만든 내용">
        {p.highlights.map((h, i) => <Point key={h.title} point={h} open={i === 0} />)}
      </Block>
      <Block title="막혔던 것"><Lines lines={p.challenges} /></Block>
      <Block title="구조">
        <Lines lines={p.architecture} />
        <dl className={s.stack}>
          {p.stack.map((g) => <div key={g.label}><dt>{g.label}</dt><dd>{g.items.join(", ")}</dd></div>)}
        </dl>
      </Block>

      <Link href={`/projects/${next.slug}`} className={s.next}>다음 프로젝트, {next.short}</Link>
    </article>
  );
}
