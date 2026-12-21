import type { Metadata } from "next";
import Link from "next/link";
import { Ad } from "@/components/Ad";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer, RelatedCalculators } from "@/components/Blocks";
import { HouseIcon, CheckIcon } from "@/components/Icons";
import { absoluteUrl, author, seoPath, site } from "@/lib/site";
import { LAST_UPDATED } from "@/components/StaticPage";

const relatedCalcs = [
  {
    href: "/amortization-calculator/",
    title: "Amortization Calculator",
    text: "Get the full year-by-year payment schedule for your own loan amount, rate and term.",
  },
  {
    href: "/debt-payoff-calculator/",
    title: "Debt Payoff Calculator",
    text: "Juggling a mortgage or auto loan alongside other debts? Compare payoff strategies across all of them.",
  },
];

const TITLE = "How Loan Amortization Works";
const DESCRIPTION =
  "Why your mortgage or auto loan payment stays identical every month while your balance doesn't fall evenly — explained with a worked example of how principal and interest shift over time.";
const PATH = "/how-amortization-works/";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

const facts = [
  "An amortized loan has a fixed total payment every month, calculated once at the start from the rate, term and amount.",
  "Early payments are mostly interest; later payments are mostly principal, even though the payment amount never changes.",
  "This happens because interest is charged only on the remaining balance, which shrinks a little more each month.",
  "Extra payments toward principal shorten the loan and reduce total interest, since they skip ahead in the schedule.",
];

const faqs = [
  {
    q: "Why does so little of my early payments go toward the balance?",
    a: "Interest is calculated on your current outstanding balance, which is largest at the very start of the loan. On a 30-year mortgage, that means a big share of your first several years of payments covers interest, not principal — our amortization calculator shows this split for every year of your own loan.",
  },
  {
    q: "If the payment never changes, why does the principal/interest split change?",
    a: "Each month's interest charge is the remaining balance multiplied by the monthly rate. As the balance slowly shrinks, that month's interest charge shrinks too, which means a slightly larger share of the fixed payment is left over to reduce principal. This effect compounds over the life of the loan, which is why the split moves dramatically between year 1 and year 30, even though every single payment is the same dollar amount.",
  },
  {
    q: "Does making one extra payment a year actually make a difference?",
    a: "Yes, often a significant one. An extra payment applied directly to principal skips ahead in the amortization schedule — it reduces the balance that all future interest is calculated on, for every remaining month of the loan. Because early-loan payments are interest-heavy, extra principal paid early has an outsized effect on total interest paid and can shorten a 30-year loan by several years.",
  },
  {
    q: "Is a shorter loan term always better?",
    a: "A shorter term (15 years instead of 30, for example) usually comes with a lower rate and dramatically less total interest, but a meaningfully higher required monthly payment, since the same balance is paid off faster. Whether that trade-off is worth it depends on your monthly budget, not just the total interest figure — use the calculator to compare specific terms side by side.",
  },
  {
    q: "What's the difference between amortization and just dividing the loan by the number of months?",
    a: "Dividing principal evenly across months would make for a simple schedule, but it's not how amortized loans work, and the monthly payment wouldn't be constant — early payments would be much larger (balance plus full interest) and later ones much smaller. True amortization keeps the total payment fixed by letting the interest/principal split shift instead, which is what the formula in our calculator replicates.",
  },
];

export default function HowAmortizationWorksPage() {
  return (
    <>
      <div className="border-b border-line bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-page pt-6 pb-8">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "How Amortization Works", href: PATH }]} />
          <div className="mt-4 flex items-start gap-3">
            <span className="hidden size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white sm:grid">
              <HouseIcon width={22} height={22} />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">How Loan Amortization Works</h1>
              <p className="mt-1 text-xs text-muted">
                By {author.name}, {author.jobTitle} · Last updated {LAST_UPDATED}
              </p>
            </div>
          </div>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            Your mortgage or auto loan payment is the same dollar amount every single month, yet your balance doesn&apos;t
            fall by equal chunks. Here&apos;s the mechanics behind that, with a worked example.
          </p>
          <div className="mt-4 max-w-3xl">
            <QuickAnswer>
              Amortization is the process of paying off a loan with a fixed payment where the split between interest
              and principal shifts every month. Early payments are mostly interest because the balance (and therefore
              the interest charged on it) is largest at the start; as the balance shrinks, more of each identical
              payment goes toward principal instead. Use our{" "}
              <Link href="/amortization-calculator/" className="font-semibold underline">
                amortization calculator
              </Link>{" "}
              to see the exact year-by-year split for your own loan.
            </QuickAnswer>
          </div>
        </div>
      </div>

      <div className="container-page">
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

          <h2 id="the-mechanics">The mechanics: why the split shifts over time</h2>
          <p>
            An amortized loan — the kind almost every mortgage and auto loan uses — is built around one fixed number:
            the monthly payment, calculated once at the start from the loan amount, interest rate, and term, so that
            the balance reaches exactly zero on the final payment.
          </p>
          <p>
            Each month, the lender first calculates interest owed on your <em>current</em> balance, then applies the
            rest of your fixed payment to principal. Early in the loan, the balance is large, so the interest portion
            is large, leaving only a small amount for principal. As principal slowly goes down month after month, the
            interest charge shrinks too — which frees up a larger share of that same fixed payment for principal next
            month. The payment amount never changes, but the ratio inside it keeps moving in your favor the longer the
            loan runs.
          </p>

          <h2>A worked example</h2>
          <p>
            Take a $300,000 mortgage at 6% over 30 years. The fixed monthly payment comes out to roughly $1,798.65. In
            month one, interest alone on the full $300,000 balance is $1,500 — meaning only about $298.65 of that first
            payment reduces principal. Fast-forward to year 25: the remaining balance is much smaller, so the interest
            portion of that same $1,798.65 payment might be under $400, leaving well over $1,400 to go toward
            principal. The payment never moved; the composition inside it moved dramatically.
          </p>

          <h2>Why extra payments have an outsized effect early on</h2>
          <p>
            Because early payments carry so much interest, an extra principal payment made in year one or two does
            more than an identical extra payment made in year twenty. Paying down principal early means every future
            month&apos;s interest is calculated on a smaller balance — the saving compounds for every remaining month of
            the loan. On the $300,000 example above, an extra $300 a month from the start can shorten a 30-year loan
            to around 21 years and cut total interest by roughly a third — try your own numbers in the calculator to
            see the exact effect on a specific loan.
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
            Run the numbers on your own loan
          </h2>
          <RelatedCalculators items={relatedCalcs} />
        </section>

        <p className="mt-10 rounded-2xl border border-line bg-surface px-5 py-4 text-center text-sm text-muted">
          Need an SEO specialist or SEO expert for your website?{" "}
          <Link href={seoPath} className="font-semibold text-brand-700 hover:underline">
            Get help from Muhammad Adil
          </Link>
          .
        </p>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESCRIPTION,
          url: absoluteUrl(PATH),
          mainEntityOfPage: absoluteUrl(PATH),
          author: { "@type": "Person", name: author.name, jobTitle: author.jobTitle, sameAs: author.sameAs },
          publisher: { "@id": `${site.url}/#organization` },
          datePublished: "2026-12-21",
          dateModified: "2026-12-21",
        }}
      />
    </>
  );
}
