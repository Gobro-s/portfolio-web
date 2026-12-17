import type { Metadata } from "next";
import Showcase from "@/features/showcase/ui/Showcase";

export const metadata: Metadata = {
  title: "현장에서 쓰이는 것",
  description: "예약 키오스크, 홀로그램 스노우볼, 업무 도우미. 스크롤하면 장면이 바뀝니다.",
};

export default function ShowcasePage() {
  return (
    <main id="main">
      <Showcase />
    </main>
  );
}
