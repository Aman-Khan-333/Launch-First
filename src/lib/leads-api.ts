import type { NextRequest } from "next/server";
import { isInternal } from "./pixel";

/**
 * Server only: the leads API behind /api/lead, /api/slots and /api/book. It saves leads to the CRM (GHL), lists the free
 * call times and books them. The ingest key (INGEST_KEY in Vercel's environment variables) never reaches the browser.
 */
const BASE = "https://hybrid-leads-proxy-sable.vercel.app/api";

// Only our own pages may post here (plus local development).
const ALLOWED = [/^https:\/\/(www\.)?launchfirst\.com$/, /^https:\/\/launch-first[\w-]*\.vercel\.app$/, /^http:\/\/localhost(:\d+)?$/];

export const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

/** Why a request can't go ahead, or null. */
export function refuse(req: NextRequest): { error: string; status: number } | null {
  if (!process.env.INGEST_KEY) return { error: "not_configured", status: 503 };
  if (!ALLOWED.some((r) => r.test(req.headers.get("origin") || ""))) return { error: "forbidden", status: 403 };
  return null;
}

/** A test: the visitor's tab says so (/mvp/?test=1), the email is our own or made up, or the request comes from the preview or a local copy. The leads API then saves everything, tags the contact "test" and tells Meta nothing. */
export const testing = (req: NextRequest, b: Record<string, unknown>) =>
  b.test === true || isInternal(clip(b.email, 200)) || !ALLOWED[0].test(req.headers.get("origin") || "") ? { test: true } : {};

/** Tracking only the server can see: the visitor's own IP and browser, and the Meta cookies. */
export const visitor = (req: NextRequest, b: Record<string, unknown>) => ({
  utm: b.utm && typeof b.utm === "object" ? b.utm : undefined,
  // Not in the leads API's document yet, so ignored until it reads them: the first ad, and the form's own id for this person
  utm_first: b.utm_first && typeof b.utm_first === "object" ? b.utm_first : undefined,
  // Never call this lead_id here: the leads API reads that name as a Facebook lead's id and reports a Lead to Meta
  website_lead_id: clip(b.lead_id, 100),
  fbc: req.cookies.get("_fbc")?.value || clip(b.fbc, 300),
  fbp: req.cookies.get("_fbp")?.value || "",
  client_ip: (req.headers.get("x-forwarded-for") || "").split(",")[0].trim(),
  client_user_agent: req.headers.get("user-agent") || "",
});

export const leadsApi = (path: "/lead" | "/calendar/slots" | "/book", body: unknown, ms = 15000) =>
  fetch(BASE + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-ingest-key": process.env.INGEST_KEY! },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(ms),
  });

/** Meta already has this event for this person (a repeat, another device, or an instant form first), so the browser must not send its own. */
export const alreadyReported = (json: { meta?: { reason?: string } | null }) => json.meta?.reason === "already_reported";

/** A real IANA time zone, such as "Europe/London", or nothing. */
export function zoneOf(v: unknown) {
  const zone = clip(v, 60);
  try {
    return zone && new Intl.DateTimeFormat("en-US", { timeZone: zone }) ? zone : "";
  } catch {
    return "";
  }
}

/** The visitor's time zone from their IP address (31 Dec 2026). Empty on a local copy. */
export const ipZone = (req: NextRequest) => zoneOf(req.headers.get("x-vercel-ip-timezone"));

export const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));
