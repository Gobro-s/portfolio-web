import Link from "next/link";
import { profile } from "@/data/projects";
import s from "./shell.module.css";

export default function SiteHeader() {
  return (
    <header className={s.header}>
      <Link href="/" className={s.name}>{profile.name}</Link>
      <nav aria-label="주 메뉴">
        <ul className={s.nav}>
          <li><Link href="/#projects">만든 것</Link></li>
          <li className={s.wide}><Link href="/#team">팀 프로젝트</Link></li>
          <li className={s.wide}><Link href="/#ai">AI와 일하는 방식</Link></li>
          <li><Link href="/#about">이력</Link></li>
          <li><a href="#contact">연락</a></li>
        </ul>
      </nav>
    </header>
  );
}
