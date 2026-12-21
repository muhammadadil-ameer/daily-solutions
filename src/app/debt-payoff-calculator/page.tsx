import type { Metadata } from "next";
import Link from "next/link";
import { Ad } from "@/components/Ad";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer, RelatedCalculators } from "@/components/Blocks";
import { AvalancheIcon, CheckIcon } from "@/components/Icons";
import DebtPayoffCalculator from "@/components/tools/DebtPayoffCalculator";
import { absoluteUrl, author, seoPath, site } from "@/lib/site";
import { LAST_UPDATED } from "@/components/StaticPage";

const relatedCalcs = [
  {
    href: "/credit-card-payoff-calculator/",
    title: "Credit Card Payoff Calculator",
    text: "Focused on just your credit cards, with the same avalanche vs. snowball comparison.",
  },
  {
    href: "/amortization-calculator/",
    title: "Amortization Calculator",
    text: "For a single fixed-rate loan — mortgage, auto or personal — get the full payment schedule.",
  },
];

const relatedGuides = [
  {
    href: "/debt-avalanche-vs-snowball/",
    title: "Debt Avalanche vs. Snowball",
    text: "A plain-English comparison of both methods, with a worked example, to help you choose.",
    cta: "Read guide",
  },
];

const TITLE = "Debt Payoff Calculator – Avalanche vs. Snowball, Free";
const DESCRIPTION =
  "Free debt payoff calculator. Enter your credit cards and loans, compare the avalanche and snowball methods, and see exactly how many months until you're debt-free and how much interest you'll save.";
const PATH = "/debt-payoff-calculator/";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

const facts = [
  "Free, no signup, and runs entirely in your browser — your numbers are never sent to a server.",
  "Compares the debt avalanche (highest interest rate first) and debt snowball (smallest balance first) methods side by side.",
  "Shows your payoff date, total interest paid, and how much interest you save versus paying only the minimums.",
  "Supports up to 10 debts at once: credit cards, car loans, student loans or personal loans.",
];

const faqs = [
  {
    q: "What's the difference between the debt avalanche and debt snowball methods?",
    a: "Avalanche puts every extra dollar toward the debt with the highest interest rate first, which mathematically minimizes total interest paid. Snowball puts extra money toward the smallest balance first, which pays off individual debts faster and can be more motivating, even though it usually costs a bit more in interest overall.",
  },
  {
    q: "Which method should I use?",
    a: "If saving the most money matters most to you, avalanche is almost always cheaper. If staying motivated by closing out accounts quickly matters more, snowball often works better in practice, since many people quit a debt-payoff plan before it finishes. This calculator shows both so you can compare the real numbers for your own debts.",
  },
  {
    q: "How is 'months to debt-free' calculated?",
    a: "The calculator simulates your debts month by month: interest accrues on each balance, minimum payments are applied to every debt, and your extra monthly payment (plus the minimum payments freed up from any debt you've already paid off) is applied to the next debt in your chosen strategy's order, until every balance reaches zero.",
  },
  {
    q: "Does this calculator store my financial information?",
    a: "No. All calculations run locally in your browser using JavaScript. Nothing you type into this calculator — balances, interest rates or payment amounts — is uploaded, saved or sent to any server.",
  },
  {
    q: "What if I can't pay enough to make progress?",
    a: "If your extra payment is too small relative to your interest rates, the calculator will tell you the plan won't pay off the debt within 50 years. Try increasing the extra monthly payment, or consider contacting your lenders about a lower rate, a balance transfer, or a nonprofit credit-counseling service.",
  },
];

