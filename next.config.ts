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

// 2026-12-18: the site pivoted from ~90 image/PDF/media/health tools (94 of which never got
// indexed — see seo/backlink-directories.md) to a single, focused Debt Payoff Calculator.
// Every old tool and category URL below now 301s to the homepage instead of 404ing, so any
// existing backlinks, bookmarks or stray crawl attempts land on a live page.
const siteRedirects = [
  { source: "/image-resizer-compressor/", destination: "/", permanent: true },
  { source: "/pdf-toolkit/", destination: "/", permanent: true },
  { source: "/audio-video-converter/", destination: "/", permanent: true },
  { source: "/compress-pdf/", destination: "/", permanent: true },
  { source: "/heic-to-jpeg/", destination: "/", permanent: true },
  { source: "/aac-to-mp3/", destination: "/", permanent: true },
  { source: "/add-page-numbers-to-pdf/", destination: "/", permanent: true },
  { source: "/avi-to-mp4/", destination: "/", permanent: true },
  { source: "/avif-to-jpg/", destination: "/", permanent: true },
  { source: "/avif-to-png/", destination: "/", permanent: true },
  { source: "/bmi-calculator/", destination: "/", permanent: true },
  { source: "/bmp-to-jpg/", destination: "/", permanent: true },
  { source: "/bmr-calculator/", destination: "/", permanent: true },
  { source: "/calorie-calculator/", destination: "/", permanent: true },
  { source: "/calorie-deficit-calculator/", destination: "/", permanent: true },
  { source: "/compress-image/", destination: "/", permanent: true },
  { source: "/compress-jpg/", destination: "/", permanent: true },
  { source: "/compress-png/", destination: "/", permanent: true },
  { source: "/compress-video/", destination: "/", permanent: true },
  { source: "/compress-video-to-10mb/", destination: "/", permanent: true },
  { source: "/compress-video-to-25mb/", destination: "/", permanent: true },
  { source: "/compress-webp/", destination: "/", permanent: true },
  { source: "/delete-pdf-pages/", destination: "/", permanent: true },
  { source: "/extract-pdf-pages/", destination: "/", permanent: true },
  { source: "/flac-to-mp3/", destination: "/", permanent: true },
  { source: "/gif-to-jpg/", destination: "/", permanent: true },
  { source: "/health-calculator/", destination: "/", permanent: true },
  { source: "/heic-to-jpg/", destination: "/", permanent: true },
  { source: "/heic-to-pdf/", destination: "/", permanent: true },
  { source: "/heic-to-png/", destination: "/", permanent: true },
  { source: "/heic-to-webp/", destination: "/", permanent: true },
  { source: "/ideal-weight-calculator/", destination: "/", permanent: true },
  { source: "/image-converter/", destination: "/", permanent: true },
  { source: "/image-resizer/", destination: "/", permanent: true },
  { source: "/jfif-to-jpg/", destination: "/", permanent: true },
  { source: "/jpg-to-avif/", destination: "/", permanent: true },
  { source: "/jpg-to-pdf/", destination: "/", permanent: true },
  { source: "/jpg-to-png/", destination: "/", permanent: true },
  { source: "/jpg-to-webp/", destination: "/", permanent: true },
  { source: "/m4a-to-mp3/", destination: "/", permanent: true },
  { source: "/m4a-to-wav/", destination: "/", permanent: true },
  { source: "/macro-calculator/", destination: "/", permanent: true },
  { source: "/media-converter/", destination: "/", permanent: true },
  { source: "/merge-pdf/", destination: "/", permanent: true },
  { source: "/mkv-to-mp4/", destination: "/", permanent: true },
  { source: "/mov-to-gif/", destination: "/", permanent: true },
  { source: "/mov-to-mp3/", destination: "/", permanent: true },
  { source: "/mov-to-mp4/", destination: "/", permanent: true },
  { source: "/mp3-cutter/", destination: "/", permanent: true },
  { source: "/mp3-to-wav/", destination: "/", permanent: true },
  { source: "/mp4-to-gif/", destination: "/", permanent: true },
  { source: "/mp4-to-mp3/", destination: "/", permanent: true },
  { source: "/ogg-to-mp3/", destination: "/", permanent: true },
  { source: "/organize-pdf/", destination: "/", permanent: true },
  { source: "/pdf-compressor/", destination: "/", permanent: true },
  { source: "/pdf-to-jpg/", destination: "/", permanent: true },
  { source: "/pdf-to-png/", destination: "/", permanent: true },
  { source: "/pdf-tools/", destination: "/", permanent: true },
  { source: "/png-to-avif/", destination: "/", permanent: true },
  { source: "/png-to-jpg/", destination: "/", permanent: true },
  { source: "/png-to-pdf/", destination: "/", permanent: true },
  { source: "/png-to-webp/", destination: "/", permanent: true },
  { source: "/protein-calculator/", destination: "/", permanent: true },
  { source: "/reduce-image-size/", destination: "/", permanent: true },
  { source: "/remove-audio-from-video/", destination: "/", permanent: true },
  { source: "/rotate-pdf/", destination: "/", permanent: true },
  { source: "/split-pdf/", destination: "/", permanent: true },
  { source: "/tdee-calculator/", destination: "/", permanent: true },
  { source: "/tiff-to-jpg/", destination: "/", permanent: true },
  { source: "/trim-video/", destination: "/", permanent: true },
  { source: "/video-to-mp3/", destination: "/", permanent: true },
  { source: "/watermark-pdf/", destination: "/", permanent: true },
  { source: "/wav-to-flac/", destination: "/", permanent: true },
  { source: "/wav-to-mp3/", destination: "/", permanent: true },
  { source: "/webm-to-mp4/", destination: "/", permanent: true },
  { source: "/webp-to-jpg/", destination: "/", permanent: true },
  { source: "/webp-to-pdf/", destination: "/", permanent: true },
  { source: "/webp-to-png/", destination: "/", permanent: true },
  { source: "/image-tools/", destination: "/", permanent: true },
  { source: "/media-tools/", destination: "/", permanent: true },
  { source: "/health-tools/", destination: "/", permanent: true },
  { source: "/all-tools/", destination: "/", permanent: true },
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
