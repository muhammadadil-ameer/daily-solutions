import type { Metadata } from "next";
import Link from "next/link";
import { Ad } from "@/components/Ad";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer, RelatedCalculators } from "@/components/Blocks";
import { CardIcon, CheckIcon } from "@/components/Icons";
import { absoluteUrl, author, seoPath, site } from "@/lib/site";
import { LAST_UPDATED } from "@/components/StaticPage";

const relatedCalcs = [
  {
    href: "/credit-card-payoff-calculator/",
    title: "Credit Card Payoff Calculator",
    text: "See exactly how many months it'll take to clear your cards and how much interest you'll pay.",
  },
  {
    href: "/debt-avalanche-vs-snowball/",
    title: "Debt Avalanche vs. Snowball",
    text: "If you have more than one card or loan, here's how to decide which to pay off first.",
  },
];

const TITLE = "How Credit Card Interest Actually Works";
const DESCRIPTION =
  "Why minimum payments barely move your balance, how daily interest compounding works, and what the grace period really covers — explained in plain English with a worked example.";
const PATH = "/how-credit-card-interest-works/";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

const facts = [
  "Credit card interest usually compounds daily, not monthly — your balance accrues interest every single day.",
  "The APR on your statement is divided by about 365 to get your daily periodic rate.",
  "Paying only the minimum on a high-APR card can take years and double your original balance in interest.",
  "The grace period only protects you from interest if you pay your full statement balance, every month, with no carried balance.",
];

const faqs = [
  {
    q: "Why does my balance barely go down even though I pay every month?",
    a: "On a card with a 24% APR and a balance of a few thousand dollars, a large share of your minimum payment is consumed by the interest that accrued since your last payment — what's left over to actually reduce principal can be small. Our credit card payoff calculator shows this split for your own numbers: minimum-only payments on a high-rate balance can take a very long time to clear.",
  },
  {
    q: "What's the difference between APR and the interest I actually pay?",
    a: "APR (annual percentage rate) is the yearly rate quoted on your statement, but because interest compounds daily, the effective amount you pay over a year is slightly higher than the APR number alone suggests. For everyday comparison purposes, APR is still the right number to use — just know it understates the true cost a little.",
  },
  {
    q: "Does carrying a small balance build my credit score?",
    a: "No — this is one of the most common myths about credit cards. Paying your statement in full every month, by the due date, builds credit history just as well as carrying a balance, without costing you any interest. Your credit utilization (balance relative to your limit) matters for your score, not whether you carry interest-bearing debt month to month.",
  },
  {
    q: "What exactly is the grace period, and when do I lose it?",
    a: "The grace period is the window between your statement date and your payment due date during which new purchases don't accrue interest — but only if you paid your previous statement balance in full. The moment you carry any balance past a due date, most cards start charging interest on new purchases immediately, with no grace period, until you pay the full balance again.",
  },
  {
    q: "Is it better to pay before or after my statement closes?",
    a: "Paying before your statement closing date can lower the balance that gets reported to credit bureaus (which can help your credit utilization ratio), but it doesn't change how much interest you owe if you're carrying a balance — interest accrues daily on whatever balance exists each day, regardless of when your statement cuts.",
  },
];

export default function HowCreditCardInterestWorksPage() {
  return (
    <>
      <div className="border-b border-line bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-page pt-6 pb-8">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "How Credit Card Interest Works", href: PATH }]} />
          <div className="mt-4 flex items-start gap-3">
            <span className="hidden size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white sm:grid">
              <CardIcon width={22} height={22} />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                How Credit Card Interest Actually Works
              </h1>
              <p className="mt-1 text-xs text-muted">
                By {author.name}, {author.jobTitle} · Last updated {LAST_UPDATED}
              </p>
            </div>
          </div>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            Credit card interest is simple in theory and easy to underestimate in practice. Here&apos;s exactly how it&apos;s
            calculated, why minimum payments move balances so slowly, and what actually protects you from paying it.
          </p>
          <div className="mt-4 max-w-3xl">
            <QuickAnswer>
              Credit card interest is calculated daily: your issuer divides your APR by roughly 365 to get a daily
              rate, then applies that rate to your balance every single day and adds it to what you owe. This is why
              carrying a balance compounds quickly and why paying only the minimum on a high-rate card can take years
              to clear. Paying your statement in full every month avoids interest entirely during the grace period.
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

          <h2 id="how-its-calculated">How daily compounding actually works</h2>
          <p>
            Most credit cards quote an APR, but calculate interest using a <strong>daily periodic rate</strong> — your
            APR divided by about 365. At the end of each day, the issuer multiplies your current balance by that daily
            rate and adds the result to what you owe. Tomorrow&apos;s interest is then calculated on that slightly larger
            balance. Over a full statement cycle, these small daily additions compound into the finance charge that
            shows up on your bill.
          </p>
          <p>
            This is different from interest that compounds monthly or annually, and it&apos;s why a balance that sits
            untouched for even a few extra days keeps growing, not staying flat, and why paying earlier in your
            statement cycle (not just by the due date) can shave a small amount off what you owe.
          </p>

          <h2>A worked example</h2>
          <p>
            Say you carry a $3,000 balance at 24% APR. Your daily rate is roughly 24% ÷ 365 ≈ 0.066%. On day one, that
            adds about $1.97 in interest. If you made no payment and no new charges, by day two interest is calculated
            on $3,001.97, not $3,000 — a tiny difference on a single day, but across a 30-day statement cycle with no
            payment, that compounding adds up to roughly $60–$61 in interest on this example alone, and it keeps
            repeating every cycle a balance remains. This is also exactly why a minimum payment that&apos;s only slightly
            above the monthly interest charge reduces your principal only slightly — most of the payment is simply
            covering last month&apos;s interest.
          </p>

          <h2>What the grace period actually protects you from</h2>
          <p>
            Nearly every credit card advertises a grace period — typically 21 to 25 days between your statement
            closing date and your payment due date. During that window, new purchases don&apos;t accrue interest at
            all, <em>provided</em> you paid your previous statement&apos;s full balance by its due date. The instant you
            carry any balance past a due date, most issuers start charging interest on new purchases from the day
            they post, with no grace period, until you bring the account back to a zero carried balance. In other
            words: the grace period is a feature of paying in full, not a feature of the card itself.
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
            See it with your own numbers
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
