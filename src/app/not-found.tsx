import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "없는 페이지" };

// 기본 404는 영문 한 줄에 돌아갈 길이 없다. 지원서 링크를 잘못 옮겨 적은 심사자가
// 여기서 멈추지 않게 홈과 프로젝트 목록 두 갈래만 둔다.
export default function NotFound() {
  return (
    <main id="main">
      <section className="wrap pt-24 pb-20 md:pt-32 md:pb-28">
        <p className="label">404</p>
        <h1 className="font-display mt-7 text-[clamp(2.4rem,5.4vw,4.1rem)] font-extrabold text-balance">
          없는 페이지입니다.
        </h1>
        <p className="mt-6 text-lg text-pretty text-foreground-dim">
          주소가 바뀌었거나 잘못 옮겨졌을 수 있습니다.
        </p>
        <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-7">
          <Link href="/" className="link-underline font-display text-lg font-bold">
            처음으로 →
          </Link>
          <Link href="/#projects" className="link-underline font-display text-lg font-bold text-accent">
            프로젝트 목록 →
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
