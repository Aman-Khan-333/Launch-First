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

/** Our own team and made-up addresses: never reported to Meta, whatever site they are typed on. */
export const isInternal = (email: string) => /@([\w-]+\.)*(launchfirst\.com|ikonicdev\.com|example\.(com|net|org))$/i.test(email.trim());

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

/** Meta compares hashes, so the pixel is only ever handed hashed details. */
export async function sha256(text: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Who a Lead or Schedule is about, hashed, so Meta can match it to the ad click. Call just before track(). */
export async function describeVisitor(who: { email: string; phone: string; name: string; leadId: string }) {
  try {
    const [first = "", ...rest] = who.name.toLowerCase().split(/\s+/).map((w) => w.replace(/[^\p{L}\p{N}]/gu, "")).filter(Boolean);
    const plain = { em: who.email.trim().toLowerCase(), ph: who.phone.replace(/\D/g, ""), fn: first, ln: rest.join(""), external_id: who.leadId };
    const pairs = await Promise.all(Object.entries(plain).filter(([, v]) => v).map(async ([k, v]) => [k, await sha256(v)]));
    (fbq() as ((...args: unknown[]) => void) | undefined)?.("init", PIXEL_ID, Object.fromEntries(pairs));
  } catch {
    // without it the event is only harder to match
  }
}

const ATTRIBUTION = "lf_attribution";

/** The first and the last ad click of the past 90 days, kept by middleware.ts: they outlive the tab. */
function adCookie(name: "lf_first" | "lf_last"): Attribution {
  try {
    return JSON.parse(decodeURIComponent(document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))?.[1] ?? "") || "{}");
  } catch {
    return {};
  }
}

type Attribution = { utm?: Record<string, string>; fbc?: string };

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
      fbc:
        fbclid && !prev.fbc?.endsWith(`.${fbclid}`)
          ? [adCookie("lf_last").fbc].find((v) => v?.endsWith(`.${fbclid}`)) ?? `fb.1.${Date.now()}.${fbclid}`
          : prev.fbc,
    }));
  } catch {
    // storage can be blocked; attribution is a nice-to-have
  }
}

/** The ad behind this visit: from this tab, else the last ad click of the past 90 days. */
export function attribution(): Attribution {
  try {
    const tab = JSON.parse(sessionStorage.getItem(ATTRIBUTION) || "null");
    if (tab) return tab;
  } catch {
    // storage can be blocked
  }
  return adCookie("lf_last");
}

/** The ad that first brought this visitor, when the browser still remembers it. */
export const firstAd = () => adCookie("lf_first").utm;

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
