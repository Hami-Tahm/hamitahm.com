import { trackFunnelEvent } from "./funnel-events";

// Keep the visitor's text, email, campaign parameters and website out of GA4.
// A random receipt links an accepted inquiry to its row in the private inbox.
// Only an operator reviewing that row can later qualify it.
export type Form = "contact" | "agency";
const pendingKey = (form: Form) => "ht_received_" + form;
const receipt = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function record(form: Form, id: string) {
  if (form === "contact") trackFunnelEvent("contact_form_submit", { form_name: form, inquiry_id: id });
  else trackFunnelEvent("agency_partner_submit", { form_name: form, inquiry_id: id });
}

export function queueInquiry(form: Form, id: unknown) {
  if (typeof id !== "string" || !receipt.test(id)) return;
  try {
    window.sessionStorage.setItem(pendingKey(form), JSON.stringify({ id, time: Date.now() }));
  } catch {
    // Best effort before navigating if storage is disabled.
    try { record(form, id); } catch { /* analytics must not affect delivery */ }
  }
}

export function flushPendingLeadEvent(form: Form): boolean {
  try {
    const key = pendingKey(form);
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return false;
    window.sessionStorage.removeItem(key);
    const { id, time } = JSON.parse(raw);
    if (typeof id !== "string" || !receipt.test(id) || !Number.isFinite(time)
        || time > Date.now() || Date.now() - time > 300000) return false;
    record(form, id);
    return true;
  } catch { return false; }
}
