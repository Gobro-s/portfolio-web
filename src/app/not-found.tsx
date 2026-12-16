import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "없는 페이지" };

export default function NotFound() {
  return (
    <main id="main" style={{ padding: "12vh var(--pad) 20vh" }}>
      <h1 style={{ fontSize: 44 }}>없는 페이지입니다</h1>
      <p style={{ margin: "24px 0", fontSize: 19 }}>주소가 바뀌었거나 잘못 옮겨졌을 수 있습니다.</p>
      <Link href="/" style={{ fontSize: 22, fontWeight: 800 }}>처음 화면으로 가기</Link>
    </main>
  );
}
