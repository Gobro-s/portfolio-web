import Link from "next/link";
import s from "./shell.module.css";

export default function SiteFooter() {
  return (
    <footer id="contact" className={s.footer}>
      <a className={s.mail} href="mailto:govelopper@gmail.com">govelopper@gmail.com</a>
      <a href="https://github.com/Gobro-s">github.com/Gobro-s</a>
      <Link href="/field">기업, 기관과 함께한 현장 업무</Link>
    </footer>
  );
}
