import type { Metadata } from "next";
import Link from "next/link";
import { Ad } from "@/components/Ad";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer, RelatedCalculators } from "@/components/Blocks";
import { CardIcon, CheckIcon } from "@/components/Icons";
import CreditCardPayoffCalculator from "@/components/tools/CreditCardPayoffCalculator";
import { absoluteUrl, author, seoPath, site } from "@/lib/site";
import { LAST_UPDATED } from "@/components/StaticPage";

const relatedCalcs = [
  {
    href: "/debt-payoff-calculator/",
    title: "Debt Payoff Calculator",
    text: "Plan a payoff across credit cards and other loans together, not just one card.",
  },
  {
    href: "/amortization-calculator/",
    title: "Amortization Calculator",
    text: "For a single fixed-rate loan — mortgage, auto or personal — get the full payment schedule.",
  },
];

const relatedGuides = [
  {
    href: "/how-credit-card-interest-works/",
    title: "How Credit Card Interest Works",
    text: "Why minimum payments barely move your balance, explained with a worked example.",
    cta: "Read guide",
  },
  {
    href: "/debt-avalanche-vs-snowball/",
    title: "Debt Avalanche vs. Snowball",
    text: "Have more than one card? Here's how to decide which to pay off first.",
    cta: "Read guide",
  },
];

const TITLE = "Credit Card Payoff Calculator – Free, See Your Debt-Free Date";
const DESCRIPTION =
  "Free credit card payoff calculator. Enter your balance, APR and minimum payment to see exactly how many months until it's paid off and how much interest you'll pay.";
const PATH = "/credit-card-payoff-calculator/";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

const facts = [
  "Free, no signup, and runs entirely in your browser — your numbers are never sent to a server.",
  "Shows your payoff date, total interest paid, and how much an extra monthly payment saves you.",
  "Handles multiple cards at once and compares the avalanche and snowball payoff methods.",
  "Supports up to 10 cards, so you can plan a full payoff across every card you carry.",
];

const faqs = [
  {
    q: "How long will it take to pay off my credit card?",
    a: "It depends on your balance, your APR, and how much you pay each month beyond the minimum. A card with a high interest rate can take years to clear with only minimum payments, since most of each minimum payment goes to interest rather than principal. Enter your own numbers above to see your exact payoff date.",
  },
  {
    q: "Why does my balance barely go down even though I'm paying every month?",
    a: "Credit card minimum payments are often calculated as a small percentage of your balance, and a large share of that payment covers interest, especially at a high APR. The remainder — often a small amount — is what actually reduces your balance, which is why minimum-only payments can take a very long time to clear a card.",
  },
  {
    q: "What's the fastest way to pay off multiple credit cards?",
    a: "Pay the minimum on every card, then put every extra dollar toward one card at a time: either the one with the highest interest rate (avalanche, which minimizes total interest) or the one with the smallest balance (snowball, which closes out cards faster and can be more motivating). Once a card is paid off, roll its payment into the next one.",
  },
  {
    q: "Does this calculator store my card information?",
    a: "No. All calculations run locally in your browser using JavaScript. Nothing you type into this calculator — balances, interest rates or payment amounts — is uploaded, saved or sent to any server.",
  },
];

export default function CreditCardPayoffCalculatorPage() {
  return (
    <>
      <div className="border-b border-line bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-page pt-6 pb-8">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Credit Card Payoff Calculator", href: PATH }]} />
          <div className="mt-4 flex items-start gap-3">
            <span className="hidden size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white sm:grid">
              <CardIcon width={22} height={22} />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Credit Card Payoff Calculator</h1>
              <p className="mt-1 text-xs text-muted">
                By {author.name}, {author.jobTitle} · Last updated {LAST_UPDATED}
              </p>
            </div>
          </div>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            Enter your card balance, APR and minimum payment to see exactly when you&apos;ll be debt-free and how much
            interest you&apos;ll pay — free, no signup, calculated right in your browser.
          </p>
          <div className="mt-4 max-w-3xl">
            <QuickAnswer>
              A credit card payoff calculator shows how many months it will take to clear a card&apos;s balance and
              how much interest you&apos;ll pay, based on your balance, APR and monthly payment. Pay more than the
              minimum each month and the payoff time and total interest both drop — the calculator below shows you
              exactly how much, for your own numbers.
            </QuickAnswer>
          </div>
        </div>
      </div>

      <div className="container-page">
        <section aria-label="Credit card payoff calculator" data-clarity-mask="True" className="card -mt-4 p-4 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)] sm:p-6">
          <CreditCardPayoffCalculator />
        </section>

        <div className="mt-6">
          <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
            <strong className="font-semibold">Financial disclaimer:</strong> This calculator gives estimates for general
            informational purposes only and is not financial advice. It assumes fixed APRs and on-time payments every
            month; your real card issuer&apos;s rates, fees or minimum-payment formula may change your actual results.{" "}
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

          <h2 id="how-to">How to use the credit card payoff calculator</h2>
          <ol>
            <li>Enter your card&apos;s balance, interest rate (APR), and minimum payment.</li>
            <li>Add more cards if you&apos;re paying off several at once.</li>
            <li>Enter any extra amount you can pay each month beyond the minimums.</li>
            <li>Select &quot;Calculate payoff plan&quot; to see your debt-free date and total interest.</li>
          </ol>

          <h2>Why credit card debt is so expensive</h2>
          <p>
            Credit cards typically carry much higher interest rates than other loans, often 20% or more. At that rate,
            interest compounds on your remaining balance every month, so paying only the minimum can take years and
            cost far more in interest than the original purchases. Even a modest extra payment each month goes straight
            to principal and can cut that time and cost dramatically, as the calculator above shows for your own
            numbers.
          </p>

          <h2>Juggling cards and other loans together?</h2>
          <p>
            This calculator is built around credit cards specifically. If you want to plan a payoff across credit
            cards and other loans together — car loans, student loans or personal loans — the{" "}
            <Link href="/debt-payoff-calculator/">Debt Payoff Calculator</Link> handles any mix of debts in one plan.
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
          name: "How to use the credit card payoff calculator",
          description: DESCRIPTION,
          totalTime: "PT2M",
          supply: [],
          tool: [{ "@type": "HowToTool", name: "Credit Card Payoff Calculator" }],
          step: [
            "Enter your card's balance, interest rate (APR), and minimum payment.",
            "Add more cards if you're paying off several at once.",
            "Enter any extra amount you can pay each month beyond the minimums.",
            "Select \"Calculate payoff plan\" to see your debt-free date and total interest.",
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
          name: "Credit Card Payoff Calculator",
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
