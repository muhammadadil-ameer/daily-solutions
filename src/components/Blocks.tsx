import Link from "next/link";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/lib/site";
import type { Faq } from "@/lib/types";
import { ArrowRight, ChevronDown } from "./Icons";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped is safe to inline.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export interface Crumb {
  name: string;
  href: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === items.length - 1 ? (
                <span aria-current="page" className="text-ink">
                  {c.name}
                </span>
              ) : (
                <Link href={c.href} className="hover:text-brand-700">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: absoluteUrl(c.href),
          })),
        }}
      />
    </>
  );
}

export function FaqList({ faqs, withSchema = true }: { faqs: Faq[]; withSchema?: boolean }) {
  return (
    <>
      <div className="divide-y divide-line rounded-2xl border border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group px-5 py-1 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium text-ink">
              {f.q}
              <ChevronDown width={18} height={18} className="shrink-0 text-muted transition group-open:rotate-180" />
            </summary>
            <p className="pb-4 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
      {withSchema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
    </>
  );
}

/**
 * A short, standalone, quotable answer placed right under the H1. This is the single highest-
 * leverage thing a page can do for AI Overviews / ChatGPT / Perplexity-style answer engines,
 * which tend to lift a clear, self-contained paragraph like this almost verbatim.
 */
export function QuickAnswer({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-brand-100 bg-brand-50/70 px-5 py-4 text-sm leading-relaxed text-ink sm:text-base">
      <span className="mr-1.5 font-semibold text-brand-700">Quick answer:</span>
      {children}
    </div>
  );
}

export interface RelatedCalc {
  href: string;
  title: string;
  text: string;
  /** Call-to-action label on the card; defaults to "Open calculator" for tool links. */
  cta?: string;
}

/** Cross-links between the three calculators (or between calculators and guide articles), so link equity and users flow between all of them. */
export function RelatedCalculators({ items }: { items: RelatedCalc[] }) {
  return (
    <ul className="not-prose grid gap-4 sm:grid-cols-2">
      {items.map((c) => (
        <li key={c.href}>
          <Link
            href={c.href}
            className="card group flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[0_8px_24px_-12px_rgba(37,99,235,0.25)]"
          >
            <span className="font-semibold text-ink">{c.title}</span>
            <span className="mt-1 flex-1 text-sm leading-relaxed text-muted">{c.text}</span>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
              {c.cta ?? "Open calculator"}{" "}
              <ArrowRight width={16} height={16} className="transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SectionHeading({ title, sub, id }: { title: string; sub?: string; id?: string }) {
  return (
    <div className="mb-6">
      <h2 id={id} className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        {title}
      </h2>
      {sub && <p className="mt-2 max-w-2xl text-muted">{sub}</p>}
    </div>
  );
}

