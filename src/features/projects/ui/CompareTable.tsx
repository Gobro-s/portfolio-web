import Image from "next/image";
import type { Compare } from "@/data/projects";
import { imageSize } from "../model/image-sizes";
import s from "./compare.module.css";

export default function CompareTable({ compare: c }: { compare: Compare }) {
  const shots = [c.before, ...(c.extra ? [c.extra] : []), c.after];
  return (
    <section className={s.section}>
      <h2 className={s.heading}>원래 화면과 비교해 고친 {c.rows.length}가지</h2>
      <div className={s.shots}>
        {shots.map(({ src, caption }) => {
          const [width, height] = imageSize(src);
          return (
            <figure key={src} style={{ flexGrow: width / height, flexBasis: 0 }}>
              <Image src={src} alt="" width={width} height={height} sizes="(min-width: 900px) 24vw, 46vw" />
              <figcaption>{caption}</figcaption>
            </figure>
          );
        })}
      </div>
      <table className={s.table}>
        <thead>
          <tr><th scope="col">원래</th><th scope="col">바꾼 것</th><th scope="col">고친 이유</th></tr>
        </thead>
        <tbody>
          {c.rows.map((r) => (
            <tr key={r.now}>
              <td data-label="원래">{r.was}</td>
              <td data-label="바꾼 것" className={s.now}>{r.now}</td>
              <td data-label="고친 이유">{r.why}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
