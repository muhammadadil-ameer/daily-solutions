"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { amortize } from "@/lib/amortization";
import { monthsToYearsLabel } from "@/lib/debt";
import { ErrorMessage, Stat } from "./ui";

const fmtMoney = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const fmtMoney2 = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

export default function AmortizationCalculator() {
  const [principal, setPrincipal] = useState("300000");
  const [rate, setRate] = useState("6.5");
  const [years, setYears] = useState("30");
  const [extra, setExtra] = useState("0");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => track("tool_open", { tool: "amortization-calculator" }), []);

  function calculate(e: { preventDefault(): void }) {
    e.preventDefault();
    setSubmitted(true);
    const p = Number(principal);
    const rt = Number(rate);
    const y = Number(years);
    if (!(p > 0) || !(rt >= 0) || !(y > 0)) {
      setError("Please enter a positive loan amount and term, and an interest rate of 0 or more.");
      return;
    }
    setError("");
    track("calculator_complete", { tool: "amortization-calculator" });
  }

  const p = Number(principal) || 0;
  const rt = Number(rate) || 0;
  const y = Number(years) || 0;
  const extraNum = Number(extra) || 0;
  const valid = submitted && p > 0 && rt >= 0 && y > 0 && !error;
  const result = valid ? amortize(p, rt, Math.round(y * 12), extraNum) : null;
  const baseline = valid ? amortize(p, rt, Math.round(y * 12), 0) : null;

  return (
    <form onSubmit={calculate} className="space-y-6" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="principal" className="field-label">
            Loan amount ($)
          </label>
          <input id="principal" type="number" inputMode="decimal" min={0} step="1000" className="input" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
        </div>
        <div>
          <label htmlFor="rate" className="field-label">
            Interest rate (APR %)
          </label>
          <input id="rate" type="number" inputMode="decimal" min={0} step="0.01" className="input" value={rate} onChange={(e) => setRate(e.target.value)} />
        </div>
        <div>
          <label htmlFor="years" className="field-label">
            Loan term (years)
          </label>
          <input id="years" type="number" inputMode="decimal" min={0} step="1" className="input" value={years} onChange={(e) => setYears(e.target.value)} />
        </div>
        <div>
          <label htmlFor="extra" className="field-label">
            Extra monthly payment ($, optional)
          </label>
          <input id="extra" type="number" inputMode="decimal" min={0} step="10" className="input" value={extra} onChange={(e) => setExtra(e.target.value)} />
        </div>
      </div>

      <ErrorMessage>{error}</ErrorMessage>
      <button type="button" onClick={calculate} className="btn btn-primary w-full sm:w-auto">
        Calculate amortization
      </button>

      {valid && result && (
        <section aria-label="Results" aria-live="polite" className="space-y-5 rounded-2xl border border-line p-4 sm:p-5">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Monthly payment" value={fmtMoney2(result.monthlyPayment)} />
            <Stat label="Payoff time" value={monthsToYearsLabel(result.months)} tone="good" />
            <Stat label="Total interest" value={fmtMoney(result.totalInterest)} />
            <Stat label="Total paid" value={fmtMoney(result.totalPaid)} />
          </dl>

          {extraNum > 0 && baseline && baseline.months !== result.months && (
            <p className="text-sm text-muted">
              Without the extra payment, this loan would take {monthsToYearsLabel(baseline.months)} and cost{" "}
              {fmtMoney(baseline.totalInterest)} in interest. The extra {fmtMoney(extraNum)}/month cuts it to{" "}
              {monthsToYearsLabel(result.months)} and saves {fmtMoney(Math.max(0, baseline.totalInterest - result.totalInterest))} in
              interest.
            </p>
          )}

          <div>
            <p className="mb-2 text-sm font-semibold text-ink">Year-by-year schedule</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead>
                  <tr className="text-muted">
                    <th className="py-1.5 pr-3 font-medium">Year</th>
                    <th className="py-1.5 pr-3 font-medium">Principal paid</th>
                    <th className="py-1.5 pr-3 font-medium">Interest paid</th>
                    <th className="py-1.5 font-medium">Remaining balance</th>
                  </tr>
                </thead>
                <tbody>
                  {result.yearlyBreakdown.map((row) => (
                    <tr key={row.year} className="border-t border-line">
                      <td className="py-1.5 pr-3">{row.year}</td>
                      <td className="py-1.5 pr-3">{fmtMoney(row.principalPaid)}</td>
                      <td className="py-1.5 pr-3">{fmtMoney(row.interestPaid)}</td>
                      <td className="py-1.5">{fmtMoney(row.endBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs text-muted">Estimate only, not financial advice. Assumes a fixed rate and on-time payments every month.</p>
        </section>
      )}
      {submitted && valid && !result && (
        <ErrorMessage>
          This payment amount doesn&apos;t cover the monthly interest, so the loan would never pay off. Try a lower rate, a
          longer term, or add an extra payment.
        </ErrorMessage>
      )}
    </form>
  );
}
