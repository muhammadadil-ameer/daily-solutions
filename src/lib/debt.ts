/** Debt payoff calculator: avalanche (highest APR first) vs snowball (lowest balance first). */

export type PayoffStrategy = "avalanche" | "snowball";

export interface Debt {
  id: string;
  name: string;
  balance: number;
  /** Annual percentage rate, e.g. 19.99 for 19.99%. */
  apr: number;
  minPayment: number;
}

export interface PayoffResult {
  strategy: PayoffStrategy;
  months: number;
  totalInterest: number;
  totalPaid: number;
  /** Month index (1-based) each debt is fully paid off, in payoff order. */
  payoffOrder: { id: string; name: string; month: number }[];
  /** Year-mark snapshots of total remaining balance, for a simple progress chart. */
  balanceByYear: number[];
}

const MAX_MONTHS = 600; // 50 years safety cap

function order(debts: Debt[], strategy: PayoffStrategy): Debt[] {
  const copy = [...debts];
  if (strategy === "avalanche") return copy.sort((a, b) => b.apr - a.apr);
  return copy.sort((a, b) => a.balance - b.balance);
}

/**
 * Simulates month-by-month payoff. Minimum payments are always applied to every open debt;
 * the extra budget (monthly extra + minimums freed up from already-paid-off debts) is thrown
 * at the next debt in strategy order ("rolling the snowball").
 */
export function simulatePayoff(debts: Debt[], extraPerMonth: number, strategy: PayoffStrategy): PayoffResult | null {
  const open = order(debts, strategy).map((d) => ({ ...d, remaining: d.balance, paid: false }));
  if (open.length === 0 || extraPerMonth < 0) return null;

  let month = 0;
  let totalInterest = 0;
  const payoffOrder: PayoffResult["payoffOrder"] = [];
  const balanceByYear: number[] = [];

  while (open.some((d) => d.remaining > 0.005) && month < MAX_MONTHS) {
    month++;

    // 1. Interest accrues on every still-open debt.
    for (const d of open) {
      if (d.remaining <= 0) continue;
      const interest = (d.remaining * d.apr) / 100 / 12;
      d.remaining += interest;
      totalInterest += interest;
    }

    // 2. Minimum payment on every still-open debt.
    for (const d of open) {
      if (d.remaining <= 0) continue;
      d.remaining -= Math.min(d.minPayment, d.remaining);
    }

    // 3. Extra budget this month, plus the minimum payments of debts already paid off in an
    //    earlier month — this is the "snowball"/"avalanche" rolling forward.
    let pool = extraPerMonth;
    for (const d of open) {
      if (d.paid) pool += d.minPayment;
    }

    // 4. Throw the pool at debts in strategy order (highest APR, or lowest balance, first).
    for (const d of open) {
      if (pool <= 0) break;
      if (d.remaining <= 0) continue;
      const pay = Math.min(pool, d.remaining);
      d.remaining -= pay;
      pool -= pay;
    }

    // 5. Record anything that hit zero this month, once, in payoff order.
    for (const d of open) {
      if (!d.paid && d.remaining <= 0.005) {
        d.paid = true;
        d.remaining = 0;
        payoffOrder.push({ id: d.id, name: d.name, month });
      }
    }

    if (month % 12 === 0) {
      balanceByYear.push(Math.max(0, Math.round(open.reduce((s, d) => s + d.remaining, 0))));
    }
  }

  if (month >= MAX_MONTHS) return null; // payments too low relative to balance/interest

  const totalPaid = debts.reduce((s, d) => s + d.balance, 0) + totalInterest;
  return { strategy, months: month, totalInterest, totalPaid, payoffOrder, balanceByYear };
}

export function monthsToYearsLabel(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (y === 0) return `${m} month${m === 1 ? "" : "s"}`;
  if (m === 0) return `${y} year${y === 1 ? "" : "s"}`;
  return `${y} year${y === 1 ? "" : "s"} ${m} month${m === 1 ? "" : "s"}`;
}