export default function DebtPayoffCalculatorPage() {
  return (
    <>
      <div className="border-b border-line bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-page pt-6 pb-8">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Debt Payoff Calculator", href: PATH }]} />
          <div className="mt-4 flex items-start gap-3">
            <span className="hidden size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white sm:grid">
              <AvalancheIcon width={22} height={22} />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Debt Payoff Calculator</h1>
              <p className="mt-1 text-xs text-muted">
                By {author.name}, {author.jobTitle} · Last updated {LAST_UPDATED}
              </p>
            </div>
          </div>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            Add your credit cards and loans, pick avalanche or snowball, and see exactly when you&apos;ll be debt-free and
            how much interest you&apos;ll pay — compared side by side, free and in your browser.
          </p>
          <div className="mt-4 max-w-3xl">
            <QuickAnswer>
              A debt payoff calculator shows exactly how many months it will take to clear a group of debts, and how
              much interest you&apos;ll pay, under two common strategies: debt avalanche (paying the highest-interest
              debt first, to minimize total interest) and debt snowball (paying the smallest balance first, to clear
              individual debts faster). Enter your debts below to see both for your own numbers.
            </QuickAnswer>
          </div>
        </div>
      </div>

      <div className="container-page">
        <section aria-label="Debt payoff calculator" data-clarity-mask="True" className="card -mt-4 p-4 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)] sm:p-6">
          <DebtPayoffCalculator />
        </section>

        <div className="mt-6">
          <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
            <strong className="font-semibold">Financial disclaimer:</strong> This calculator gives estimates for general
            informational purposes only and is not financial advice. It assumes fixed APRs and on-time payments every
            month; your real lenders, rates, fees or promotional terms may change your actual results.{" "}
            <Link href="/disclaimer/" className="font-medium underline">
              Read the full disclaimer
            </Link>
            .
          </aside>
        </div>

        <Ad placement="tool-top" className="mt-6" />

        <article className="prose-tool mx-auto mt-6 max-w-3xl">
          <ul className="not-prose mb-8 grid gap-2 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-2">
            {facts.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-muted">
                <CheckIcon width={16} height={16} className="mt-0.5 shrink-0 text-brand-600" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <h2 id="how-to">How to use the debt payoff calculator</h2>
          <ol>
            <li>Enter each debt&apos;s name, current balance, interest rate (APR), and minimum monthly payment.</li>
            <li>Enter how much extra, beyond your minimum payments, you can put toward debt each month.</li>
            <li>Choose avalanche (highest APR first) or snowball (smallest balance first).</li>
            <li>Select &quot;Calculate payoff plan&quot; to see your debt-free date, total interest, and payoff order.</li>
          </ol>

          <h2>Avalanche vs. snowball, in plain numbers</h2>
          <p>
            Both methods pay the minimum on every debt every month, then throw all your extra money at one debt at a
            time. The avalanche method targets the highest interest rate first, which is mathematically the cheapest way
            to become debt-free. The snowball method targets the smallest balance first; you eliminate individual debts
            faster, which keeps many people motivated, even though the total interest paid is usually a little higher
            than avalanche. This calculator runs both for your exact numbers so you can see the real difference in
            months and dollars, not just in theory.
          </p>

          <h2>Why extra payments matter so much</h2>
          <p>
            On a high-interest debt like a credit card, a large share of your minimum payment goes toward interest, not
            principal. Every extra dollar you add goes straight to the balance, which is why even a modest extra
            payment — $100 or $150 a month — can cut years off a payoff plan and save a meaningful amount of interest,
            as the calculator above shows for your own numbers.
          </p>

          <Ad placement="article-middle" className="my-10" />

          <section>
            <h2>Frequently asked questions</h2>
            <FaqList faqs={faqs} />
          </section>

          <Ad placement="tool-bottom" className="mt-10" />
        </article>

        <section aria-labelledby="related" className="mx-auto mt-10 max-w-3xl">
          <h2 id="related" className="mb-4 text-xl font-bold tracking-tight text-ink">
            More calculators
          </h2>
          <RelatedCalculators items={relatedCalcs} />
        </section>

        <section aria-labelledby="related-guides" className="mx-auto mt-10 max-w-3xl">
          <h2 id="related-guides" className="mb-4 text-xl font-bold tracking-tight text-ink">
            Learn more
          </h2>
          <RelatedCalculators items={relatedGuides} />
        </section>

        <p className="mt-10 rounded-2xl border border-line bg-surface px-5 py-4 text-center text-sm text-muted">
          Need an SEO specialist or SEO expert for your website?{" "}
          <Link href={seoPath} className="font-semibold text-brand-700 hover:underline">
            Get help from Muhammad Adil
          </Link>
        </p>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to use the debt payoff calculator",
          description: DESCRIPTION,
          totalTime: "PT2M",
          supply: [],
          tool: [{ "@type": "HowToTool", name: "Debt Payoff Calculator" }],
          step: [
            "Enter each debt's name, current balance, interest rate (APR), and minimum monthly payment.",
            "Enter how much extra, beyond your minimum payments, you can put toward debt each month.",
            "Choose avalanche (highest APR first) or snowball (smallest balance first).",
            "Select \"Calculate payoff plan\" to see your debt-free date, total interest, and payoff order.",
          ].map((text, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: text.replace(/[.:][\s\S]*$/, "").slice(0, 70),
            text,
            url: `${absoluteUrl(PATH)}#how-to`,
          })),
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Debt Payoff Calculator",
          url: absoluteUrl(PATH),
          description: DESCRIPTION,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any (web browser)",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          featureList: facts,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@id": `${site.url}/#organization` },
          author: { "@type": "Person", name: author.name, jobTitle: author.jobTitle, sameAs: author.sameAs },
          dateModified: "2026-12-18",
        }}
      />
    </>
  );
}
