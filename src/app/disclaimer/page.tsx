import type { Metadata } from "next";
import Link from "next/link";
import { LAST_UPDATED, StaticPage } from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer & Calculator Limitations",
  description: `Disclaimer for ${site.name}: our calculators give estimates for general information only and are not financial advice. Read the limits of the calculators.`,
  alternates: { canonical: "/disclaimer/" },
};

export default function Disclaimer() {
  return (
    <StaticPage title="Disclaimer" path="/disclaimer/" intro={`Last updated: ${LAST_UPDATED}`}>
      <h2>Our calculators</h2>
      <p>
        The <Link href="/debt-payoff-calculator/">Debt Payoff Calculator</Link>,{" "}
        <Link href="/credit-card-payoff-calculator/">Credit Card Payoff Calculator</Link> and{" "}
        <Link href="/amortization-calculator/">Amortization Calculator</Link> on {site.name} provide estimates for
        general informational purposes only. They are not financial advice and are not a substitute for advice from a
        licensed financial advisor or credit counselor.
      </p>
      <ul>
        <li>Results assume fixed interest rates (APRs) and on-time payments every month, for the extra payment amount you enter.</li>
        <li>Your actual lender&apos;s rates, fees, promotional terms or minimum payment rules may differ from what you enter, which changes your real results.</li>
        <li>The calculators do not account for new debt added after you start a plan, variable or promotional interest rates, or fees such as late payments or balance transfers.</li>
        <li>Always consult a licensed financial advisor or a nonprofit credit-counseling service before making major financial decisions.</li>
      </ul>

      <h2>External links</h2>
      <p>We are not responsible for the content of external websites linked from this site.</p>
    </StaticPage>
  );
}
