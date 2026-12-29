import { NextRequest, NextResponse } from "next/server";
import { answersText, BUDGETS, isEmail, isTooLate, LAST_STEP, notFit, pick, TIMELINES } from "@/lib/funnel";
import { clip, leadsApi, pause, refuse, testing, visitor } from "@/lib/leads-api";

/**
 * Pricing-form leads to the CRM (GHL) through the leads API. The ingest key lives only here, on the
 * server (INGEST_KEY in Vercel's environment variables); the browser never sees it. The leads API also
 * reports the Lead to Meta, paired with the browser pixel by event_id so Meta counts it once.
 */

/**
 * The /mvp form saves after every step: step 1 creates the contact from the email alone, step 2 adds name and phone,
 * steps 3-6 the answers (matched on email). The leads API reports a Lead to Meta only when it gets an event_id, so that
 * is sent once: when a qualified visitor finishes. Its only field for the answers is `message`.
 */
function funnelFields(b: Record<string, unknown>) {
  const launch_timeline = pick(b.launch_timeline, TIMELINES);
  const budget = pick(b.budget, BUDGETS);
  const finished = (b.step === LAST_STEP && !!budget) || isTooLate({ launch_timeline });
  const reasons = notFit({ launch_timeline, budget });
  const qualified = finished && !reasons.length;
  return {
    form_name: "MVP form (/mvp)",
    phone: clip(b.phone, 40).replace(/[^\d+]/g, ""),
    message: [finished && `Fit: ${qualified ? "qualified" : `not qualified (${reasons.join(", ")})`}`, answersText(b)]
      .filter(Boolean)
      .join("\n"),
    event_id: qualified ? clip(b.event_id, 100) : "",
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

  const body = {
    email,
    first_name: (first || "").slice(0, 80),
    last_name: rest.join(" ").slice(0, 80),
    form_name: "Get pricing form",
    message: [clip(b.stage, 120) && `Stage: ${clip(b.stage, 120)}`, clip(b.idea, 1800)].filter(Boolean).join("\n\n"),
    event_id: clip(b.event_id, 100),
    page_url: clip(b.page_url, 500),
    ...visitor(req, b),
    ...(funnel ? funnelFields(b) : {}),
    ...testing(req, b),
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
    return NextResponse.json({ ok: !!json.ok, error: json.error }, { status: res.status });
  } catch {
    return NextResponse.json({ ok: false, error: "upstream_failed" }, { status: 502 });
  }
}
