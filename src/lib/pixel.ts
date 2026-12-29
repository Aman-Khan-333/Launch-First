/**
 * Meta (Facebook) pixel. The base code is loaded by <MetaPixel /> in the root layout; these helpers send
 * events through it, and do nothing when the pixel is blocked or not loaded yet (fbq queues calls made
 * before its script arrives).
 */
export const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1682833620170599";

const GA_ID = "G-SREVE2XLQ1";

/** A test visit (/mvp/?test=1, see layout.tsx), or any site but the live one: saved in the CRM, never reported to Meta. */
export const isTest = () =>
  !!(window as Window & { lfTest?: boolean }).lfTest || !/(^|\.)launchfirst\.com$/.test(window.location.hostname);

type Params = Record<string, string | number | boolean | undefined>;
type Fbq = (command: "track" | "trackCustom", event: string, params?: Params, options?: { eventID: string }) => void;

const fbq = (): Fbq | undefined =>
  typeof window === "undefined" ? undefined : (window as Window & { fbq?: Fbq }).fbq;

/** One of Meta's standard events: PageView, ViewContent, Lead, Schedule, Contact, ... */
export function track(event: string, params?: Params, eventID?: string) {
  try {
    if (eventID) fbq()?.("track", event, params ?? {}, { eventID });
    else fbq()?.("track", event, params);
  } catch {
    // a broken or blocked pixel never breaks the page
  }
}

const ATTRIBUTION = "lf_attribution";

/** Keep the ad click's UTM tags and fbclid for the session: visitors land on one page and convert on another. */
export function rememberAttribution() {
  try {
    const q = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    for (const k of ["source", "medium", "campaign", "term", "content"]) {
      const v = q.get(`utm_${k}`);
      if (v) utm[k] = v.slice(0, 200);
    }
    const fbclid = q.get("fbclid");
    if (!Object.keys(utm).length && !fbclid) return;
    const prev = attribution();
    sessionStorage.setItem(ATTRIBUTION, JSON.stringify({
      utm: Object.keys(utm).length ? utm : prev.utm,
      // The same click keeps its first timestamp, so every place that sends it sends the same id
      fbc: fbclid && !prev.fbc?.endsWith(`.${fbclid}`) ? `fb.1.${Date.now()}.${fbclid}` : prev.fbc,
    }));
  } catch {
    // storage can be blocked; attribution is a nice-to-have
  }
}

export function attribution(): { utm?: Record<string, string>; fbc?: string } {
  try {
    return JSON.parse(sessionStorage.getItem(ATTRIBUTION) || "{}");
  } catch {
    return {};
  }
}

/** A Google Analytics event. GA4 itself is loaded by the Tag Manager container (live site only). */
export function trackGoogle(event: string, params?: Params) {
  try {
    (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", event, { ...params, send_to: GA_ID });
  } catch {
    // analytics never breaks the page
  }
}

/** Meta hears nothing more from this visitor (true), or is allowed again (false). For people who are not a fit. */
export function silenceMeta(quiet: boolean) {
  try {
    (fbq() as ((...args: unknown[]) => void) | undefined)?.("consent", quiet ? "revoke" : "grant");
  } catch {
    // a broken or blocked pixel never breaks the page
  }
}

/** An event of our own, such as a button click. */
export function trackCustom(event: string, params?: Params) {
  try {
    fbq()?.("trackCustom", event, params);
  } catch {
    // a broken or blocked pixel never breaks the page
  }
}
