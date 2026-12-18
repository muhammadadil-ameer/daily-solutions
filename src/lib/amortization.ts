/** Standard fixed-rate loan amortization: fixed monthly payment covering principal + interest. */

export interface YearRow {
  year: number;
  principalPaid: number;
  interestPaid: number;
  endBalance: number;
}

export interface AmortizationResult {
  monthlyPayment: number;
  months: number;
  totalInterest: number;
  totalPaid: number;
  yearlyBreakdown: YearRow[];
}

const MAX_MONTHS = 600; // 50 years safety cap

/** The standard fixed monthly payment for a fully-amortizing loan (no extra payments). */
export function monthlyPayment(principal: number, annualRatePct: number, termMonths: number): number {
  const r = annualRatePct / 100 / 12;
  if (termMonths <= 0 || principal <= 0) return 0;
  if (r === 0) return principal / termMonths;
  const factor = Math.pow(1 + r, termMonths);
  return (principal * r * factor) / (factor - 1);
}

/**
 * Simulates the loan month by month so extra payments (which shorten the term and cut total
 * interest) are reflected accurately, rather than just using the closed-form formulas.
 */
export function amortize(
  principal: number,
  annualRatePct: number,
  termMonths: number,
  extraPerMonth = 0,
): AmortizationResult | null {
  if (principal <= 0 || termMonths <= 0 || annualRatePct < 0) return null;
  const r = annualRatePct / 100 / 12;
  const basePayment = monthlyPayment(principal, annualRatePct, termMonths);
  const payment = basePayment + Math.max(0, extraPerMonth);
  if (payment <= 0) return null;

  let balance = principal;
  let month = 0;
  let totalInterest = 0;
  const yearlyBreakdown: YearRow[] = [];
  let yearPrincipal = 0;
  let yearInterest = 0;

  while (balance > 0.005 && month < MAX_MONTHS) {
    month++;
    const interest = balance * r;
    const principalPortion = Math.min(payment - interest, balance);
    if (principalPortion <= 0) return null; // payment doesn't even cover interest
    balance -= principalPortion;
    totalInterest += interest;
    yearPrincipal += principalPortion;
    yearInterest += interest;

    if (month % 12 === 0 || balance <= 0.005) {
      yearlyBreakdown.push({
        year: Math.ceil(month / 12),
        principalPaid: Math.round(yearPrincipal),
        interestPaid: Math.round(yearInterest),
        endBalance: Math.max(0, Math.round(balance)),
      });
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  if (month >= MAX_MONTHS) return null;

  return {
    monthlyPayment: payment,
    months: month,
    totalInterest,
    totalPaid: principal + totalInterest,
    yearlyBreakdown,
  };
}
