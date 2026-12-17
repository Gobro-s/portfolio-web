"use client";
import Link from "next/link";
import localFont from "next/font/local";
import { chapters, flat } from "../model/scenes";
import { useSceneScroll } from "../model/useSceneScroll";
import s from "./showcase.module.css";

// 마루 부리(OFL). scenes.ts의 글자만 남긴 파일이다.
const display = localFont({ src: "../../../fonts/display.woff2", variable: "--font-display", weight: "700" });

export default function Showcase() {
  const { track, active } = useSceneScroll(flat.length);
  const now = flat[active];

  return (
    <div className={display.variable}>
      <div ref={track} className={s.track} style={{ height: `${flat.length * 100 + 60}svh` }}>
        <div className={s.stage} data-tone={now.chapter?.tone ?? "day"}>
          <p className={s.where} aria-live="polite">
            {now.chapter ? (
              <>
                <b>{now.chapter.name}</b> {now.chapter.state}
              </>
            ) : (
              <b>현장에서 쓰이는 것</b>
            )}
          </p>
          {flat.map(({ scene }, i) => (
            <section
              key={scene.img + i}
              data-scene
              className={s.scene}
              data-on={i === active || undefined}
              style={{ "--ar": scene.w / scene.h } as React.CSSProperties}
            >
              <h2 className={s.sr}>
                {scene.left} {scene.right}
              </h2>
              <div className={s.words}>
                <span aria-hidden>{scene.left}</span>
                <span className={s.frame}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={scene.img} width={scene.w} height={scene.h} alt={scene.alt} className={scene.pixel ? s.pixel : undefined} />
                </span>
                <span aria-hidden>{scene.right}</span>
              </div>
              <p className={s.note}>{scene.note}</p>
            </section>
          ))}
          <ol className={s.dots} aria-hidden>
            {flat.map((_, i) => (
              <li key={i} data-on={i === active || undefined} />
            ))}
          </ol>
        </div>
      </div>

      <section className={s.close}>
        <h2>자세히 보기</h2>
        <ul>
          {chapters.map((c) => (
            <li key={c.slug}>
              <Link href={`/projects/${c.slug}`}>
                <b>{c.name}</b>
                <span>{c.state}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className={s.home}>
          만들고 고친 기록 전체는 홈에서
        </Link>
      </section>
    </div>
  );
}
