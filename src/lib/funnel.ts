import { attribution, describeVisitor, firstAd, isInternal, isTest, rememberAttribution, sha256, track, trackGoogle } from "./pixel";

/**
 * The Meta ad funnel: /mvp (landing page with the lead form) -> /thank-you (calendar, or a note) -> /booked.
 * The rules and storage keys shared by its pages and by /api/lead live here.
 */
export const isFunnel = (pathname: string) => /^\/(mvp|thank-you|booked)\/?$/.test(pathname);

export const STAGES = ["Just an idea", "A prototype (Lovable, Replit, Bolt…)", "An existing product", "Other"] as const;
export const TIMELINES = ["Less than 30 days", "1–3 months", "3–6 months", "6+ months"] as const;
export const BUDGETS = ["Under $4,000", "$4,000–$9,000", "$9,000–$75,000", "$75,000–$250,000", "$250,000+"] as const;

/** The form: email, name and phone, then three questions. The last one finishes it, or a launch date too far away. */
export type Step = 1 | 2 | 3 | 4 | 5;
export const LAST_STEP = 5;

export type Answers = { stage?: string; launch_timeline?: string; budget?: string };

/** One of the form's own answers, or nothing: free text never reaches the CRM fields. */
export const pick = (v: unknown, options: readonly string[]) => (typeof v === "string" && options.includes(v) ? v : "");

/** The answers as the CRM shows them, on the contact and on the booked call. */
export const answersText = (b: Record<string, unknown>) =>
  [
    ["Stage", pick(b.stage, STAGES)],
    ["Launch", pick(b.launch_timeline, TIMELINES)],
    ["Budget", pick(b.budget, BUDGETS)],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
/** 7 to 15 digits, however they are spaced; a leading + for the country code. */
export const isPhone = (v: string) => /^\+?[\d\s().-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, ""));

/** Contact details: what is wrong with each, or undefined. */
export const checkDetail = {
  email: (v: string) => (isEmail(v) ? undefined : "Please enter a valid email address."),
  name: (v: string) => (v ? undefined : "Please enter your name."),
  phone: (v: string) => (isPhone(v) ? undefined : "Please enter a valid phone number."),
};

/** Launching in 3 months or later: the form ends there, without asking the budget. */
export const isTooLate = (a: Answers) => a.launch_timeline === TIMELINES[2] || a.launch_timeline === TIMELINES[3];

/** Why someone is "not a fit": launching in 3 months or later, or under $4,000 (31 Dec 2026). */
export const notFit = (a: Answers) =>
  [
    a.launch_timeline !== TIMELINES[0] && a.launch_timeline !== TIMELINES[1] && "timing",
    (a.budget ? a.budget === BUDGETS[0] : !isTooLate(a)) && "budget",
  ].filter(Boolean) as string[];

export const isQualified = (a: Answers) => notFit(a).length === 0;

/* ---------- Session ---------- */

export type Session = {
  name: string;
  email: string;
  phone: string;
  qualified: boolean;
  leadId: string;
  answers?: Answers;
  /** Two letters, from the phone field */
  country?: string;
  /** Our own or a made-up address: Meta hears nothing (also read by the pixel's base code) */
  internal?: boolean;
};
const SESSION = "lf_funnel";
const LEAD_SAVED = "lf_lead_saved"; // the event id of a qualified lead the CRM has saved: only then may Meta hear about it
const LEAD_SENT = "lf_lead_sent"; // that id, once the browser has sent its Lead
const COUNTED = "lf_counted"; // hashed emails and phones this browser has already sent a Lead for (kept after the tab)
const SCHEDULED = "lf_scheduled"; // the same for people it has already sent a Schedule for
const STEPS_SENT = "lf_steps_sent"; // form steps already reported to Google Analytics
const BOOKING = "lf_booking"; // a booking just went through and its Schedule hasn't been sent yet
const BOOKED = "lf_booked"; // a booking in this session has been reported
const CALL = "lf_call"; // the call time picked on /thank-you, shown on /booked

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

type Saved = { ok: boolean; event_id?: string; retry?: boolean };

