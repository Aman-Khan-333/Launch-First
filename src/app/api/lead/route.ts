import { NextRequest, NextResponse } from "next/server";
import { BUDGETS, LAST_STEP, notFit, STAGES, TIMELINES } from "@/lib/funnel";

/**
 * Pricing-form leads to the CRM (GHL) through the leads API. The ingest key lives only here, on the
 * server (INGEST_KEY in Vercel's environment variables); the browser never sees it. The leads API also
 * reports the Lead to Meta, paired with the browser pixel by event_id so Meta counts it once.
 */
const LEADS_API = "https://hybrid-leads-proxy-sable.vercel.app/api/lead";

// Only our own pages may post here (plus local development).
const ALLOWED = [/^https:\/\/(www\.)?launchfirst\.com$/, /^https:\/\/launch-first[\w-]*\.vercel\.app$/, /^http:\/\/localhost(:\d+)?$/];

const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

/** One of the form's own answers, or nothing: free text never reaches the CRM fields. */
const pick = (v: unknown, options: readonly string[]) => (typeof v === "string" && options.includes(v) ? v : "");

/**
 * The /mvp form saves after every step: step 1 creates the contact from the email alone, step 2 adds name and phone,
 * steps 3-6 the answers (matched on email). The leads API reports a Lead to Meta only when it gets an event_id, so that
 * is sent once: when a qualified visitor finishes. Its only field for the answers is `message`.
 */
function funnelFields(b: Record<string, unknown>) {
  const stage = pick(b.stage, STAGES);
  const launch_timeline = pick(b.launch_timeline, TIMELINES);
  const budget = pick(b.budget, BUDGETS);
  const finished = b.step === LAST_STEP && !!budget;
  const reasons = notFit({ launch_timeline, budget });
  const qualified = finished && !reasons.length;
  return {
    form_name: "MVP form (/mvp)",
    phone: clip(b.phone, 40).replace(/[^\d+]/g, ""),
    message: [
      finished && `Fit: ${qualified ? "qualified" : `not qualified (${reasons.join(", ")})`}`,
      stage && `Stage: ${stage}`,
      launch_timeline && `Launch: ${launch_timeline}`,
      budget && `Budget: ${budget}`,
    ]
      .filter(Boolean)
      .join("\n"),
    event_id: qualified ? clip(b.event_id, 100) : "",
  };
}

export async function POST(req: NextRequest) {
  const key = process.env.INGEST_KEY;
  if (!key) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const origin = req.headers.get("origin") || "";
  if (!ALLOWED.some((r) => r.test(origin))) return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });

  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  if (clip(b._honey, 200)) return NextResponse.json({ ok: true }); // a bot filled the hidden field

  const email = clip(b.email, 200);
  if (!email) return NextResponse.json({ ok: false, error: "email_required" }, { status: 400 });
  const funnel = b.form === "mvp";
  if (funnel && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return NextResponse.json({ ok: false, error: "email_invalid" }, { status: 400 });
  const [first, ...rest] = clip(b.name, 160).split(/\s+/);
  const utm = b.utm && typeof b.utm === "object" ? b.utm : undefined;

  // Tracking only the server can see: the visitor's own IP and browser, and the Meta cookies.
  const body = {
    email,
    first_name: (first || "").slice(0, 80),
    last_name: rest.join(" ").slice(0, 80),
    form_name: "Get pricing form",
    message: [clip(b.stage, 120) && `Stage: ${clip(b.stage, 120)}`, clip(b.idea, 1800)].filter(Boolean).join("\n\n"),
    event_id: clip(b.event_id, 100),
    page_url: clip(b.page_url, 500),
    utm,
    fbc: req.cookies.get("_fbc")?.value || clip(b.fbc, 300),
    fbp: req.cookies.get("_fbp")?.value || "",
    client_ip: (req.headers.get("x-forwarded-for") || "").split(",")[0].trim(),
    client_user_agent: req.headers.get("user-agent") || "",
    ...(funnel ? funnelFields(b) : {}),
  };

  const send = () =>
    fetch(LEADS_API, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-ingest-key": key },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });

  try {
    let res = await send();
    // The CRM failed or timed out: the leads API asks for one more try after a pause
    if (funnel && res.status === 502) {
      await new Promise((done) => setTimeout(done, 2000));
      res = await send();
    }
    if (funnel && !res.ok) console.error(`MVP form: step ${b.step} not saved (${res.status})`);
    const json = await res.json().catch(() => ({}));
    return NextResponse.json({ ok: !!json.ok, error: json.error }, { status: res.status });
  } catch {
    return NextResponse.json({ ok: false, error: "upstream_failed" }, { status: 502 });
  }
}
