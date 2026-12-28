import { trackFunnelEvent } from "./funnel-events";

// Cal can deliver both callback versions. Count the first confirmation only,
// including when browser storage is unavailable. A referral alone cannot book.
let recorded = false;
const SESSION_KEY = "ht_call_booked_sent";
export const GOOGLE_ADS_LEAD_DESTINATION = "AW-18546533331/fNHOCPDV_64dENPH1otF";

type Win = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

/** Returns true if it fired, false if this session already recorded a booking. */
export function recordCallBooked(surface: "embed"): boolean {
  if (recorded) return false;
  recorded = true;
  try {
    if (window.sessionStorage.getItem(SESSION_KEY)) return false;
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    /* storage blocked: still record once for this page view */
  }

  const w = window as Win;
  w.dataLayer = w.dataLayer || [];
  trackFunnelEvent("call_booked", { booking_tool: "cal.com", booking_surface: surface });
  w.gtag =
    w.gtag ||
    function () {
      // gtag.js expects its queued commands as the special `arguments` object.
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer?.push(arguments as unknown as Record<string, unknown>);
    };
  w.gtag("event", "conversion", { send_to: GOOGLE_ADS_LEAD_DESTINATION });
  return true;
}
