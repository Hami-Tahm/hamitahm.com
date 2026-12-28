// GA4 is configured by GTM. The published container has no tags for these
// events. Route each through the shared queue once, to this GA4 stream only.
export const GA_STREAM = "G-Z1L4M2SD14";

type EventDetails = {
  contact_form_submit: { form_name: "contact"; inquiry_id: string };
  agency_partner_submit: { form_name: "agency"; inquiry_id: string };
  call_booked: { booking_tool: "cal.com"; booking_surface: "embed" };
};

export function trackFunnelEvent<K extends keyof EventDetails>(name: K, params: EventDetails[K]) {
  const w = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
  w.dataLayer ??= [];
  w.gtag ??= function () { w.dataLayer!.push(arguments); };
  // A thank-you page can hydrate before lazy GTM. Configure just the
  // target first, without generating an additional page view.
  w.gtag("config", GA_STREAM, { send_page_view: false });
  w.gtag("event", name, { ...params, send_to: GA_STREAM, page_path: window.location.pathname });
}
