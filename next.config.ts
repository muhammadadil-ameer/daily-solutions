import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // Tells the browser to go straight to https on every future visit for a year, instead of requesting
  // http first and waiting for Vercel's redirect. PageSpeed flagged that redirect as wasted time on
  // mobile (630ms); this removes it for any repeat visitor without changing the http->https behavior
  // for a first-time one. Safe to remove later - it is a header, not a one-way browser setting.
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];

// Every *.vercel.app address of this project (dailysolutions.vercel.app and the per-project/per-team aliases
// Vercel creates) must send visitors and Google to the custom domain, so search traffic and ranking signals
// all land on dailysolution.org and Google never picks a vercel.app URL as canonical.
const vercelHost = { type: "host" as const, value: "(?<vercelhost>.+)\\.vercel\\.app" };

// VERCEL_ENV is "production" for the live site, "preview" for branch/PR deployments, unset locally.
const isPreview = process.env.VERCEL_ENV === "preview";

const siteRedirects = [
  { source: "/image-resizer-compressor/", destination: "/image-resizer/", permanent: true },
  { source: "/pdf-toolkit/", destination: "/pdf-tools/", permanent: true },
  { source: "/audio-video-converter/", destination: "/media-converter/", permanent: true },
  { source: "/compress-pdf/", destination: "/pdf-compressor/", permanent: true },
  { source: "/heic-to-jpeg/", destination: "/heic-to-jpg/", permanent: true },
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  webpack(config) {
    // @jsquash/avif's multithreaded encoder loads its worker through a computed path, which webpack
    // cannot trace statically. The warning is from inside that dependency, the AVIF encoder works, and
    // the rule is scoped to that one file so genuine warnings elsewhere still surface.
    config.ignoreWarnings = [
      ...(config.ignoreWarnings ?? []),
      { module: /@jsquash\/avif[\\/]codec[\\/]enc[\\/]avif_enc_mt\.worker\.mjs$/ },
    ];
    return config;
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Preview deployments are never indexed (they live on *.vercel.app and duplicate the live site).
      ...(isPreview ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }] : []),
      // There is deliberately NO noindex header on the production *.vercel.app host. It reads like a
      // safety net and was the opposite: Google had already chosen dailysolutions.vercel.app as the
      // canonical for ~26 of the real pages, so a noindex there is a noindex on the canonical of those
      // clusters, which suppresses the whole cluster - dailysolution.org included. Google said exactly
      // that in a live test on 2026-12-04: "Page cannot be indexed: Excluded by 'noindex' tag",
      // "'noindex' detected in 'X-Robots-Tag' http header". The 308 redirect below is the correct
      // signal, and Google ranks redirects as the strongest canonicalization signal there is, so it
      // needs no help from this header. Preview deployments are still noindexed by the rule above,
      // which is the legitimate use of it.
      {
        source: "/pdf.worker.min.mjs",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
      {
        source: "/ffmpeg/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
  async redirects() {
    // Preview deployments must stay reachable on their own vercel.app URL for testing (they are noindexed above).
    if (isPreview) return siteRedirects;
    return [
      // The old Vercel address moves permanently to the custom domain in a single hop:
      // pages keep their trailing slash, files (sitemap.xml, robots.txt, …) don't get one.
      { source: "/", has: [vercelHost], destination: "https://dailysolution.org/", permanent: true },
      {
        source: "/:file(.+\\.[A-Za-z0-9]+)",
        has: [vercelHost],
        destination: "https://dailysolution.org/:file",
        permanent: true,
      },
      { source: "/:path+", has: [vercelHost], destination: "https://dailysolution.org/:path+/", permanent: true },
      ...siteRedirects,
    ];
  },
};

export default nextConfig;
