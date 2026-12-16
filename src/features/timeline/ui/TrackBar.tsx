"use client";

import { useState, type CSSProperties } from "react";
import { months, type Track } from "../model/timeline";
import s from "./timeline.module.css";

/** 막대 하나. 검은 표시를 누르면 그날 고친 내용이 아래에 나온다. 처음에는 가장 최근 것을 보여 준다. */
export default function TrackBar({ track }: { track: Track }) {
  const [at, setAt] = useState(track.marks.length - 1);
  const mark = track.marks[at];
  const toRight = track.left > 45;
  return (
    <div className={s.track} style={{ "--c": track.color } as CSSProperties}>
      <div className={s.lane}>
        {months.slice(1).map((m) => <i key={m.label} className={s.grid} style={{ left: `${m.left}%` }} />)}
        <span className={s.bar} style={{ left: `${track.left}%`, width: `${track.width}%` }} />
        {track.marks.map((m, i) => (
          <button
            key={m.ver}
            type="button"
            className={s.mark}
            style={{ "--x": `${m.x}%`, "--xn": `${m.xNarrow}%` } as CSSProperties}
            aria-pressed={i === at}
            aria-label={`ver.${m.ver}, ${m.date}, ${m.title}`}
            onClick={() => setAt(i)}
            onMouseEnter={() => setAt(i)}
          />
        ))}
      </div>
      <p className={toRight ? `${s.note} ${s.right}` : s.note} style={{ "--from": `${track.left}%` } as CSSProperties} aria-live="polite">
        <b>ver.{mark.ver}</b> <time>{mark.date.slice(5)}</time> <strong>{mark.title}</strong>
        <span>{mark.body}{mark.pending && ` (${mark.pending})`}</span>
      </p>
    </div>
  );
}
