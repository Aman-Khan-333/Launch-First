import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { toDashboard } from "@/lib/dashboard";
import { answersText, isEmail, isPhone, pick, BUDGETS, STAGES, TIMELINES } from "@/lib/funnel";
import { alreadyReported, clip, ipZone, leadsApi, pause, refuse, testing, visitor, zoneOf } from "@/lib/leads-api";

export const maxDuration = 60;

const SLOT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

/**
 * Books a call time from /api/slots. The leads API also moves the contact to "meeting booked" and reports a Schedule to
 * Meta; the browser pixel sends the same event_id, so Meta counts it once.
 */
export async function POST(req: NextRequest) {
  const no = refuse(req);
  if (no) return NextResponse.json({ ok: false, error: no.error }, { status: no.status });

  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  const start_time = clip(b.start_time, 40);
  const email = clip(b.email, 200);
  const phone = clip(b.phone, 40);
  const form_email = isEmail(clip(b.form_email, 200)) ? clip(b.form_email, 200).toLowerCase() : "";
  const [first, ...rest] = clip(b.name, 160).split(/\s+/);
  if (!SLOT.test(start_time) || !isEmail(email) || !isPhone(phone) || !first)
    return NextResponse.json({ ok: false, error: "validation_failed" }, { status: 400 });

  const timezone = zoneOf(b.timezone) || ipZone(req); // the one the calendar showed when they booked

  const body = {
    start_time,
    timezone,
    email,
    phone: phone.replace(/[^\d+]/g, ""),
    first_name: first.slice(0, 80),
    last_name: rest.join(" ").slice(0, 80),
    notes: [answersText(b), timezone && `Time zone: ${timezone}`, form_email && form_email !== email.toLowerCase() && `Filled in the form as: ${form_email}`]
      .filter(Boolean)
      .join("\n"),
    form_email, // which lead this is, when they book with another address
    page_url: clip(b.page_url, 500),
    ...visitor(req, b),
    ...testing(req, b),
  };

  try {
    let res = await leadsApi("/book", body, 25000);
    let json = await res.json().catch(() => ({}));
    // "upstream_failed" means nothing was booked, so one more try is safe. No other error is retried.
    if (res.status === 502 && json.error === "upstream_failed") {
      await pause(2000);
      res = await leadsApi("/book", body, 25000);
      json = await res.json().catch(() => ({}));
    }
    if (json.ok)
      toDashboard({
        type: "booking",
        lead_id: clip(b.lead_id, 100) || randomUUID(),
        form: "mvp",
        fit: "yes", // only people who are a fit see the calendar
        crm: "saved",
        is_test: body.test === true,
        call_time: Number.isNaN(Date.parse(json.start_time)) ? start_time : json.start_time,
        name: clip(b.name, 160),
        email,
        form_email,
        phone: body.phone,
        stage: pick(b.stage, STAGES),
        launch_timeline: pick(b.launch_timeline, TIMELINES),
        budget: pick(b.budget, BUDGETS),
        utm: b.utm,
        utm_first: b.utm_first,
      });
    else console.error(`Calendar: not booked (${res.status} ${json.error ?? ""})`);
    // An answer we can't read may still be a booking: never invite a second one
    const error = json.ok ? undefined : json.error || (res.status >= 500 || res.ok ? "booking_unconfirmed" : "failed");
    // GHL's own id for the booking. On a duplicate it is there only when the leads API sends the first booking's id back.
    // None when Meta already has a Schedule for this person: the browser then sends nothing either
    const event_id = alreadyReported(json) ? undefined : json.event_id || (json.appointment_id && `schedule-${json.appointment_id}`);
    return NextResponse.json(
      { ok: !!json.ok, error, start_time: json.start_time, event_id },
      { status: json.ok || !res.ok ? res.status : 502 },
    );
  } catch {
    console.error("Calendar: no answer to a booking");
    return NextResponse.json({ ok: false, error: "booking_unconfirmed" }, { status: 502 });
  }
}
