import type { NextRequest } from "next/server";

/** The visitor's country, for the phone field's country code. Vercel works it out from the connection; nothing is kept. */
export function GET(req: NextRequest) {
  const country = req.headers.get("x-vercel-ip-country") ?? "";
  return Response.json({ country: /^[A-Z]{2}$/.test(country) ? country : "" }, { headers: { "Cache-Control": "private, no-store" } });
}
