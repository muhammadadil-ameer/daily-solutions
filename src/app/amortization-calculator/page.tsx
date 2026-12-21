import type { Metadata } from "next";
import Link from "next/link";
import { Ad } from "@/components/Ad";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer, RelatedCalculators } from "@/components/Blocks";
import { CheckIcon, HouseIcon } from "@/components/Icons";
import AmortizationCalculator from "@/components/tools/AmortizationCalculator";
import { absoluteUrl, author, seoPath, site } from "@/lib/site";
import { LAST_UPDATED } from "@/components/StaticPage";

const relatedCalcs = [
  {
    href: "/debt-payoff-calculator/",
    title: "Debt Payoff Calculator",
    text: "Juggling several debts at once? Compare avalanche and snowball across all of them.",
  },
  {
    href: "/credit-card-payoff-calculator/",
    title: "Credit Card Payoff Calculator",
    text: "Focused on just your credit cards, with the same payoff-strategy comparison.",
  },
];

const relatedGuides = [
  {
    href: "/how-amortization-works/",
    title: "How Loan Amortization Works",
    text: "Why your payment stays the same every month but the interest/principal split doesn't.",
    cta: "Read guide",
  },
];

const TITLE = "Amortization Calculator – Free Loan Payment Schedule";
const DESCRIPTION =
  "Free amortization calculator. Enter your loan amount, interest rate and term to see your monthly payment, total interest, and a full year-by-year payment schedule.";
const PATH = "/amortization-calculator/";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

const facts = [
  "Free, no signup, and runs entirely in your browser — your numbers are never sent to a server.",
  "Works for any fixed-rate installment loan: mortgage, auto loan, personal loan or student loan.",
  "Shows your exact monthly payment, total interest over the life of the loan, and a year-by-year schedule.",
  "Lets you add an extra monthly payment to see how much time and interest it saves.",
];

const faqs = [
  {
    q: "What is loan amortization?",
    a: "Amortization is the process of paying off a loan through regular fixed payments, where each payment covers that month's interest first and puts the rest toward the principal. Early in the loan, more of each payment goes to interest; later on, more goes to principal, even though the payment amount itself stays the same.",
  },
  {
    q: "How is the monthly payment calculated?",
    a: "The calculator uses the standard fixed-rate amortization formula, based on your loan amount, your monthly interest rate (your APR divided by 12), and the number of monthly payments in your term. It then simulates the loan month by month to produce the year-by-year schedule.",
  },
  {
    q: "Does adding an extra payment really help?",
    a: "Yes. Every extra dollar you pay goes straight to principal, which reduces the interest charged in every future month. Even a modest extra payment can shorten a 30-year loan by several years and save a meaningful amount of interest, as shown in the comparison above once you enter an extra payment.",
  },
  {
    q: "Does this calculator store my loan information?",
    a: "No. All calculations run locally in your browser using JavaScript. Nothing you type into this calculator is uploaded, saved or sent to any server.",
  },
];

export default function AmortizationCalculatorPage() {
  return (
    <>
      <div className="border-b border-line bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-page pt-6 pb-8">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Amortization Calculator", href: PATH }]} />
          <div className="mt-4 flex items-start gap-3">
            <span className="hidden size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white sm:grid">
              <HouseIcon width={22} height={22} />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Amortization Calculator</h1>
              <p className="mt-1 text-xs text-muted">
                By {author.name}, {author.jobTitle} · Last updated {LAST_UPDATED}
              </p>
            </div>
          </div>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            Enter your loan amount, interest rate and term to see your monthly payment, total interest, and a full
            year-by-year payment schedule — free and in your browser.
          </p>
          <div className="mt-4 max-w-3xl">
            <QuickAnswer>
              An amortization calculator shows the fixed monthly payment for a loan, and breaks down how much of each
              year&apos;s payments goes to interest versus principal, based on your loan amount, interest rate and
              term. It works for any fixed-rate installment loan — mortgage, auto, personal or student loan.
            </QuickAnswer>
          </div>
        </div>
      </div>

      <div className="container-page">
        <section aria-label="Amortization calculator" data-clarity-mask="True" className="card -mt-4 p-4 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)] sm:p-6">
          <AmortizationCalculator />
        </section>

        <div className="mt-6">
          <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
            <strong className="font-semibold">Financial disclaimer:</strong> This calculator gives estimates for general
            informational purposes only and is not financial advice. It assumes a fixed interest rate and on-time
            payments every month; your real lender&apos;s rate, fees or terms may change your actual results.{" "}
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

          <h2 id="how-to">How to use the amortization calculator</h2>
          <ol>
            <li>Enter your loan amount, interest rate (APR), and term in years.</li>
            <li>Optionally, enter an extra monthly payment to see how much time and interest it saves.</li>
            <li>Select &quot;Calculate amortization&quot; to see your monthly payment, total interest, and schedule.</li>
          </ol>

          <h2>Why your payment stays the same but the balance doesn&apos;t fall evenly</h2>
          <p>
            A fixed-rate loan charges interest on whatever balance is left. Early on, the balance is large, so a large
            share of each payment goes to interest; what&apos;s left pays down principal. As the balance shrinks, less
            of each payment is needed for interest, so more goes to principal — even though the payment amount never
            changes. That&apos;s why the year-by-year schedule above shows principal paid growing and interest paid
            shrinking every year, even on an otherwise identical monthly payment.
          </p>

          <h2>Paying off a loan faster: also try the Debt Payoff Calculator</h2>
          <p>
            This calculator is built for a single fixed-rate loan — a mortgage, auto loan or personal loan. If you
            are juggling several debts at once (credit cards and loans together) and want to compare payoff
            strategies across all of them, the{" "}
            <Link href="/debt-payoff-calculator/">Debt Payoff Calculator</Link> compares the avalanche and snowball
            methods for your full list of debts.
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
          name: "How to use the amortization calculator",
          description: DESCRIPTION,
          totalTime: "PT2M",
          supply: [],
          tool: [{ "@type": "HowToTool", name: "Amortization Calculator" }],
          step: [
            "Enter your loan amount, interest rate (APR), and term in years.",
            "Optionally, enter an extra monthly payment to see how much time and interest it saves.",
            "Select \"Calculate amortization\" to see your monthly payment, total interest, and schedule.",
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
          name: "Amortization Calculator",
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
