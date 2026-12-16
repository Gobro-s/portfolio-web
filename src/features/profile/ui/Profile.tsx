import { profile } from "@/data/projects";
import s from "./profile.module.css";

export default function Profile() {
  return (
    <section id="about" className={s.section}>
      <h2 className={s.heading}>이력</h2>
      <div className={s.cols}>
        <div>
          <h3>경력과 교육</h3>
          <dl className={s.rows}>
            {profile.experience.map((e) => <div key={e.label}><dt>{e.label}</dt><dd>{e.period}</dd></div>)}
            <div><dt>에너지자원융합공학</dt><dd>2022.02 졸업</dd></div>
          </dl>
          <h3>수상</h3>
          <ul>{profile.awards.map((a) => <li key={a}>{a}</li>)}</ul>
          <h3>자격</h3>
          <p>{profile.certifications.join(", ")}</p>
        </div>
        <div>
          <h3>기술을 쓴 곳</h3>
          <dl className={s.rows}>
            {profile.skills.map((k) => <div key={k.name}><dt>{k.name}</dt><dd>{k.usedIn.join(", ")}</dd></div>)}
          </dl>
          <h3>쓰는 도구</h3>
          <p>{[...profile.aiTools, ...profile.tools].join(", ")}</p>
        </div>
      </div>
    </section>
  );
}
