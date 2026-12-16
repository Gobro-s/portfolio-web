import { months } from "../model/timeline";
import s from "./timeline.module.css";

export default function Months() {
  return (
    <div className={s.months} aria-hidden="true">
      {months.map((m) => <span key={m.label} style={{ left: `${m.left}%` }}>{m.label}</span>)}
    </div>
  );
}
