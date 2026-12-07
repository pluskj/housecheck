export const CURRENT_YEAR = new Date(
  Date.now() + 9 * 60 * 60 * 1000
).getUTCFullYear();

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://house.mpluskj.com"
).replace(/\/$/, "");

export const BUY_PRICES = [
  { slug: "20000", label: "2억 원", won: 200_000_000 },
  { slug: "30000", label: "3억 원", won: 300_000_000 },
  { slug: "40000", label: "4억 원", won: 400_000_000 },
  { slug: "50000", label: "5억 원", won: 500_000_000 },
  { slug: "60000", label: "6억 원", won: 600_000_000 },
  { slug: "70000", label: "7억 원", won: 700_000_000 },
  { slug: "80000", label: "8억 원", won: 800_000_000 },
  { slug: "90000", label: "9억 원", won: 900_000_000 },
  { slug: "100000", label: "10억 원", won: 1_000_000_000 },
  { slug: "120000", label: "12억 원", won: 1_200_000_000 },
  { slug: "150000", label: "15억 원", won: 1_500_000_000 },
  { slug: "200000", label: "20억 원", won: 2_000_000_000 },
] as const;

export const JEONSE_PRICES = [
  { slug: "10000", label: "1억 원", won: 100_000_000 },
  { slug: "20000", label: "2억 원", won: 200_000_000 },
  { slug: "30000", label: "3억 원", won: 300_000_000 },
  { slug: "40000", label: "4억 원", won: 400_000_000 },
  { slug: "50000", label: "5억 원", won: 500_000_000 },
  { slug: "60000", label: "6억 원", won: 600_000_000 },
  { slug: "80000", label: "8억 원", won: 800_000_000 },
] as const;

/**
 * 2026 주택 매매 취득세 계산 (1주택 기본, 조정/다주택 옵션)
 */
export function calcAcquisitionTax(
  priceWon: number,
  isOver85m2: boolean,
  housingCount: 1 | 2 | 3 = 1
) {
  let baseRatePct = 1.0;
  if (housingCount === 1) {
    if (priceWon <= 600_000_000) baseRatePct = 1.0;
    else if (priceWon <= 900_000_000) {
      baseRatePct = Number((((priceWon / 100_000_000) * 2) / 3 - 3).toFixed(2));
    } else {
      baseRatePct = 3.0;
    }
  } else if (housingCount === 2) {
    baseRatePct = 8.0; // 조정대상지역 기준 (비조정은 1~3%)
  } else {
    baseRatePct = 12.0;
  }

  const acqTax = Math.round(priceWon * (baseRatePct / 100));
  const eduRatePct = housingCount === 1 ? baseRatePct * 0.1 : 0.4;
  const eduTax = Math.round(priceWon * (eduRatePct / 100));
  const ruralRatePct = isOver85m2 ? (housingCount >= 2 ? 0.6 : 0.2) : 0;
  const ruralTax = Math.round(priceWon * (ruralRatePct / 100));

  return {
    baseRatePct,
    acqTax,
    eduTax,
    ruralTax,
    totalTax: acqTax + eduTax + ruralTax,
  };
}

/**
 * 주택 매매 중개보수(복비) 법정 상한 계산
 */
export function calcBuyBrokerage(priceWon: number) {
  let ratePct = 0.4;
  let cap: number | null = null;
  if (priceWon < 50_000_000) {
    ratePct = 0.6;
    cap = 250_000;
  } else if (priceWon < 200_000_000) {
    ratePct = 0.5;
    cap = 800_000;
  } else if (priceWon < 900_000_000) {
    ratePct = 0.4;
  } else if (priceWon < 1_200_000_000) {
    ratePct = 0.5;
  } else if (priceWon < 1_500_000_000) {
    ratePct = 0.6;
  } else {
    ratePct = 0.7;
  }
  const raw = Math.round(priceWon * (ratePct / 100));
  const fee = cap !== null ? Math.min(raw, cap) : raw;
  return { ratePct, fee, vat: Math.round(fee * 0.1), totalWithVat: Math.round(fee * 1.1) };
}

/**
 * 주택 전세/임대차 중개보수(복비) 법정 상한 계산
 */
export function calcJeonseBrokerage(depositWon: number) {
  let ratePct = 0.3;
  let cap: number | null = null;
  if (depositWon < 50_000_000) {
    ratePct = 0.5;
    cap = 200_000;
  } else if (depositWon < 100_000_000) {
    ratePct = 0.4;
    cap = 300_000;
  } else if (depositWon < 600_000_000) {
    ratePct = 0.3;
  } else if (depositWon < 1_200_000_000) {
    ratePct = 0.4;
  } else if (depositWon < 1_500_000_000) {
    ratePct = 0.5;
  } else {
    ratePct = 0.6;
  }
  const raw = Math.round(depositWon * (ratePct / 100));
  const fee = cap !== null ? Math.min(raw, cap) : raw;
  return { ratePct, fee, vat: Math.round(fee * 0.1), totalWithVat: Math.round(fee * 1.1) };
}

export function formatKRW(amount: number): string {
  return `${Math.round(amount).toLocaleString("ko-KR")}원`;
}
