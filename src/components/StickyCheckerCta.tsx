"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cta } from "@/lib/cta";

/**
 * Site-wide sticky CTA to the free checker (decided with Hami, 2026-12-01).
 *
 *   Mobile (<= 760px): full-width bar fixed to the bottom of the screen.
 *   Desktop:           compact pill, bottom-right.
 *
 * Both appear only after the visitor scrolls past the hero (so it never covers
 * the first screen), hide again near the bottom of the page (the footer and the
 * pages' own final CTA panels live there), and can be dismissed for the session.
 *
 * Not shown where it would compete with the page's own goal or make no sense:
 * the checker itself, contact / thanks / booked, the audit page (its primary
 * action is booking), the agencies page (own form) and the printable sample report.
 *
 * Tracked through CtaTracker as cta_click, cta_id "cta-sitewide-checker-sticky".
 * Like every cta_click it is a secondary engagement event, never a key event.
 */

const HIDDEN_PREFIXES = [
  "/ai-visibility/ai-visibility-checker",
  "/ai-visibility/ai-visibility-audit",
  "/ai-visibility/sample-report",
  "/contact",
  "/for-agencies",
  "/media-kit",
  "/speaker",
];

const CHECKER_URL = "/ai-visibility/ai-visibility-checker/";
const SHOW_AFTER_PX = 400;
const HIDE_NEAR_BOTTOM_PX = 320;
const DISMISS_KEY = "ht_sticky_checker_dismissed";

export function StickyCheckerCta() {
  const pathname = usePathname() || "/";
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const hiddenHere = HIDDEN_PREFIXES.some((p) => pathname.startsWith(p));

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) setDismissed(true);
    } catch {}
  }, []);

  useEffect(() => {
    if (hiddenHere || dismissed) return;
    const onScroll = () => {
      const y = window.scrollY;
      const nearBottom =
        window.innerHeight + y > document.documentElement.scrollHeight - HIDE_NEAR_BOTTOM_PX;
      setVisible(y > SHOW_AFTER_PX && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [hiddenHere, dismissed, pathname]);

  if (hiddenHere || dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  };

  return (
    <aside className="sticky-checker" data-visible={visible} aria-hidden={!visible}>
      <Link
        href={CHECKER_URL}
        className="btn btn-primary sticky-checker-btn"
        tabIndex={visible ? 0 : -1}
        {...cta("sitewide", "checker", "sticky")}
      >
        Free AI visibility check <span className="arr">&rarr;</span>
      </Link>
      <button
        type="button"
        className="sticky-checker-close"
        onClick={dismiss}
        aria-label="Dismiss"
        tabIndex={visible ? 0 : -1}
      >
        &times;
      </button>
    </aside>
  );
}
