import type { NextRequest } from "next/server";
import { ipZone } from "@/lib/leads-api";

/** The visitor's time zone, for the calendar on /thank-you. Vercel works it out from the IP address. */
export function GET(req: NextRequest) {
  return Response.json({ timezone: ipZone(req) }, { headers: { "Cache-Control": "private, no-store" } });
}
