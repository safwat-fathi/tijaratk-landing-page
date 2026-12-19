import { addMonths } from "./dates";

export type Frequency = "monthly" | "quarterly" | "semiannual" | "annual";
export const STEP_MONTHS: Record<Frequency, number> = {
  monthly: 1,
  quarterly: 3,
  semiannual: 6,
  annual: 12,
};

export type PlanInput = {
  price: number;
  /** Amounts, not percentages. Whole currency units. */
  downPayment: number;
  handover: number;
  handoverDate?: string;
  years: number;
  frequency: Frequency;
  /** Contract date: the down payment is due here, installments start one period later. */
  startDate: string;
};

export type PlanRow = {
  kind: "down" | "handover" | "installment";
  /** 1-based, installments only */
  n?: number;
  date: string;
  amount: number;
};

export type Plan = {
  rows: PlanRow[];
  installment: number;
  count: number;
  total: number;
};

export const pctOf = (price: number, pct: number) =>
  Math.round((price * pct) / 100);

/** Returns null when the inputs can't form a plan (so the UI shows nothing instead of garbage). */
export function buildPlan(i: PlanInput): Plan | null {
  const price = Math.round(i.price);
  const down = Math.round(i.downPayment);
  const handover = Math.round(i.handover);
  const remaining = price - down - handover;
  const step = STEP_MONTHS[i.frequency];
  const count = Math.round((i.years * 12) / step);

  if (
    !Number.isFinite(price) ||
    price <= 0 ||
    down < 0 ||
    handover < 0 ||
    remaining < 0 ||
    !i.startDate
  )
    return null;
  if (handover > 0 && !i.handoverDate) return null;
  if (remaining > 0 && count < 1) return null;

  const rows: PlanRow[] = [{ kind: "down", date: i.startDate, amount: down }];
  if (handover > 0)
    rows.push({ kind: "handover", date: i.handoverDate!, amount: handover });

  // Equal installments; the rounding remainder goes into the last one.
  const base = count > 0 ? Math.floor(remaining / count) : 0;
  for (let n = 1; n <= count; n++) {
    rows.push({
      kind: "installment",
      n,
      // Always from the start date, never chained, so month-end clamping can't drift.
      date: addMonths(i.startDate, n * step),
      amount: n === count ? remaining - base * (count - 1) : base,
    });
  }
  rows.sort((a, b) => a.date.localeCompare(b.date));

  return { rows, installment: base, count, total: price };
}
