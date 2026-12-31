import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { toDashboard } from "@/lib/dashboard";
import { answersText, BUDGETS, isEmail, isTooLate, LAST_STEP, notFit, pick, STAGES, TIMELINES } from "@/lib/funnel";
import { alreadyReported, clip, ipZone, leadsApi, pause, refuse, testing, visitor } from "@/lib/leads-api";

/**
 * Pricing-form leads to the CRM (GHL) through the leads API. The ingest key lives only here, on the
 * server (INGEST_KEY in Vercel's environment variables); the browser never sees it. The leads API reports a Lead to
 * Meta when it gets an event_id: that is only for qualified /mvp leads, never for the pricing form.
 */

/**
 * The /mvp form saves once: when someone who is a fit finishes, or when a visitor leaves halfway (marked incomplete).
 * Only people who are a fit and finish the form go to the CRM. Someone who is not a fit, or leaves before finishing, is only
 * kept in our own dashboard, never passed on to the CRM, Meta or anyone else. The leads API reports a Lead to Meta only when it gets an event_id, so that
 * is sent once: when a qualified visitor finishes. Its only field for the answers is `message`.
 */
function funnelFields(b: Record<string, unknown>, timezone: string) {
  const launch_timeline = pick(b.launch_timeline, TIMELINES);
  const budget = pick(b.budget, BUDGETS);
  const finished = (b.step === LAST_STEP && !!budget) || isTooLate({ launch_timeline });
  const qualified = finished && !notFit({ launch_timeline, budget }).length;
  const fit = !finished ? "incomplete" : qualified ? "yes" : "no";
  return {
    form_name: "MVP form (/mvp)",
    // The answers one by one, for contact fields and tags. The leads API ignores fields it doesn't know yet;
    // until it reads these, `message` is the only place they show.
    stage: pick(b.stage, STAGES),
    launch_timeline,
    budget,
    last_step: Number(b.step) || undefined,
    fit,
    tags: ["web-qualified"], // only people who are a fit are sent on
    phone: clip(b.phone, 40).replace(/[^\d+]/g, ""),
    timezone, // for the contact's time zone in GHL; `message` shows it until the leads API reads this
    message: [qualified && "Fit: qualified", answersText(b), timezone && `Time zone: ${timezone}`]
      .filter(Boolean)
      .join("\n"),
    // Once per person: `counted` says this browser already sent a Lead for the same email or phone
    event_id: qualified && b.counted !== true ? clip(b.event_id, 100) : "",
  };
}

export async function POST(req: NextRequest) {
  const no = refuse(req);
  if (no) return NextResponse.json({ ok: false, error: no.error }, { status: no.status });

  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  if (clip(b._honey, 200)) return NextResponse.json({ ok: true }); // a bot filled the hidden field

  const email = clip(b.email, 200);
  if (!email) return NextResponse.json({ ok: false, error: "email_required" }, { status: 400 });
  const funnel = b.form === "mvp";
  if (funnel && !isEmail(email))
    return NextResponse.json({ ok: false, error: "email_invalid" }, { status: 400 });
  const [first, ...rest] = clip(b.name, 160).split(/\s+/);

  const test = testing(req, b);
  const mvp = funnel ? funnelFields(b, ipZone(req)) : undefined;
  const entry = {
    type: "entry" as const,
    lead_id: clip(b.lead_id, 100) || randomUUID(), // the pricing form has no id of its own
    form: funnel ? ("mvp" as const) : ("pricing" as const),
    fit: mvp ? (mvp.fit as "yes" | "no" | "incomplete") : ("unrated" as const),
    reasons: mvp?.fit === "no" ? notFit(mvp) : [],
    is_test: !!test.test,
    name: clip(b.name, 160),
    email,
    phone: mvp?.phone,
    stage: mvp ? mvp.stage : clip(b.stage, 120),
    launch_timeline: mvp?.launch_timeline,
    budget: mvp?.budget,
    idea: funnel ? "" : clip(b.idea, 1800),
    last_step: mvp?.last_step,
    page_url: clip(b.page_url, 500),
    utm: b.utm,
    utm_first: b.utm_first,
  };
  if (mvp && mvp.fit !== "yes") {
    toDashboard({ ...entry, crm: "not_sent" });
    return NextResponse.json({ ok: true });
  }
  const body = {
    email,
    first_name: (first || "").slice(0, 80),
    last_name: rest.join(" ").slice(0, 80),
    form_name: "Get pricing form",
    message: [clip(b.stage, 120) && `Stage: ${clip(b.stage, 120)}`, clip(b.idea, 1800)].filter(Boolean).join("\n\n"),
    page_url: clip(b.page_url, 500),
    ...visitor(req, b),
    ...mvp,
    ...(mvp && test.test ? { tags: [...mvp.tags, "web-test"] } : {}),
    ...test,
  };

  try {
    let res = await leadsApi("/lead", body);
    // The CRM failed or timed out: the leads API asks for one more try after a pause
    if (funnel && res.status === 502) {
      await pause(2000);
      res = await leadsApi("/lead", body);
    }
    if (funnel && !res.ok) console.error(`MVP form: step ${b.step} not saved (${res.status})`);
    const json = await res.json().catch(() => ({}));
    toDashboard({ ...entry, crm: json.ok ? "saved" : "failed" });
    // The id the server reported, for the browser's copy of the same Lead. No id (a test, or a person Meta already
    // has a Lead for, from any device or an instant form): the browser stays quiet too
    const event_id = json.ok && mvp?.event_id && !test.test && !alreadyReported(json) ? json.event_id || mvp.event_id : undefined;
    return NextResponse.json({ ok: !!json.ok, error: json.error, event_id }, { status: res.status });
  } catch {
    toDashboard({ ...entry, crm: "failed" });
    return NextResponse.json({ ok: false, error: "upstream_failed" }, { status: 502 });
  }
}
