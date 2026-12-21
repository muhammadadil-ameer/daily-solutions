import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./Header";

const calculators = [
  { href: "/debt-payoff-calculator/", label: "Debt Payoff Calculator" },
  { href: "/credit-card-payoff-calculator/", label: "Credit Card Payoff Calculator" },
  { href: "/amortization-calculator/", label: "Amortization Calculator" },
];

const guides = [
  { href: "/debt-avalanche-vs-snowball/", label: "Avalanche vs. Snowball" },
  { href: "/how-credit-card-interest-works/", label: "How Credit Card Interest Works" },
  { href: "/how-amortization-works/", label: "How Amortization Works" },
];

const company = [
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
  { href: "/seo-services/", label: "Hire an SEO Expert" },
];

const legal = [
  { href: "/privacy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms of Service" },
  { href: "/cookie-policy/", label: "Cookie Policy" },
  { href: "/disclaimer/", label: "Disclaimer" },
];

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold text-ink">{title}</h2>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-muted hover:text-brand-700">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Logo />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{site.tagline}</p>
        </div>
        <Column title="Calculators" links={calculators} />
        <Column title="Guides" links={guides} />
        <Column title="Company" links={company} />
        <Column title="Legal" links={legal} />
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-5">
          <p className="text-xs text-muted">
            © {site.name}. Free debt and loan calculators.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="https://goodaitools.com/ai/daily-solutions">
              <img
                src="https://goodaitools.com/assets/images/badge.png"
                alt="Listed on Good AI Tools"
                height="54"
                width="auto"
              />
            </a>
            <a href="https://twelve.tools" className="text-xs text-muted hover:text-brand-700">
              Featured on Twelve Tools
            </a>
            <a
              href="https://findly.tools/daily-solutions?utm_source=daily-solutions&utm_medium=badge"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://findly.tools/badges/findly-tools-badge-light.svg"
                alt="Featured on Findly.tools"
                width="175"
                height="55"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
