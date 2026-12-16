import type { NumberedVersion } from "../model/versions";
import s from "./versions.module.css";

export default function VersionList({ items }: { items: NumberedVersion[] }) {
  return (
    <ol className={s.list}>
      {items.map((v) => (
        <li key={`${v.slug}-${v.ver}`} className={s.row}>
          <div className={s.head}>
            <span className={s.ver}>ver.{v.ver}</span>
            <time dateTime={v.date.replaceAll(".", "-")}>{v.date}</time>
          </div>
          <div>
            <h3 className={s.title}>{v.title}</h3>
            <p className={s.body}>{v.body}</p>
            {v.pending && <p className={s.pending}>{v.pending}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
