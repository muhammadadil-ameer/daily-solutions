"use client";

import { useEffect, useId, useState } from "react";
import { track } from "@/lib/analytics";
import { monthsToYearsLabel, simulatePayoff, type Debt, type PayoffStrategy } from "@/lib/debt";
import { PlusIcon, TrashIcon } from "@/components/Icons";
import { ErrorMessage, Segmented, Stat } from "./ui";

const fmtMoney = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

let nextId = 1;
function newDebt(name: string, balance: number, apr: number, minPayment: number): Debt {
  return { id: `d${nextId++}`, name, balance, apr, minPayment };
}

const starterDebts: Debt[] = [
  newDebt("Credit card", 4500, 24.99, 120),
  newDebt("Car loan", 9000, 7.5, 220),
  newDebt("Student loan", 15000, 5.5, 160),
];

export default function DebtPayoffCalculator() {
  const [debts, setDebts] = useState<Debt[]>(starterDebts);
  const [extra, setExtra] = useState("150");
  const [strategy, setStrategy] = useState<PayoffStrategy>("avalanche");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => track("tool_open", { tool: "debt-payoff-calculator" }), []);

  function updateDebt(id: string, patch: Partial<Debt>) {
    setDebts((ds) => ds.map((d) => (d.id === id ? { ...d, ...patch } : d)));
  }

  function addDebt() {
    if (debts.length >= 10) return;
    setDebts((ds) => [...ds, newDebt(`Debt ${ds.length + 1}`, 1000, 15, 50)]);
  }

  function removeDebt(id: string) {
    setDebts((ds) => ds.filter((d) => d.id !== id));
  }

  function calculate(e: { preventDefault(): void }) {
    e.preventDefault();
    setError("");
    setSubmitted(true);
    if (debts.length === 0) {
      setError("Add at least one debt to calculate a payoff plan.");
      return;
    }
    if (debts.some((d) => !(d.balance > 0) || !(d.apr >= 0) || !(d.minPayment > 0))) {
      setError("Please enter a positive balance and minimum payment, and an APR of 0 or more, for every debt.");
      return;
    }
    track("calculator_complete", { tool: "debt-payoff-calculator", strategy });
  }

  const extraNum = Number(extra) || 0;
  const valid =
    submitted &&
    debts.length > 0 &&
    debts.every((d) => d.balance > 0 && d.apr >= 0 && d.minPayment > 0) &&
    !error;

  const avalanche = valid ? simulatePayoff(debts, extraNum, "avalanche") : null;
  const snowball = valid ? simulatePayoff(debts, extraNum, "snowball") : null;
  const minOnly = valid ? simulatePayoff(debts, 0, "avalanche") : null;
  const chosen = strategy === "avalanche" ? avalanche : snowball;

  return (
    <form onSubmit={calculate} className="space-y-6" noValidate>
      <div className="space-y-3">
        <p className="field-label">Your debts</p>
        <div className="space-y-3">
          {debts.map((d, i) => (
            <DebtRow key={d.id} debt={d} index={i} onChange={(p) => updateDebt(d.id, p)} onRemove={() => removeDebt(d.id)} removable={debts.length > 1} />
          ))}
        </div>
        {debts.length < 10 && (
          <button type="button" onClick={addDebt} className="btn btn-secondary inline-flex items-center gap-1.5 text-sm">
            <PlusIcon width={16} height={16} /> Add another debt
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="extra" className="field-label">
            Extra payment per month
          </label>
          <input
            id="extra"
            type="number"
            inputMode="decimal"
            min={0}
            step="10"
            className="input"
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
          />
          <p className="mt-1 text-xs text-muted">On top of all your minimum payments, how much extra can you put toward debt each month?</p>
        </div>
        <div>
          <p className="field-label">Strategy</p>
          <Segmented
            label="Strategy"
            value={strategy}
            onChange={setStrategy}
            options={[
              { id: "avalanche", label: "Avalanche (highest APR first)" },
              { id: "snowball", label: "Snowball (smallest balance first)" },
            ]}
          />
        </div>
      </div>

      <ErrorMessage>{error}</ErrorMessage>
      <button type="button" onClick={calculate} className="btn btn-primary w-full sm:w-auto">
        Calculate payoff plan
      </button>

      {valid && chosen && minOnly && (
        <section aria-label="Results" aria-live="polite" className="space-y-5 rounded-2xl border border-line p-4 sm:p-5">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Debt-free in" value={monthsToYearsLabel(chosen.months)} tone="good" />
            <Stat label="Total interest paid" value={fmtMoney(chosen.totalInterest)} />
            <Stat label="Total paid" value={fmtMoney(chosen.totalPaid)} />
            <Stat
              label="Interest saved vs. minimums only"
              value={minOnly ? fmtMoney(Math.max(0, minOnly.totalInterest - chosen.totalInterest)) : "—"}
              tone="good"
            />
          </dl>

          {avalanche && snowball && avalanche.months !== snowball.months && (
            <p className="text-sm text-muted">
              With the same extra payment, avalanche finishes in {monthsToYearsLabel(avalanche.months)} and costs{" "}
              {fmtMoney(avalanche.totalInterest)} in interest; snowball finishes in {monthsToYearsLabel(snowball.months)} and costs{" "}
              {fmtMoney(snowball.totalInterest)}. Avalanche usually saves more interest; snowball usually feels more motivating because
              small debts disappear first.
            </p>
          )}

          <div>
            <p className="mb-2 text-sm font-semibold text-ink">Payoff order</p>
            <ol className="space-y-1.5">
              {chosen.payoffOrder.map((p, i) => (
                <li key={p.id} className="flex items-center justify-between rounded-xl bg-surface px-4 py-2.5 text-sm">
                  <span>
                    <span className="mr-2 font-semibold text-brand-700">{i + 1}.</span>
                    {p.name}
                  </span>
                  <span className="text-muted">paid off in month {p.month} ({monthsToYearsLabel(p.month)})</span>
                </li>
              ))}
            </ol>
          </div>

          <p className="text-xs text-muted">
            Estimate only, not financial advice. Assumes payments are made on time every month and APRs stay fixed.
          </p>
        </section>
      )}
      {submitted && valid && !chosen && (
        <ErrorMessage>
          With this extra payment, these balances won&apos;t pay off within 50 years — your minimum payments may not even cover the
          monthly interest. Try a higher extra payment.
        </ErrorMessage>
      )}
    </form>
  );
}

function DebtRow({
  debt,
  index,
  onChange,
  onRemove,
  removable,
}: {
  debt: Debt;
  index: number;
  onChange: (patch: Partial<Debt>) => void;
  onRemove: () => void;
  removable: boolean;
}) {
  const id = useId();
  return (
    <div className="grid grid-cols-2 gap-3 rounded-xl border border-line p-3 sm:grid-cols-[1.4fr_1fr_0.8fr_1fr_auto] sm:items-end">
      <div className="col-span-2 sm:col-span-1">
        <label htmlFor={`${id}-name`} className="field-label">
          Debt {index + 1} name
        </label>
        <input
          id={`${id}-name`}
          type="text"
          className="input"
          value={debt.name}
          onChange={(e) => onChange({ name: e.target.value })}
        />
      </div>
      <div>
        <label htmlFor={`${id}-balance`} className="field-label">
          Balance ($)
        </label>
        <input
          id={`${id}-balance`}
          type="number"
          inputMode="decimal"
          min={0}
          step="100"
          className="input"
          value={debt.balance}
          onChange={(e) => onChange({ balance: Number(e.target.value) })}
        />
      </div>
      <div>
        <label htmlFor={`${id}-apr`} className="field-label">
          APR (%)
        </label>
        <input
          id={`${id}-apr`}
          type="number"
          inputMode="decimal"
          min={0}
          step="0.1"
          className="input"
          value={debt.apr}
          onChange={(e) => onChange({ apr: Number(e.target.value) })}
        />
      </div>
      <div>
        <label htmlFor={`${id}-min`} className="field-label">
          Min payment ($)
        </label>
        <input
          id={`${id}-min`}
          type="number"
          inputMode="decimal"
          min={0}
          step="5"
          className="input"
          value={debt.minPayment}
          onChange={(e) => onChange({ minPayment: Number(e.target.value) })}
        />
      </div>
      <button
        type="button"
        onClick={onRemove}
        disabled={!removable}
        aria-label={`Remove ${debt.name || `debt ${index + 1}`}`}
        className="btn btn-secondary justify-self-start text-red-700 disabled:cursor-not-allowed disabled:opacity-40 sm:justify-self-center"
      >
        <TrashIcon width={16} height={16} />
      </button>
    </div>
  );
}
