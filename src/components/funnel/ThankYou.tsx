"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { calendarUrl, markBooked, readSession, sendLead } from "@/lib/funnel";
import { BOOKING_URL } from "../ui";
import { Ticks } from "./FunnelParts";

const CALENDAR_ORIGIN = new URL(BOOKING_URL).origin;

/** ?fit=1 shows the calendar, but only to someone who qualified in this session. Everyone else gets the note. */
export function ThankYou() {
  const router = useRouter();
  const fit = useSearchParams().get("fit");
  const [calendar, setCalendar] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const session = readSession();
    const qualified = fit === "1" && !!session?.qualified;
    setCalendar(qualified ? calendarUrl(BOOKING_URL) : null);
    setReady(true);
    if (qualified) return sendLead(session!.leadId);
  }, [fit]);

  // The calendar tells the page when a booking has gone through (never when it merely loads).
  useEffect(() => {
    if (!calendar) return;
    let done = false;
    const onMessage = (e: MessageEvent) => {
      if (done || e.origin !== CALENDAR_ORIGIN || !Array.isArray(e.data) || e.data[0] !== "msgsndr-booking-complete") return;
      done = true;
      markBooked();
      router.push("/booked/");
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [calendar, router]);

  if (!ready) return <div className="fn-simple__body" />;

  if (!calendar)
    return (
      <div className="fn-simple__body container">
        <h1 className="h1">
          Thanks. <span className="fn-mark">We’ve got your details.</span>
        </h1>
        <p className="lead">Look out for an email from us with next steps.</p>
        <Ticks
          items={[
            "We’ll review what you’re building",
            "You’ll get a short email with a plan to get there",
            "Reply to it anytime with questions",
          ]}
        />
      </div>
    );

  return (
    <div className="fn-simple__body fn-simple__body--calendar container">
      <h1 className="h1">
        You’re in. <span className="fn-mark">Pick your call time.</span>
      </h1>
      <p className="lead">30 minutes with our team. We’ll map your features and agree a fixed price before any code.</p>
      <div className="fn-calendar">
        {!loaded && <p role="status">Loading the calendar…</p>}
        <iframe src={calendar} title="Pick a time for your scope call" onLoad={() => setLoaded(true)} />
      </div>
    </div>
  );
}
