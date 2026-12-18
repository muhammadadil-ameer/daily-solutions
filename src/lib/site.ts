export const site = {
  name: "Daily Solutions",
  tagline: "Free debt and loan calculators that show exactly when you'll be debt-free.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://dailysolution.org").replace(/\/$/, ""),
  email: "muhammadadilameer5@gmail.com",
  // Public identifiers (they appear in page HTML anyway); env vars override them per environment.
  gaId: process.env.NEXT_PUBLIC_GA_ID || "G-Y04G5F4VT0",
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || "z2num1ivdh",
  // Verification for the second Google account's GSC property (owner's auto-reverify test
  // on the first account showed Google retains ownership memory at the account level).
  googleVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "AZD2jyRI7fMgXFxojVgdsWsUUipO0sWdW8r-1-0voJU",
  /** IndexNow key; the matching file is public/<key>.txt. */
  indexNowKey: "96e96a9bc1eb96ef8b02f8d4392b2f71",
  /** Default sitemap lastmod for pages without their own `updated` date (YYYY-MM-DD). */
  launchDate: "2026-10-24",
  description:
    "Free debt payoff, credit card payoff and amortization calculators. See your debt-free date, total interest, and a full payment schedule. No signup, runs in your browser.",
};

/** "Hire an SEO expert" page, linked from every tool page and the footer. */
export const seoPath = "/seo-services/";

/** E-E-A-T byline/schema author for the calculators: same person as /seo-services/. */
export const author = {
  name: "Muhammad Adil",
  jobTitle: "SEO Specialist",
  sameAs: "https://www.linkedin.com/in/muhammad-adil-seo/",
};

export function absoluteUrl(path: string) {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
