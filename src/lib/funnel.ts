import { attribution, rememberAttribution, track, trackGoogle } from "./pixel";

/**
 * The Meta ad funnel: /mvp (landing page with the lead form) -> /thank-you (calendar, or a note) -> /booked.
 * The rules and storage keys shared by its pages and by /api/lead live here.
 */
export const isFunnel = (pathname: string) => /^\/(mvp|thank-you|booked)\/?$/.test(pathname);

export const STAGES = ["Just an idea", "A prototype (Lovable, Replit, Bolt…)", "An existing product", "Other"] as const;
export const TIMELINES = ["Less than 30 days", "1–3 months", "3–6 months", "6+ months"] as const;
export const BUDGETS = ["Under $4,000", "$4,000–$9,000", "$9,000–$25,000", "$25,000+"] as const;

/** The form: email, name and phone, then three questions. The last one finishes it. */
export type Step = 1 | 2 | 3 | 4 | 5;
export const LAST_STEP = 5;

export type Answers = { stage?: string; launch_timeline?: string; budget?: string };

/** Why someone is "not a fit": launching in 3 months or later, or under $4,000 (28 Dec 2026). */
export const notFit = (a: Answers) =>
  [
    a.launch_timeline !== TIMELINES[0] && a.launch_timeline !== TIMELINES[1] && "timing",
    (!a.budget || a.budget === BUDGETS[0]) && "budget",
  ].filter(Boolean) as string[];

export const isQualified = (a: Answers) => notFit(a).length === 0;

/* ---------- Session ---------- */

type Session = { name: string; email: string; phone: string; qualified: boolean; leadId: string };
const SESSION = "lf_funnel";
const LEAD_SENT = "lf_lead_sent";
const BOOKING = "lf_booking"; // a booking just went through and its Schedule hasn't been sent yet
const BOOKED = "lf_booked"; // a booking in this session has been reported

// Storage can be blocked: the pages still work, without pre-fill or conversion events.
const read = (key: string) => {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string | null) => {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
  } catch {}
};

export const saveSession = (s: Session) => write(SESSION, JSON.stringify(s));
export const readSession = (): Session | null => {
  try {
    return JSON.parse(read(SESSION) || "null");
  } catch {
    return null;
  }
};

export const newId = () => crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;

/* ---------- Attribution ---------- */

const cookie = (name: string) => document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))?.[1] ?? "";

/** On landing: keep the UTMs, and turn the ad click's fbclid into Meta's _fbc cookie when the pixel hasn't. */
export function captureClick() {
  rememberAttribution();
  const fbclid = new URLSearchParams(window.location.search).get("fbclid");
  const { fbc } = attribution();
  if (!fbclid || !fbc || cookie("_fbc").endsWith(`.${fbclid}`)) return;
  const domain = /(^|\.)launchfirst\.com$/.test(window.location.hostname) ? "; domain=.launchfirst.com" : "";
  document.cookie = `_fbc=${fbc}; path=/; max-age=${90 * 24 * 3600}; samesite=lax${domain}`;
}

/**
 * The calendar's address: name, email and phone pre-filled, and the ad click's tags for the appointment. The widget only
 * takes these as parameters, so they go to the calendar's own frame, never into this site's address bar.
 */
export function calendarUrl(base: string) {
  const url = new URL(base);
  const s = readSession();
  if (s) {
    const [first, ...rest] = s.name.split(/\s+/);
    url.searchParams.set("full_name", s.name);
    url.searchParams.set("first_name", first);
    if (rest.length) url.searchParams.set("last_name", rest.join(" "));
    url.searchParams.set("email", s.email);
    if (s.phone) url.searchParams.set("phone", s.phone);
  }
  return withClick(url);
}

/** Adds the ad click's tags to a calendar address, so the appointment in GHL keeps its source. */
export function withClick(base: string | URL) {
  const url = new URL(base);
  const { utm, fbc } = attribution();
  for (const k of ["source", "medium", "campaign", "term", "content"]) if (utm?.[k]) url.searchParams.set(`utm_${k}`, utm[k]);
  const click = { fbp: cookie("_fbp"), fbc: cookie("_fbc") || fbc };
  for (const [k, v] of Object.entries(click)) if (v) url.searchParams.set(k, v);
  return url.toString();
}

/* ---------- Saving to the CRM ---------- */

/** Saves one step. Never throws: a failed save is logged and the visitor carries on. */
export async function saveStep(
  step: Step,
  who: { name: string; email: string; phone: string; honey?: string },
  answers: Answers,
  leadId: string,
) {
  const { utm, fbc } = attribution();
  try {
    const res = await fetch("/api/lead/", {
      method: "POST",
      keepalive: true, // finishes even if the tab is closed
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        form: "mvp",
        step,
        name: who.name,
        email: who.email,
        phone: who.phone,
        _honey: who.honey,
        ...answers,
        event_id: leadId,
        page_url: `${window.location.origin}/mvp/`, // a save can run after /thank-you has opened
        utm,
        fbc,
      }),
    });
    if (!res.ok) console.error(`Lead form: step ${step} was not saved (${res.status})`);
  } catch {
    console.error(`Lead form: step ${step} was not saved (network)`);
  }
}

/** Waits for a save, but never keeps the visitor longer than `ms`; a slow save still finishes in the background. */
export const atMost = (ms: number, work: Promise<unknown>) =>
  Promise.race([work, new Promise((done) => window.setTimeout(done, ms))]);

/* ---------- Conversions ---------- */

/** Runs `send` once the Meta pixel exists (it loads after the page). Returns a cancel function. */
function whenPixelReady(send: () => void) {
  const ready = () => typeof (window as Window & { fbq?: unknown }).fbq === "function";
  if (ready()) {
    send();
    return () => {};
  }
  const timer = window.setInterval(() => {
    if (!ready()) return;
    window.clearInterval(timer);
    send();
  }, 200);
  return () => window.clearInterval(timer);
}

/** Lead: qualified visitors only, once per session. The id matches the one the CRM reports from the server. */
export function sendLead(leadId: string) {
  return whenPixelReady(() => {
    if (read(LEAD_SENT)) return;
    write(LEAD_SENT, "1");
    track("Lead", { content_name: "MVP form" }, leadId);
    trackGoogle("generate_lead", { form_name: "MVP form" });
  });
}

export const markBooked = () => write(BOOKING, newId());

/**
 * Schedule: once per booking. Counts a booking made on /thank-you, or an arrival straight from the calendar (GHL's own
 * redirect). Opening /booked any other way sends nothing.
 */
export function sendSchedule(calendarOrigin: string) {
  const id = read(BOOKING) || (!read(BOOKED) && document.referrer.startsWith(calendarOrigin) ? newId() : null);
  if (!id) return () => {};
  return whenPixelReady(() => {
    if (!read(BOOKING) && read(BOOKED)) return;
    write(BOOKING, null);
    write(BOOKED, "1");
    track("Schedule", { content_name: "Free scope call" }, id);
    trackGoogle("schedule_call", { method: "MVP form" });
  });
}
