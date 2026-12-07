import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_URL, CURRENT_YEAR } from "@/lib/house";

export const metadata: Metadata = {
  title: "서비스 소개",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-indigo-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        홈으로 돌아가기
      </Link>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-slate-700">
        <h1 className="text-2xl font-extrabold text-slate-900">부동산체크(HouseCheck) 소개</h1>
        <p>
          부동산체크는 아파트 청약 가점(84점 만점), 전세사기 예방을 위한 전세가율 안전진단,
          {CURRENT_YEAR} 주택 매매 취득세 및 법정 중개보수(복비)를 누구나 로그인 없이 즉시 계산할 수 있는
          무료 부동산 유틸리티 서비스입니다.
        </p>
      </div>
    </article>
  );
}
