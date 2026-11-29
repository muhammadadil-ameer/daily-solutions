"use client";

import dynamic from "next/dynamic";
import type { ToolWidget as Widget } from "@/lib/types";
// Calculators are small and need no browser-only APIs: render them on the server and hydrate with the page.
import HealthCalculator from "./tools/HealthCalculator";

/**
 * Placeholder shown while a tool's chunk downloads.
 *
 * Every dynamically loaded tool opens with a full-size <Dropzone>, so this mirrors that element's box
 * exactly - same padding, border, gap and typography - and fills it with pulsing bars instead of text.
 * A fixed height here (it used to be h-64 = 256px against a ~332px dropzone) pushed everything below
 * the widget down by ~76px the moment the chunk arrived, which is what drove CLS to 0.313 on a
 * throttled connection. Mirroring the box means it matches at any viewport width rather than at one.
 */
/** Which extra controls ImageConverter shows before any file is added, from its target format. */
const LOSSY_TARGETS = new Set(["jpg", "webp", "avif"]);
const NOTICE_TARGETS = new Set(["jpg", "bmp", "avif"]);
function converterShape(to?: string) {
  // ImageConverter defaults to JPG, and HEIC is not an output format so it falls back to JPG too.
  const target = !to || to === "heic" ? "jpg" : to;
  return { lossy: LOSSY_TARGETS.has(target), notice: NOTICE_TARGETS.has(target) };
}

function Loading({
  variant = "dropzone",
  lossy = false,
  notice = false,
}: { variant?: "dropzone" | "converter"; lossy?: boolean; notice?: boolean } = {}) {
  const bar = "inline-block rounded bg-brand-200/70 align-middle";
  const dropzone = (
    <div
      className="flex animate-pulse flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50/40 px-4 py-10 text-center sm:py-14"
    >
      <span className="size-12 rounded-2xl bg-white shadow-sm" />
      <p className="font-semibold text-ink">
        <span className={`${bar} w-52 max-w-full`}>&nbsp;</span>
      </p>
      <p className="text-sm text-muted">
        <span className={`${bar} w-6`}>&nbsp;</span>
      </p>
      <span className="btn btn-primary pointer-events-none opacity-60">
        <span className="inline-block w-28 max-w-full">&nbsp;</span>
      </span>
      <p className="max-w-md text-xs text-muted">
        <span className={`${bar} w-64 max-w-full`}>&nbsp;</span>
        {/* The hint lists accepted formats, so it wraps to a second line on narrow screens. */}
        <span className={`${bar} mt-1 w-40 max-w-full sm:hidden`}>&nbsp;</span>
      </p>
    </div>
  );

  // ImageConverter keeps its format controls and Convert button on screen even before a file is
  // added, so its loaded height is roughly double a plain dropzone. Reserve that too, or the page
  // jumps by ~240px (desktop) / ~320px (mobile) when the chunk lands.
  if (variant !== "converter") {
    return (
      <div aria-label="Loading tool" aria-busy="true">
        {dropzone}
      </div>
    );
  }
  return (
    <div aria-label="Loading tool" aria-busy="true" className="animate-pulse space-y-5">
      {dropzone}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="field-label">
            <span className={`${bar} w-24`}>&nbsp;</span>
          </p>
          <div className="input bg-surface" />
        </div>
        {/* The quality slider only appears for lossy targets (JPG, WebP, AVIF). */}
        {lossy && (
          <div>
            <p className="field-label">
              <span className={`${bar} w-24`}>&nbsp;</span>
            </p>
            <div className="h-11 w-full" />
          </div>
        )}
      </div>
      {/* JPG and BMP warn about transparency; AVIF warns about encoding time. */}
      {notice && <div className="h-[4.5rem] rounded-2xl bg-surface sm:h-14" />}
      <div className="flex flex-wrap gap-3">
        <span className="btn btn-primary pointer-events-none opacity-60">
          <span className="inline-block w-36 max-w-full">&nbsp;</span>
        </span>
      </div>
    </div>
  );
}

// Each widget is its own chunk, so a page only downloads the code for its own tool.
// dynamic()'s loading option is fixed per call, but the box to reserve depends on the page's target
// format, so there is one entry per shape. They all import the same module, so it stays one chunk.
const converterVariants = {
  "lossy-notice": dynamic(() => import("./tools/ImageConverter"), {
    ssr: false,
    loading: () => <Loading variant="converter" lossy notice />,
  }),
  "lossy": dynamic(() => import("./tools/ImageConverter"), {
    ssr: false,
    loading: () => <Loading variant="converter" lossy />,
  }),
  "notice": dynamic(() => import("./tools/ImageConverter"), {
    ssr: false,
    loading: () => <Loading variant="converter" notice />,
  }),
  "plain": dynamic(() => import("./tools/ImageConverter"), {
    ssr: false,
    loading: () => <Loading variant="converter" />,
  }),
} as const;
const ImageResizer = dynamic(() => import("./tools/ImageResizer"), { ssr: false, loading: () => <Loading /> });
const PdfTool = dynamic(() => import("./tools/PdfTool"), { ssr: false, loading: () => <Loading /> });
const MediaConverter = dynamic(() => import("./tools/MediaConverter"), { ssr: false, loading: () => <Loading /> });
const MediaTrimmer = dynamic(() => import("./tools/MediaTrimmer"), { ssr: false, loading: () => <Loading /> });
const VideoMuter = dynamic(() => import("./tools/VideoMuter"), { ssr: false, loading: () => <Loading /> });
const VideoCompressor = dynamic(() => import("./tools/VideoCompressor"), { ssr: false, loading: () => <Loading /> });


export function ToolWidget({ widget }: { widget: Widget }) {
  switch (widget.type) {
    case "image-convert": {
      // Reserve the box this page's converter will actually render, worked out from its target format.
      const { lossy, notice } = converterShape(widget.to);
      const key = lossy && notice ? "lossy-notice" : lossy ? "lossy" : notice ? "notice" : "plain";
      const ImageConverter = converterVariants[key];
      return <ImageConverter from={widget.from} to={widget.to} fromLabel={widget.fromLabel} />;
    }
    case "image-resize":
      return <ImageResizer width={widget.width} height={widget.height} focus={widget.focus} format={widget.format} maxKB={widget.maxKB} />;
    case "pdf":
      return <PdfTool action={widget.action} targetKB={widget.targetKB} toolkit={widget.toolkit} />;
    case "media":
      return <MediaConverter from={widget.from} to={widget.to} />;
    case "media-trim":
      return <MediaTrimmer kind={widget.kind} />;
    case "video-mute":
      return <VideoMuter />;
    case "video-compress":
      return <VideoCompressor targetMB={widget.targetMB} />;
    case "health":
      return <HealthCalculator calc={widget.calc} hub={widget.hub} />;
  }
}
