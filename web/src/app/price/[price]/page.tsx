import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  BUY_PRICES,
  calcAcquisitionTax,
  calcBuyBrokerage,
  formatKRW,
  SITE_URL,
  CURRENT_YEAR,
} from "@/lib/house";
import { TaxAndBrokerageCalculator } from "@/components/HouseCalculators";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return BUY_PRICES.map((p) => ({ price: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ price: string }>;
}): Promise<Metadata> {
  const { price } = await params;
  const info = BUY_PRICES.find((p) => p.slug === price);
  if (!info) return {};
  return {
    title: `${CURRENT_YEAR} ${info.label} 아파트 매매 취득세 · 복비(중개보수) 계산`,
    description: `${info.label} 주택 매매 시 1주택(85㎡ 이하/초과) 취득세와 법정 중개보수 상한액을 한눈에 확인하세요.`,
    alternates: { canonical: `${SITE_URL}/price/${price}/` },
  };
}

export default async function PricePage({
  params,
}: {
  params: Promise<{ price: string }>;
}) {
  const { price } = await params;
  const info = BUY_PRICES.find((p) => p.slug === price);
  if (!info) notFound();

  const taxUnder85 = calcAcquisitionTax(info.won, false, 1);
  const taxOver85 = calcAcquisitionTax(info.won, true, 1);
  const fee = calcBuyBrokerage(info.won);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-indigo-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        부동산체크 홈
      </Link>

      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {CURRENT_YEAR} {info.label} 아파트 매매 취득세 · 중개보수(복비)
        </h1>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-indigo-50 p-4">
            <div className="text-xs font-semibold text-indigo-700">1주택 취득세 (85㎡ 이하)</div>
            <div className="mt-1 text-xl font-extrabold text-indigo-900">{formatKRW(taxUnder85.totalTax)}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-xs font-semibold text-slate-600">1주택 취득세 (85㎡ 초과)</div>
            <div className="mt-1 text-xl font-extrabold text-slate-900">{formatKRW(taxOver85.totalTax)}</div>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-4">
            <div className="text-xs font-semibold text-emerald-700">매매 복비 상한 ({fee.ratePct}%)</div>
            <div className="mt-1 text-xl font-extrabold text-emerald-800">{formatKRW(fee.fee)}</div>
          </div>
        </div>
      </header>

      <AdSlot slotName={`house-price-${price}`} />
      <TaxAndBrokerageCalculator initialPrice={info.won} initialMode="buy" />
    </div>
  );
}
