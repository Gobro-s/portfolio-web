import type { Metadata } from "next";
import localFont from "next/font/local";
import SiteFooter from "@/features/shell/ui/SiteFooter";
import SiteHeader from "@/features/shell/ui/SiteHeader";
import "./globals.css";

// 사이트에 쓰는 글자만 남긴 파일이다. 새 글자는 scripts/subset-fonts.py로 더한다.
const body = localFont({ src: "../fonts/body.woff2", variable: "--font-body", weight: "100 900" });

const title = "고세훈, 재활용하는 개발자";
const description = "과학관에서 불편한 것을 찾아 예약 키오스크, 문서 도구, 대기열 시스템을 만들고 계속 고쳐 온 고세훈의 포트폴리오.";
const image = { url: "/og.jpg", width: 1200, height: 630, alt: "고세훈이 만들고 고친 기록 시간표" };

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: { default: title, template: "%s, 고세훈" },
  description,
  openGraph: { type: "website", title, description, locale: "ko_KR", siteName: "고세훈 포트폴리오", images: [image] },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={body.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip">본문으로 바로 가기</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
