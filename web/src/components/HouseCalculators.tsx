"use client";

import { useMemo, useState } from "react";
import { Award, ShieldAlert, Calculator, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import {
  calcAcquisitionTax,
  calcBuyBrokerage,
  calcJeonseBrokerage,
  formatKRW,
} from "@/lib/house";

export function SubscriptionScoreCalculator() {
  const [homelessYears, setHomelessYears] = useState(7); // 0..15 -> 2..32
  const [dependents, setDependents] = useState(2); // 0..6 -> 5..35
  const [accountYears, setAccountYears] = useState(7); // 0..15 -> 1..17

  const scoreHomeless = homelessYears === 0 ? 0 : Math.min(32, homelessYears * 2 + 2);
  const scoreDependents = Math.min(35, dependents * 5 + 5);
  const scoreAccount = accountYears === 0 ? 1 : Math.min(17, accountYears + 2);
  const total = scoreHomeless + scoreDependents + scoreAccount;

  const tier =
    total >= 65
      ? { label: "서울 인기 단지 안정권", color: "text-emerald-700 bg-emerald-50 border-emerald-200" }
      : total >= 50
        ? { label: "수도권 주요 단지 경쟁 가능", color: "text-indigo-700 bg-indigo-50 border-indigo-200" }
        : { label: "추첨제·특별공급·비규제 지역 병행 권장", color: "text-amber-700 bg-amber-50 border-amber-200" };

  return (
    <section id="subscription" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
        <Award className="h-3.5 w-3.5" />
        84점 만점 청약 가점 계산기
      </span>
      <h2 className="mt-2 text-xl font-bold text-slate-900">내 아파트 청약 가점 바로 계산</h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        <div>
          <label className="flex justify-between text-xs font-semibold text-slate-600">
            <span>무주택 기간</span>
            <span className="text-indigo-700">{homelessYears >= 15 ? "15년 이상" : `${homelessYears}년`} ({scoreHomeless}점)</span>
          </label>
          <input
            type="range"
            min={0}
            max={15}
            value={homelessYears}
            onChange={(e) => setHomelessYears(Number(e.target.value))}
            className="mt-2 w-full accent-indigo-600"
          />
          <p className="mt-1 text-[11px] text-slate-400">만 30세(또는 혼인일)부터 산정 · 최대 32점</p>
        </div>

        <div>
          <label className="flex justify-between text-xs font-semibold text-slate-600">
            <span>부양가족 수 (본인 제외)</span>
            <span className="text-indigo-700">{dependents >= 6 ? "6명 이상" : `${dependents}명`} ({scoreDependents}점)</span>
          </label>
          <input
            type="range"
            min={0}
            max={6}
            value={dependents}
            onChange={(e) => setDependents(Number(e.target.value))}
            className="mt-2 w-full accent-indigo-600"
          />
          <p className="mt-1 text-[11px] text-slate-400">배우자·직계존비속 포함 · 최대 35점</p>
        </div>

        <div>
          <label className="flex justify-between text-xs font-semibold text-slate-600">
            <span>청약통장 가입기간</span>
            <span className="text-indigo-700">{accountYears >= 15 ? "15년 이상" : `${accountYears}년`} ({scoreAccount}점)</span>
          </label>
          <input
            type="range"
            min={0}
            max={15}
            value={accountYears}
            onChange={(e) => setAccountYears(Number(e.target.value))}
            className="mt-2 w-full accent-indigo-600"
          />
          <p className="mt-1 text-[11px] text-slate-400">배우자 통장 기간 합산(최대 3점) 별도 · 최대 17점</p>
        </div>
      </div>

      <div className={`mt-6 flex flex-col justify-between gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center ${tier.color}`}>
        <div>
          <div className="text-xs font-semibold opacity-80">총 청약 가점</div>
          <div className="mt-1 text-3xl font-extrabold">
            {total}점 <span className="text-base font-semibold opacity-70">/ 84점</span>
          </div>
        </div>
        <div className="rounded-xl bg-white/80 px-4 py-2.5 text-sm font-bold">
          {tier.label}
        </div>
      </div>
    </section>
  );
}

export function JeonseSafetyChecker({ initialDeposit = 300_000_000 }: { initialDeposit?: number }) {
  const [marketPrice, setMarketPrice] = useState(Math.round(initialDeposit * 1.45));
  const [deposit, setDeposit] = useState(initialDeposit);
  const [seniorDebt, setSeniorDebt] = useState(0);

  const ratio = marketPrice > 0 ? Number((((deposit + seniorDebt) / marketPrice) * 100).toFixed(1)) : 0;
  const status =
    ratio <= 70
      ? { level: "안전 구간", desc: "전세가율 70% 이하로 비교적 안전하며 HUG 전세보증보험 가입 가능성이 높습니다.", icon: CheckCircle2, cls: "border-emerald-200 bg-emerald-50 text-emerald-900" }
      : ratio <= 80
        ? { level: "주의 구간", desc: "전세가율 70~80% 구간입니다. 등기부등본 근저당 및 공시가격(126% 룰)을 반드시 확인하세요.", icon: AlertTriangle, cls: "border-amber-200 bg-amber-50 text-amber-900" }
        : { level: "깡통전세 위험", desc: "전세가율 80% 초과! 경매 시 보증금 미반환 위험이 높으며 전세보증보험 가입이 거절될 수 있습니다.", icon: XCircle, cls: "border-rose-200 bg-rose-50 text-rose-900" };

  const Icon = status.icon;

  return (
    <section id="jeonse-safe" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
        <ShieldAlert className="h-3.5 w-3.5" />
        전세사기 · 깡통전세 예방 진단기
      </span>
      <h2 className="mt-2 text-xl font-bold text-slate-900">전세가율 안전도 즉시 체크</h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600">주택 매매시세 (원)</label>
          <input
            type="number"
            step={10_000_000}
            value={marketPrice}
            onChange={(e) => setMarketPrice(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">전세 보증금 (원)</label>
          <input
            type="number"
            step={10_000_000}
            value={deposit}
            onChange={(e) => setDeposit(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">선순위 근저당·융자 (원)</label>
          <input
            type="number"
            step={10_000_000}
            value={seniorDebt}
            onChange={(e) => setSeniorDebt(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
        </div>
      </div>

      <div className={`mt-5 flex items-start gap-3 rounded-2xl border p-5 ${status.cls}`}>
        <Icon className="mt-0.5 h-6 w-6 shrink-0" />
        <div>
          <div className="text-lg font-extrabold">
            전세가율 {ratio}% — {status.level}
          </div>
          <p className="mt-1 text-xs leading-relaxed opacity-90">{status.desc}</p>
        </div>
      </div>
    </section>
  );
}

export function TaxAndBrokerageCalculator({
  initialPrice = 600_000_000,
  initialMode = "buy",
}: {
  initialPrice?: number;
  initialMode?: "buy" | "jeonse";
}) {
  const [mode, setMode] = useState<"buy" | "jeonse">(initialMode);
  const [price, setPrice] = useState(initialPrice);
  const [isOver85, setIsOver85] = useState(false);
  const [housingCount, setHousingCount] = useState<1 | 2 | 3>(1);

  const tax = useMemo(
    () => calcAcquisitionTax(price, isOver85, housingCount),
    [price, isOver85, housingCount]
  );
  const fee = useMemo(
    () => (mode === "buy" ? calcBuyBrokerage(price) : calcJeonseBrokerage(price)),
    [mode, price]
  );

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            <Calculator className="h-3.5 w-3.5" />
            취득세 · 중개보수(복비) 계산기
          </span>
          <h2 className="mt-2 text-xl font-bold text-slate-900">
            매매 취득세 & 부동산 복비 상한 계산
          </h2>
        </div>

        <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMode("buy")}
            className={`rounded-lg px-3.5 py-1.5 ${mode === "buy" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-600"}`}
          >
            매매
          </button>
          <button
            type="button"
            onClick={() => setMode("jeonse")}
            className={`rounded-lg px-3.5 py-1.5 ${mode === "jeonse" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-600"}`}
          >
            전세
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600">
            {mode === "buy" ? "매매가 (원)" : "전세 보증금 (원)"}
          </label>
          <input
            type="number"
            step={10_000_000}
            value={price}
            onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
        </div>

        {mode === "buy" && (
          <>
            <div>
              <label className="block text-xs font-semibold text-slate-600">취득 후 주택 수</label>
              <div className="mt-1.5 flex gap-1.5">
                {([1, 2, 3] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setHousingCount(cnt)}
                    className={`flex-1 rounded-xl border py-2.5 text-xs font-bold ${
                      housingCount === cnt
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {cnt === 3 ? "3주택+" : `${cnt}주택`}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">전용면적</label>
              <div className="mt-1.5 flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsOver85(false)}
                  className={`flex-1 rounded-xl border py-2.5 text-xs font-bold ${
                    !isOver85
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700"
                  }`}
                >
                  85㎡ 이하
                </button>
                <button
                  type="button"
                  onClick={() => setIsOver85(true)}
                  className={`flex-1 rounded-xl border py-2.5 text-xs font-bold ${
                    isOver85
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700"
                  }`}
                >
                  85㎡ 초과
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
          <div className="text-xs font-semibold text-indigo-700">
            중개보수(복비) 법정 상한 ({fee.ratePct}%)
          </div>
          <div className="mt-1 text-2xl font-extrabold text-indigo-900">
            {formatKRW(fee.fee)}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            부가세(10%) 포함 시 최대 {formatKRW(fee.totalWithVat)}
          </div>
        </div>

        {mode === "buy" && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="text-xs font-semibold text-slate-600">
              예상 취득세 합계 (기본세율 {tax.baseRatePct}%)
            </div>
            <div className="mt-1 text-2xl font-extrabold text-slate-900">
              {formatKRW(tax.totalTax)}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              취득세 {formatKRW(tax.acqTax)} + 교육세 {formatKRW(tax.eduTax)}
              {tax.ruralTax > 0 ? ` + 농특세 ${formatKRW(tax.ruralTax)}` : ""}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