/** Saves one step. Never throws: a failed save is logged and the visitor carries on. */
export async function saveStep(
  step: Step,
  who: { name: string; email: string; phone: string; honey?: string },
  answers: Answers,
  leadId: string,
  counted = false,
): Promise<Saved> {
  const { utm, fbc } = attribution();
  try {
    const res = await fetch("/api/lead/", {
      method: "POST",
      keepalive: true, // finishes even if the tab is closed
      signal: AbortSignal.timeout?.(35_000), // longer than /api/lead takes with its own retry: past it, count as failed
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
        lead_id: leadId,
        counted,
        test: isTest(),
        page_url: `${window.location.origin}/mvp/`, // a save can run after /thank-you has opened
        utm,
        utm_first: firstAd(),
        fbc,
      }),
    });
    if (!res.ok) console.error(`Lead form: step ${step} was not saved (${res.status})`);
    const json = await res.json().catch(() => ({}));
    return { ok: res.ok && !!json.ok, event_id: json.event_id, retry: res.status === 429 || res.status >= 500 };
  } catch {
    console.error(`Lead form: step ${step} was not saved (network)`);
    return { ok: false, retry: true };
  }
}

const RETRY_MS = [2000, 6000]; // after the first try, and after the second

/** A person as hashes of their email and phone: how this browser remembers who it has sent a Lead or a Schedule for. */
const marksOf = (who: { email: string; phone: string }) =>
  Promise.all([who.email.trim().toLowerCase(), who.phone.replace(/\D/g, "")].filter(Boolean).map(sha256)).catch(() => [] as string[]);
const countedMarks = (key: typeof COUNTED | typeof SCHEDULED): string[] => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};

/**
 * The save that finishes the form, for people who are a fit: tried up to three times, and the team gets an email if none works. The Lead waits for
 * it (sendLead), so Meta never counts someone we don't have. The same person is counted once, however often they apply.
 */
export async function saveLast(step: Step, who: Parameters<typeof saveStep>[1], answers: Answers, leadId: string) {
  write(LEAD_SAVED, null);
  const marks = await marksOf(who);
  const known = countedMarks(COUNTED);
  const counted = marks.some((m) => known.includes(m));
  let saved = await saveStep(step, who, answers, leadId, counted);
  for (const ms of RETRY_MS) {
    if (saved.ok || !saved.retry) break;
    await new Promise((done) => window.setTimeout(done, ms));
    saved = await saveStep(step, who, answers, leadId, counted);
  }
  if (!saved.ok) return alertTeam(who, answers);
  if (!saved.event_id) return; // a test, or counted before
  write(LEAD_SAVED, saved.event_id);
  try {
    localStorage.setItem(COUNTED, JSON.stringify([...known, ...marks].slice(-40)));
  } catch {}
}

/** The CRM didn't take a lead: email it to the team, the way the pricing form's requests arrive. */
async function alertTeam(who: { name: string; email: string; phone: string; honey?: string }, answers: Answers) {
  if (who.honey) return;
  try {
    await fetch("https://formsubmit.co/ajax/info@launchfirst.com", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        "What happened": "The /mvp form could not save this lead to the CRM. Please add it by hand.",
        "Full name": who.name,
        email: who.email,
        Phone: who.phone,
        Answers: answersText(answers),
        _subject: `${isTest() ? "[Test] " : ""}Lead not saved to the CRM: ${who.name}`,
        _template: "table",
        _captcha: "false",
      }),
    });
  } catch {
    console.error("Lead form: the team could not be told either");
  }
}

/** Waits for a save, but never keeps the visitor longer than `ms`; a slow save still finishes in the background. */
export const atMost = (ms: number, work: Promise<unknown>) =>
  Promise.race([work, new Promise((done) => window.setTimeout(done, ms))]);

/* ---------- Where people stop ---------- */

const STEP_EVENTS = {
  1: "mvp_step_1_email",
  2: "mvp_step_2_contact",
  3: "mvp_step_3_stage",
  4: "mvp_step_4_timeline",
  5: "mvp_step_5_budget",
  calendar: "mvp_calendar_seen",
} as const;

/**
 * A finished form step, or the calendar on screen: once per session, to Google Analytics only. Never to Meta, which hears
 * about a Lead and a Schedule and nothing in between. No answers or contact details go along.
 */
export function trackStep(step: keyof typeof STEP_EVENTS) {
  const sent = (read(STEPS_SENT) ?? "").split(",");
  if (sent.includes(String(step))) return;
  write(STEPS_SENT, [...sent, step].filter(Boolean).join(","));
  trackGoogle(STEP_EVENTS[step], { form_name: "MVP form" });
}

/* ---------- Conversions ---------- */

