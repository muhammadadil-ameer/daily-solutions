import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage } from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story & Why This Calculator Is Free",
  description: `Why ${site.name} exists: a free, no-signup debt payoff calculator that helps you compare payoff strategies and see your debt-free date.`,
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <StaticPage title={`About ${site.name}`} path="/about/" intro={site.tagline}>
      <h2>Why this website exists</h2>
      <p>
        Short answer: {site.name} is a free, no-signup <Link href="/debt-payoff-calculator/">debt payoff calculator</Link> built
        because figuring out the fastest, cheapest way out of credit card and loan debt usually means either a
        confusing spreadsheet or a tool that wants your email address and a signup before it shows you a single
        number. This one doesn&apos;t.
      </p>
      <p>
        You add your debts, pick a strategy, and get a clear answer: how many months until you&apos;re debt-free, how
        much interest you&apos;ll pay, and how much you&apos;d save by paying a bit extra each month. That&apos;s it.
      </p>

      <h2>What you can do here</h2>
      <p>
        The <Link href="/debt-payoff-calculator/">Debt Payoff Calculator</Link> compares the two most common payoff
        strategies side by side: avalanche (extra payments go to your highest-interest debt first, which usually saves
        the most money) and snowball (extra payments go to your smallest balance first, which closes out individual
        debts faster and keeps many people motivated). You see both results for your own numbers, not just the theory.
      </p>

      <h2>Why the calculator is kept simple</h2>
      <p>
        Most people want an answer in under a minute, often on a phone. So the calculator puts the main inputs at the
        top, uses plain language instead of financial jargon, and shows the result immediately. A fuller explanation
        and FAQ sit further down the page for anyone who wants the detail.
      </p>

      <h2>Our commitment to privacy</h2>
      <p>
        The calculator runs entirely inside your web browser. Your balances, interest rates and payment amounts are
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
