import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JEONSE_PRICES, calcJeonseBrokerage, formatKRW, SITE_URL, CURRENT_YEAR } from "@/lib/house";
import { JeonseSafetyChecker, TaxAndBrokerageCalculator } from "@/components/HouseCalculators";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return JEONSE_PRICES.map((p) => ({ price: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ price: string }>;
}): Promise<Metadata> {
  const { price } = await params;
  const info = JEONSE_PRICES.find((p) => p.slug === price);
  if (!info) return {};
  return {
    title: `${CURRENT_YEAR} ${info.label} 전세 복비(중개보수) & 깡통전세 안전 매매가`,
    description: `${info.label} 전세 계약 시 법정 중개보수 상한과 전세가율 70% 기준 안전한 최소 매매시세를 확인하세요.`,
    alternates: { canonical: `${SITE_URL}/jeonse/${price}/` },
  };
}

export default async function JeonsePricePage({
  params,
}: {
  params: Promise<{ price: string }>;
}) {
  const { price } = await params;
  const info = JEONSE_PRICES.find((p) => p.slug === price);
  if (!info) notFound();

  const fee = calcJeonseBrokerage(info.won);
  const safeMarketPrice = Math.round(info.won / 0.7);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-indigo-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        부동산체크 홈
      </Link>

      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {CURRENT_YEAR} {info.label} 전세 중개보수(복비) & 안전 매매가 기준
        </h1>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-indigo-50 p-4">
            <div className="text-xs font-semibold text-indigo-700">전세 복비 상한 ({fee.ratePct}%)</div>
            <div className="mt-1 text-2xl font-extrabold text-indigo-900">{formatKRW(fee.fee)}</div>
            <div className="text-xs text-slate-500">부가세 10% 포함 시 최대 {formatKRW(fee.totalWithVat)}</div>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-4">
            <div className="text-xs font-semibold text-emerald-700">전세가율 70% 기준 안전 매매시세</div>
            <div className="mt-1 text-2xl font-extrabold text-emerald-800">{formatKRW(safeMarketPrice)} 이상</div>
            <div className="text-xs text-slate-500">근저당 0원 가정 시 권장 최소 매매가</div>
          </div>
        </div>
      </header>

      <AdSlot slotName={`house-jeonse-${price}`} />
      <JeonseSafetyChecker initialDeposit={info.won} />
      <TaxAndBrokerageCalculator initialPrice={info.won} initialMode="jeonse" />
    </div>
  );
}