/** Runs `send` once the Meta pixel exists (it loads after the page) and `also` is true. Returns a cancel function. */
function whenPixelReady(send: () => void, also = () => true) {
  if (isTest()) return () => {}; // the pixel never loads
  const ready = () => typeof (window as Window & { fbq?: unknown }).fbq === "function" && also();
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

/** Lead: qualified visitors only, once, after the CRM has saved them. The id is the one the CRM reports from the server. */
export function sendLead(s: Session) {
  if (s.internal) return () => {};
  return whenPixelReady(
    async () => {
      const id = read(LEAD_SAVED);
      if (!id || read(LEAD_SENT) === id) return;
      write(LEAD_SENT, id);
      await describeVisitor(s);
      track("Lead", { content_name: "MVP form" }, id);
      trackGoogle("generate_lead", { form_name: "MVP form" });
    },
    () => !!read(LEAD_SAVED),
  );
}

// A booking in GHL's own widget (the backup calendar): it never tells the page the booking's id
const NO_ID = "no-id";
/** `id`: the event id of a booking made through /api/book, which the server has reported to Meta under the same id. */
export const markBooked = (id?: string) => write(BOOKING, id || NO_ID);

export const CALL_MINUTES = 30;
export const CALL_TITLE = "Free scope call with Launch First";
export const CALL_NOTE = "The Google Meet link is in your confirmation email.";
/** 20270101T183000Z, the way calendars write a time. */
export const utcStamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]|\.\d+/g, "");

/** Links that put the booked call in the visitor's own calendar. */
export function calendarLinks(start: string) {
  const at = Date.parse(start);
  const end = at + CALL_MINUTES * 60_000;
  // Spaces as %20: Outlook shows a "+" as it is
  const link = (base: string, params: Record<string, string>) => `${base}?${new URLSearchParams(params).toString().replace(/\+/g, "%20")}`;
  const outlook = (host: string) =>
    link(`https://${host}/calendar/0/deeplink/compose`, {
      path: "/calendar/action/compose",
      rru: "addevent",
      subject: CALL_TITLE,
      startdt: new Date(at).toISOString(),
      enddt: new Date(end).toISOString(),
      body: CALL_NOTE,
      location: "Google Meet",
    });
  return {
    google: link("https://calendar.google.com/calendar/render", {
      action: "TEMPLATE",
      text: CALL_TITLE,
      dates: `${utcStamp(at)}/${utcStamp(end)}`,
      details: CALL_NOTE,
      location: "Google Meet",
    }),
    outlook: outlook("outlook.live.com"),
    office: outlook("outlook.office.com"),
    yahoo: link("https://calendar.yahoo.com/", {
      v: "60",
      title: CALL_TITLE,
      st: utcStamp(at),
      et: utcStamp(end),
      desc: CALL_NOTE,
      in_loc: "Google Meet",
    }),
    file: `/api/ics/?start=${encodeURIComponent(new Date(at).toISOString())}`,
  };
}

export type Call = { start: string; timezone: string };
export const saveCall = (c: Call) => write(CALL, JSON.stringify(c));
export const readCall = (): Call | null => {
  try {
    return JSON.parse(read(CALL) || "null");
  } catch {
    return null;
  }
};

/** Books a call time. `error` is one of the leads API's codes, or "network". */
export async function bookCall(start_time: string, timezone: string, s: Session, form_email: string): Promise<{ ok: boolean; error?: string; event_id?: string }> {
  const { utm, fbc } = attribution();
  try {
    const res = await fetch("/api/book/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        start_time,
        timezone,
        name: s.name,
        email: s.email,
        phone: s.phone,
        form_email,
        lead_id: s.leadId,
        ...s.answers,
        test: isTest(),
        page_url: `${window.location.origin}/thank-you/`,
        utm,
        utm_first: firstAd(),
        fbc,
      }),
    });
    return await res.json();
  } catch {
    return { ok: false, error: "network" };
  }
}

/**
 * Schedule: once per person (decided 30 Dec 2026), so a second booking from this browser sends nothing. Counts a booking made on /thank-you, or an arrival straight from the calendar (GHL's own
 * redirect). Opening /booked any other way sends nothing.
 */
export function sendSchedule(calendarOrigin: string) {
  const id = read(BOOKING) || (!read(BOOKED) && document.referrer.startsWith(calendarOrigin) ? NO_ID : null);
  const s = readSession();
  if (!id || s?.internal) return () => {};
  return whenPixelReady(async () => {
    if (!read(BOOKING) && read(BOOKED)) return;
    write(BOOKING, null);
    write(BOOKED, "1");
    if (s) {
      const marks = await marksOf(s);
      const known = countedMarks(SCHEDULED);
      if (marks.some((m) => known.includes(m))) return;
      try {
        localStorage.setItem(SCHEDULED, JSON.stringify([...known, ...marks].slice(-40)));
      } catch {}
      if (id !== NO_ID) await describeVisitor(s);
    }
    // Without the booking's id Meta could count it twice, so the CRM's own report stands alone
    if (id !== NO_ID) track("Schedule", { content_name: "Free scope call" }, id);
    trackGoogle("schedule_call", { method: "MVP form" });
  });
}
