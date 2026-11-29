"use client";

import { useEffect, useRef } from "react";

/**
 * A single AdSense display unit with its space reserved up front.
 *
 * The site used to run Auto ads, which inject units after the page has painted. That pushed the whole
 * body down a second or two into the visit and measured as CLS 0.29-0.48 on PageSpeed, against Google's
 * 0.1 "good" threshold. Here the slot is a fixed-height box from the first paint, and the ad loads into
 * space that already exists, so nothing moves.
 *
 * The height is set on the <ins> itself, not only on a wrapper: AdSense reads the element's own size,
 * so an explicit height makes it request an ad of that size instead of choosing one and resizing later.
 */

const CLIENT = "ca-pub-2235440105254747";

/** Reserved heights, chosen to match the ad sizes AdSense actually serves at these widths. */
const SLOTS = {
  "tool-top": { id: "1972252634", className: "h-[100px]" },
  "article-middle": { id: "8498519576", className: "h-[280px]" },
  "tool-bottom": { id: "2667608399", className: "h-[280px]" },
} as const;

export type AdPlacement = keyof typeof SLOTS;

export function Ad({ placement, className = "" }: { placement: AdPlacement; className?: string }) {
  const slot = SLOTS[placement];
  const pushed = useRef(false);

  useEffect(() => {
    // React runs effects twice in development; pushing the same slot twice makes AdSense throw
    // "adsbygoogle.push() error: All 'ins' elements already have ads in them".
    if (pushed.current) return;
    pushed.current = true;
    try {
      ((window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle ??= []).push({});
    } catch {
      // An ad failing to load must never take the tool down with it.
    }
  }, []);

  return (
    // Not aria-hidden: AdSense drops a focusable iframe in here, and hiding a focusable element from
    // assistive tech is itself the failure Lighthouse reports. Labelled as an aside instead, so screen
    // reader users can skip it knowingly rather than tab into something that claims not to exist.
    <aside className={`not-prose mx-auto w-full max-w-3xl ${className}`} aria-label="Advertisement">
      <ins
        className={`adsbygoogle block w-full ${slot.className}`}
        data-ad-client={CLIENT}
        data-ad-slot={slot.id}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
