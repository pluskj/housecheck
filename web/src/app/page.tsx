import Link from "next/link";
import { BUY_PRICES, JEONSE_PRICES } from "@/lib/house";
import {
  SubscriptionScoreCalculator,
  JeonseSafetyChecker,
  TaxAndBrokerageCalculator,
} from "@/components/HouseCalculators";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12 space-y-12">
      <section className="text-center space-y-4">
        <h1 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
          청약 가점 · 전세 안전진단 · 취득세,
          <br />
          <span className="text-indigo-600">부동산 필수 계산기 한곳에서 끝</span>
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-slate-600 sm:text-base">
          로그인 없이 10초 만에 아파트 청약 가점(84점 만점), 깡통전세 위험도, 매매 취득세와
          법정 중개보수(복비) 상한을 정확히 계산하세요.
        </p>
      </section>

      <SubscriptionScoreCalculator />
      <AdSlot slotName="house-home-mid1" />
      <JeonseSafetyChecker />
      <TaxAndBrokerageCalculator />
      <AdSlot slotName="house-home-mid2" />

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-bold text-slate-900">매매가별 취득세 · 복비 바로보기</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {BUY_PRICES.map((p) => (
              <Link
                key={p.slug}
                href={`/price/${p.slug}/`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {p.label} 취득세·복비
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-bold text-slate-900">전세금별 중개보수 · 안전 매매가</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {JEONSE_PRICES.map((p) => (
              <Link
                key={p.slug}
                href={`/jeonse/${p.slug}/`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {p.label} 전세 복비
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
