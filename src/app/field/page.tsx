import type { Metadata } from "next";
import FieldWork from "@/features/field/ui/FieldWork";

// 기술영업, 기술지원 지원용 주소. 사실은 홈과 같은 projects.ts에서 온다.
export const metadata: Metadata = {
  title: "현장 업무",
  description: "기업, 기관 담당자와 관람객에게 로봇과 교육 프로그램을 설명하고 현장에서 운영한 기록.",
};

export default function FieldPage() {
  return (
    <main id="main">
      <FieldWork />
    </main>
  );
}
