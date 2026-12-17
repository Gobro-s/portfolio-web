"use client";
import { useEffect, useRef, useState } from "react";

/**
 * 트랙을 지나는 만큼 장면 번호와 장면마다 열린 정도(--p, 0~1)를 정한다.
 * 한 화면 높이를 스크롤하면 장면 하나가 넘어가고, 앞 60%에서 그림이 다 열린다.
 * ponytail: rAF 없이 scroll 이벤트에서 바로 쓴다. 장면 8개라 충분하고, 숨은 탭에서도 멈추지 않는다.
 */
export function useSceneScroll(count: number) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const scenes = Array.from(el.querySelectorAll<HTMLElement>("[data-scene]"));
    const update = () => {
      const at = -el.getBoundingClientRect().top / window.innerHeight;
      const i = Math.min(count - 1, Math.max(0, Math.floor(at)));
      // 첫 장면은 처음부터 열려 있다. 첫 화면에 작업이 보여야 한다.
      scenes.forEach((s, n) => s.style.setProperty("--p", String(n === 0 ? 1 : Math.min(1, Math.max(0, (at - n) / 0.6)))));
      setActive(i);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [count]);

  return { track, active };
}
