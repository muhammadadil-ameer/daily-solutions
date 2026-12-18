"use client";

import { useEffect, useId, useState } from "react";
import { track } from "@/lib/analytics";
import { monthsToYearsLabel, simulatePayoff, type Debt, type PayoffStrategy } from "@/lib/debt";
import { PlusIcon, TrashIcon } from "@/components/Icons";
import { ErrorMessage, Segmented, Stat } from "./ui";

const fmtMoney = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

let nextId = 1;
function newCard(name: string, balance: number, apr: number, minPayment: number): Debt {
  return { id: `c${nextId++}`, name, balance, apr, minPayment };
}

const starterCards: Debt[] = [newCard("Credit card", 6500, 23.99, 160)];

export default function CreditCardPayoffCalculator() {
  const [cards, setCards] = useState<Debt[]>(starterCards);
  const [extra, setExtra] = useState("100");
  const [strategy, setStrategy] = useState<PayoffStrategy>("avalanche");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => track("tool_open", { tool: "credit-card-payoff-calculator" }), []);

  function updateCard(id: string, patch: Partial<Debt>) {
    setCards((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }

  function addCard() {
    if (cards.length >= 10) return;
    setCards((cs) => [...cs, newCard(`Card ${cs.length + 1}`, 2000, 22, 60)]);
  }

  function removeCard(id: string) {
    setCards((cs) => cs.filter((c) => c.id !== id));
  }

  function calculate(e: { preventDefault(): void }) {
    e.preventDefault();
    setError("");
    setSubmitted(true);
    if (cards.length === 0) {
      setError("Add at least one credit card to calculate a payoff plan.");
      return;
    }
    if (cards.some((c) => !(c.balance > 0) || !(c.apr >= 0) || !(c.minPayment > 0))) {
      setError("Please enter a positive balance and minimum payment, and an APR of 0 or more, for every card.");
      return;
    }
    track("calculator_complete", { tool: "credit-card-payoff-calculator", strategy });
  }

  const extraNum = Number(extra) || 0;
  const valid = submitted && cards.length > 0 && cards.every((c) => c.balance > 0 && c.apr >= 0 && c.minPayment > 0) && !error;

  const result = valid ? simulatePayoff(cards, extraNum, strategy) : null;
  const minOnly = valid ? simulatePayoff(cards, 0, "avalanche") : null;
  const altStrategy = strategy === "avalanche" ? "snowball" : "avalanche";
  const altResult = valid && cards.length > 1 ? simulatePayoff(cards, extraNum, altStrategy) : null;

  return (
    <form onSubmit={calculate} className="space-y-6" noValidate>
      <div className="space-y-3">
        <p className="field-label">Your credit cards</p>
        <div className="space-y-3">
          {cards.map((c, i) => (
            <CardRow key={c.id} card={c} index={i} onChange={(p) => updateCard(c.id, p)} onRemove={() => removeCard(c.id)} removable={cards.length > 1} />
          ))}
        </div>
        {cards.length < 10 && (
          <button type="button" onClick={addCard} className="btn btn-secondary inline-flex items-center gap-1.5 text-sm">
            <PlusIcon width={16} height={16} /> Add another card
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="extra" className="field-label">
            Extra payment per month
          </label>
          <input id="extra" type="number" inputMode="decimal" min={0} step="10" className="input" value={extra} onChange={(e) => setExtra(e.target.value)} />
          <p className="mt-1 text-xs text-muted">On top of your minimum payments, how much extra can you put toward your cards each month?</p>
        </div>
        {cards.length > 1 && (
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
        )}
      </div>

      <ErrorMessage>{error}</ErrorMessage>
      <button type="button" onClick={calculate} className="btn btn-primary w-full sm:w-auto">
        Calculate payoff plan
      </button>

      {valid && result && minOnly && (
        <section aria-label="Results" aria-live="polite" className="space-y-5 rounded-2xl border border-line p-4 sm:p-5">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Debt-free in" value={monthsToYearsLabel(result.months)} tone="good" />
            <Stat label="Total interest paid" value={fmtMoney(result.totalInterest)} />
            <Stat label="Total paid" value={fmtMoney(result.totalPaid)} />
            <Stat
              label="Interest saved vs. minimums only"
              value={fmtMoney(Math.max(0, minOnly.totalInterest - result.totalInterest))}
              tone="good"
            />
          </dl>

          {altResult && altResult.months !== result.months && (
            <p className="text-sm text-muted">
              With the same extra payment, {strategy} finishes in {monthsToYearsLabel(result.months)} and costs{" "}
              {fmtMoney(result.totalInterest)} in interest; {altStrategy} finishes in {monthsToYearsLabel(altResult.months)} and
              costs {fmtMoney(altResult.totalInterest)}.
            </p>
          )}

          {cards.length > 1 && (
            <div>
              <p className="mb-2 text-sm font-semibold text-ink">Payoff order</p>
              <ol className="space-y-1.5">
                {result.payoffOrder.map((p, i) => (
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
          )}

          <p className="text-xs text-muted">
            Estimate only, not financial advice. Assumes payments are made on time every month and APRs stay fixed.
          </p>
        </section>
      )}
      {submitted && valid && !result && (
        <ErrorMessage>
          With this extra payment, this balance won&apos;t pay off within 50 years — your minimum payment may not even cover the
          monthly interest. Try a higher extra payment.
        </ErrorMessage>
      )}
    </form>
  );
}

function CardRow({
  card,
  index,
  onChange,
  onRemove,
  removable,
}: {
  card: Debt;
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
          Card {index + 1} name
        </label>
        <input id={`${id}-name`} type="text" className="input" value={card.name} onChange={(e) => onChange({ name: e.target.value })} />
      </div>
      <div>
        <label htmlFor={`${id}-balance`} className="field-label">
          Balance ($)
        </label>
        <input id={`${id}-balance`} type="number" inputMode="decimal" min={0} step="100" className="input" value={card.balance} onChange={(e) => onChange({ balance: Number(e.target.value) })} />
      </div>
      <div>
        <label htmlFor={`${id}-apr`} className="field-label">
          APR (%)
        </label>
        <input id={`${id}-apr`} type="number" inputMode="decimal" min={0} step="0.1" className="input" value={card.apr} onChange={(e) => onChange({ apr: Number(e.target.value) })} />
      </div>
      <div>
        <label htmlFor={`${id}-min`} className="field-label">
          Min payment ($)
        </label>
        <input id={`${id}-min`} type="number" inputMode="decimal" min={0} step="5" className="input" value={card.minPayment} onChange={(e) => onChange({ minPayment: Number(e.target.value) })} />
      </div>
      <button
        type="button"
        onClick={onRemove}
        disabled={!removable}
        aria-label={`Remove ${card.name || `card ${index + 1}`}`}
        className="btn btn-secondary justify-self-start text-red-700 disabled:cursor-not-allowed disabled:opacity-40 sm:justify-self-center"
      >
        <TrashIcon width={16} height={16} />
      </button>
    </div>
  );
}
