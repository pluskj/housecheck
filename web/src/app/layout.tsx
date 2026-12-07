import type { Metadata } from "next";
import Link from "next/link";
import { Building } from "lucide-react";
import { SITE_URL, CURRENT_YEAR } from "@/lib/house";
import { FamilyBar } from "@/components/FamilyBar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `부동산체크 — ${CURRENT_YEAR} 청약가점·전세안전진단·취득세·복비 통합 계산기`,
    template: "%s | 부동산체크",
  },
  description: `아파트 청약 가점 계산기(84점 만점), 깡통전세 위험도 진단기, ${CURRENT_YEAR} 주택 취득세 및 중개보수(복비) 법정 상한을 로그인 없이 10초 만에 계산하세요.`,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "부동산체크",
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ||
      "2XiZVIMaTlvqy2yl8ekmTR9_Ja0qOdhzS90-oYXXeqA",
    other: {
      "naver-site-verification":
        process.env.NEXT_PUBLIC_NAVER_VERIFICATION ||
        "d8cc9d1bfcc72bb4de386d9396032eae092c503f",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const adsenseId =
    process.env.NEXT_PUBLIC_ADSENSE_ID || "ca-pub-5710532873615835";

  return (
    <html lang="ko">
      <head>
        {adsenseId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
            <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
                <Building className="h-5 w-5" />
              </span>
              <span className="text-lg">부동산체크</span>
              <span className="hidden rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 sm:inline-block">
                {CURRENT_YEAR}
              </span>
            </Link>

            <nav className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <Link href="/#subscription" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-indigo-700">
                청약가점
              </Link>
              <Link href="/#jeonse-safe" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-indigo-700">
                전세안전진단
              </Link>
              <Link href="/price/60000/" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-indigo-700">
                취득세·복비
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <FamilyBar current="house" />

        <footer className="mt-16 border-t border-slate-200 bg-white py-10 text-sm text-slate-500">
          <div className="mx-auto max-w-5xl px-4 space-y-4">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 font-semibold text-slate-800">
                <Building className="h-4 w-4 text-indigo-600" />
                <span>부동산체크 (HouseCheck)</span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs">
                <Link href="/price/60000/" className="hover:text-slate-900">6억 취득세·복비</Link>
                <Link href="/jeonse/30000/" className="hover:text-slate-900">3억 전세 복비</Link>
                <Link href="/about/" className="hover:text-slate-900">서비스 소개</Link>
                <Link href="/privacy/" className="hover:text-slate-900">개인정보처리방침</Link>
                <Link href="/sitemap.xml" className="hover:text-slate-900">사이트맵</Link>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              본 서비스는 주택공급에 관한 규칙, 지방세법 및 공인중개사법 요율을 기준으로 참고용 계산 결과를
              제공합니다. 실제 세액 및 청약 자격은 관할 지자체·청약홈 공식 안내를 반드시 확인하세요.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
