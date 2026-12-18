import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage } from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story & Why These Calculators Are Free",
  description: `Why ${site.name} exists: free, no-signup debt and loan calculators that help you compare payoff strategies and see your debt-free date.`,
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <StaticPage title={`About ${site.name}`} path="/about/" intro={site.tagline}>
      <h2>Why this website exists</h2>
      <p>
        Short answer: {site.name} is a set of free, no-signup calculators built because figuring out the fastest,
        cheapest way out of credit card and loan debt usually means either a confusing spreadsheet or a tool that
        wants your email address and a signup before it shows you a single number. These don&apos;t.
      </p>
      <p>
        You add your debts or loan details, and get a clear answer: how many months until you&apos;re debt-free, how
        much interest you&apos;ll pay, and how much you&apos;d save by paying a bit extra each month. That&apos;s it.
      </p>

      <h2>What you can do here</h2>
      <p>
        The <Link href="/debt-payoff-calculator/">Debt Payoff Calculator</Link> compares the two most common payoff
        strategies side by side across any mix of debts: avalanche (extra payments go to your highest-interest debt
        first, which usually saves the most money) and snowball (extra payments go to your smallest balance first,
        which closes out individual debts faster and keeps many people motivated). The{" "}
        <Link href="/credit-card-payoff-calculator/">Credit Card Payoff Calculator</Link> does the same math with
        credit-card-specific framing, for anyone focused on just their cards. And the{" "}
        <Link href="/amortization-calculator/">Amortization Calculator</Link> handles a single fixed-rate loan —
        mortgage, auto, personal or student — giving you the monthly payment, total interest, and a full year-by-year
        schedule.
      </p>

      <h2>Why the calculators are kept simple</h2>
      <p>
        Most people want an answer in under a minute, often on a phone. So each calculator puts the main inputs at
        the top, uses plain language instead of financial jargon, and shows the result immediately. A fuller
        explanation and FAQ sit further down each page for anyone who wants the detail.
      </p>

      <h2>Our commitment to privacy</h2>
      <p>
        Every calculator runs entirely inside your web browser. Your balances, interest rates and payment amounts are
        processed on your own device and are never uploaded to our server or stored anywhere. You can read the
        details in our <Link href="/privacy/">Privacy Policy</Link>.
      </p>

      <h2>Feedback</h2>
      <p>
        Found a bug, or want another calculator added? <Link href="/contact/">Contact us</Link>. Suggestions directly
        shape what gets built next.
      </p>
    </StaticPage>
  );
}
