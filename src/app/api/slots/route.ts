import { NextRequest, NextResponse } from "next/server";
import { clip, leadsApi, refuse } from "@/lib/leads-api";

/** Free call times for the calendar on /thank-you. Kept for 30 seconds: visitors share one allowance of requests. */
const KEEP_MS = 30_000;
const kept = new Map<string, { at: number; slots: unknown }>();

const DATE = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(req: NextRequest) {
  const no = refuse(req);
  if (no) return NextResponse.json({ ok: false, error: no.error }, { status: no.status });

  const b = await req.json().catch(() => null);
  const ask = { start_date: clip(b?.start_date, 10), end_date: clip(b?.end_date, 10), timezone: clip(b?.timezone, 60) };
  if (!DATE.test(ask.start_date) || !DATE.test(ask.end_date) || !ask.timezone)
    return NextResponse.json({ ok: false, error: "validation_failed" }, { status: 400 });

  const id = Object.values(ask).join("|");
  const have = kept.get(id);
  if (have && !b.fresh && Date.now() - have.at < KEEP_MS) return NextResponse.json({ ok: true, slots: have.slots });

  try {
    const res = await leadsApi("/calendar/slots", ask);
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
      console.error(`Calendar: times not loaded (${res.status} ${json.error ?? ""})`);
      return NextResponse.json({ ok: false, error: json.error || "upstream_failed" }, { status: res.ok ? 502 : res.status });
    }
    if (kept.size > 200) kept.clear();
    kept.set(id, { at: Date.now(), slots: json.slots });
    return NextResponse.json({ ok: true, slots: json.slots });
  } catch {
    return NextResponse.json({ ok: false, error: "upstream_failed" }, { status: 502 });
  }
}
