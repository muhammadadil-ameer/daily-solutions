import type { Metadata } from "next";
import Link from "next/link";
import { FaqList, RelatedCalculators, SectionHeading } from "@/components/Blocks";
import { ArrowRight, BoltIcon, CheckIcon, GiftIcon, ShieldIcon, SparkIcon, UserOffIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `Free Debt & Loan Calculators – Payoff Plans and Amortization | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: `Free Debt & Loan Calculators | ${site.name}`, description: site.description, url: "/" },
};

const calculators = [
  {
    href: "/debt-payoff-calculator/",
    title: "Debt Payoff Calculator",
    text: "Compare the avalanche and snowball methods across all your debts and see your exact debt-free date.",
  },
  {
    href: "/credit-card-payoff-calculator/",
    title: "Credit Card Payoff Calculator",
    text: "See exactly how many months until your card is paid off, and how much interest you'll pay.",
  },
  {
    href: "/amortization-calculator/",
    title: "Amortization Calculator",
    text: "Get your monthly payment, total interest, and a full year-by-year schedule for any fixed-rate loan.",
  },
];

const guides = [
  {
    href: "/debt-avalanche-vs-snowball/",
    title: "Debt Avalanche vs. Snowball",
    text: "A plain-English comparison of both payoff methods, with a worked example.",
    cta: "Read guide",
  },
  {
    href: "/how-credit-card-interest-works/",
    title: "How Credit Card Interest Works",
    text: "Why minimum payments barely move your balance, explained step by step.",
    cta: "Read guide",
  },
  {
    href: "/how-amortization-works/",
    title: "How Loan Amortization Works",
    text: "Why your payment stays the same every month but the interest/principal split doesn't.",
    cta: "Read guide",
  },
];

const steps = [
  { icon: CheckIcon, title: "Add your debts", text: "Enter each credit card or loan's balance, interest rate and minimum payment." },
  { icon: BoltIcon, title: "Pick a strategy", text: "Choose avalanche (highest interest first) or snowball (smallest balance first)." },
  { icon: SparkIcon, title: "See your plan", text: "Get your debt-free date, total interest, and the exact order to pay things off." },
];

const benefits = [
  { icon: GiftIcon, title: "Free to use", text: "No trial, no paywall, no premium tier." },
  { icon: UserOffIcon, title: "No account required", text: "Open the calculator and use it right away. No signup, no email." },
  { icon: ShieldIcon, title: "Nothing leaves your browser", text: "Your balances and rates are calculated locally and are never uploaded to a server." },
  { icon: BoltIcon, title: "Instant results", text: "See your payoff date and total interest the moment you hit calculate." },
];

const homeFaqs = [
  { q: "Are these calculators free?", a: "Yes. All three calculators — Debt Payoff, Credit Card Payoff and Amortization — are completely free to use, with no signup and no limit on how many times you run them." },
  { q: "Which calculator should I use?", a: "Use the Debt Payoff Calculator if you're juggling several debts (cards and loans together) and want to compare payoff strategies. Use the Credit Card Payoff Calculator if you're focused on just your cards. Use the Amortization Calculator for a single fixed-rate loan, like a mortgage or auto loan, when you want the full payment schedule." },
  { q: "Is my financial information stored anywhere?", a: "No. All calculations run in your browser using JavaScript. Nothing you enter into any of the calculators is uploaded, saved or sent to any server." },
  { q: "Avalanche or snowball — which is better?", a: "Avalanche (highest interest rate first) usually saves the most money in total interest. Snowball (smallest balance first) pays off individual debts sooner, which keeps many people more motivated. The Debt Payoff and Credit Card Payoff calculators show both so you can compare the real numbers for your own debts." },
];

export default function Home() {
  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-brand-50 to-white">
        <div className="container-page pt-12 pb-14 text-center sm:pt-16">
          <p className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-medium text-brand-700">
            Free · No signup · Works in your browser
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Pay Off Your Debt Faster
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Three free calculators for credit cards and loans: compare payoff strategies, plan a single card, or get a
            full loan amortization schedule — free, no signup, calculated right in your browser.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/debt-payoff-calculator/" className="btn btn-primary inline-flex items-center gap-2 px-6 py-3 text-base">
              Open the Debt Payoff Calculator <ArrowRight width={18} height={18} />
            </Link>
          </div>
        </div>
      </section>

      <div className="container-page space-y-20 pt-16">
        <section aria-labelledby="calculators">
          <SectionHeading id="calculators" title="Our Calculators" />
          <RelatedCalculators items={calculators} />
        </section>

        <section aria-labelledby="guides">
          <SectionHeading
            id="guides"
            title="Guides"
            sub="Plain-English explainers behind the math, if you want to understand the why, not just the numbers."
          />
          <RelatedCalculators items={guides} />
        </section>

        <section aria-labelledby="how">
          <SectionHeading id="how" title="How It Works" />
          <ol className="grid gap-4 sm:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="card p-6">
                <span className="mb-4 grid size-11 place-items-center rounded-xl bg-brand-600 text-white">
                  <s.icon width={22} height={22} />
                </span>
                <p className="text-sm font-semibold text-brand-700">Step {i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="why">
          <SectionHeading id="why" title="Why Use These Calculators?" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <li key={b.title} className="flex gap-4 rounded-2xl bg-surface p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-brand-700 shadow-sm">
                  <b.icon width={20} height={20} />
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{b.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="faq" className="mx-auto max-w-3xl">
          <SectionHeading id="faq" title="Frequently Asked Questions" />
          <FaqList faqs={homeFaqs} />
        </section>

        <div className="mt-2 flex flex-col items-start justify-between gap-4 rounded-2xl bg-brand-600 p-6 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-white">Ready to see your numbers?</p>
            <p className="text-lg font-semibold">Run your own debt payoff plan in under a minute.</p>
          </div>
          <Link href="/debt-payoff-calculator/" className="btn bg-white text-brand-700 hover:bg-brand-50">
            Open the Calculator <ArrowRight width={16} height={16} />
          </Link>
        </div>
      </div>
    </>
  );
}
