import type { Metadata } from "next";
import Link from "next/link";
import { LAST_UPDATED, StaticPage } from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms for using the free debt payoff calculator on ${site.name}: acceptable use, no warranty and limits of liability.`,
  alternates: { canonical: "/terms/" },
};

export default function Terms() {
  return (
    <StaticPage title="Terms of Service" path="/terms/" intro={`Last updated: ${LAST_UPDATED}`}>
      <p>By using {site.name}, you agree to these terms. If you do not agree, please do not use the website.</p>

      <h2>Use of the calculator</h2>
      <ul>
        <li>The calculator is provided free of charge for personal and commercial use.</li>
        <li>You are responsible for decisions you make based on its results.</li>
        <li>You must not use the website for any unlawful purpose, or attempt to disrupt, overload or reverse-engineer the service.</li>
      </ul>

      <h2>No warranty</h2>
      <p>
        The calculator is provided “as is” and “as available”, without warranties of any kind. We work to make results
        accurate and reliable, but results are estimates only and are not guaranteed to be error-free or to match your
        actual lenders&apos; terms.
      </p>

      <h2>Not financial advice</h2>
      <p>
        The debt payoff calculator provides estimates for general information only and is not financial advice. See the{" "}
        <Link href="/disclaimer/">Disclaimer</Link>.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, {site.name} is not liable for any loss of data, loss of profit, or indirect or
        consequential damages arising from use of the website or its calculator.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms. The date at the top shows when they last changed. Continued use means you accept the updated terms.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </StaticPage>
  );
}
