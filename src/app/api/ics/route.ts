import { NextRequest } from "next/server";
import { CALL_MINUTES, CALL_NOTE, CALL_TITLE, utcStamp } from "@/lib/funnel";

/**
 * The booked call as a calendar file, for Apple Calendar and Outlook. A real address rather than a file made in the
 * browser: those don't open inside the Facebook and Instagram apps. Holds only the time, never who booked it.
 */
export function GET(req: NextRequest) {
  const start = Date.parse(req.nextUrl.searchParams.get("start") ?? "");
  if (!(Math.abs(start - Date.now()) < 400 * 86_400_000)) return new Response("Unknown time", { status: 400 });
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Launch First//Scope call//EN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:scope-call-${utcStamp(start)}@launchfirst.com`,
    `DTSTAMP:${utcStamp(Date.now())}`,
    `DTSTART:${utcStamp(start)}`,
    `DTEND:${utcStamp(start + CALL_MINUTES * 60_000)}`,
    `SUMMARY:${CALL_TITLE}`,
    `DESCRIPTION:${CALL_NOTE}`,
    "LOCATION:Google Meet",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${CALL_TITLE}`,
    "TRIGGER:-PT15M",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="launch-first-call.ics"',
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
