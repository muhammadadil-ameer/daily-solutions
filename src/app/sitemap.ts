import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/lib/site";

/** Last content change of each page. Update when editing one of them. */
const staticUpdated: Record<string, string> = {
  "/": "2026-12-18",
  "/debt-payoff-calculator/": "2026-12-18",
  "/credit-card-payoff-calculator/": "2026-12-18",
  "/amortization-calculator/": "2026-12-18",
  "/debt-avalanche-vs-snowball/": "2026-12-21",
  "/how-credit-card-interest-works/": "2026-12-21",
  "/how-amortization-works/": "2026-12-21",
  "/seo-services/": "2026-11-26",
  "/cookie-policy/": "2026-10-25",
  "/terms/": "2026-10-25",
  "/contact/": "2026-11-26",
  "/privacy/": "2026-11-26",
  "/about/": "2026-12-09",
  "/disclaimer/": "2026-10-25",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/debt-payoff-calculator/", priority: 0.9 },
    { path: "/credit-card-payoff-calculator/", priority: 0.9 },
    { path: "/amortization-calculator/", priority: 0.9 },
    { path: "/debt-avalanche-vs-snowball/", priority: 0.7 },
    { path: "/how-credit-card-interest-works/", priority: 0.7 },
    { path: "/how-amortization-works/", priority: 0.7 },
    { path: "/seo-services/", priority: 0.6 },
    { path: "/about/", priority: 0.3 },
    { path: "/contact/", priority: 0.3 },
    { path: "/privacy/", priority: 0.3 },
    { path: "/terms/", priority: 0.3 },
    { path: "/cookie-policy/", priority: 0.3 },
    { path: "/disclaimer/", priority: 0.3 },
  ];
  return pages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: staticUpdated[p.path] ?? site.launchDate,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
