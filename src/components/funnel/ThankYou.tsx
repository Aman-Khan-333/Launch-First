"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { calendarUrl, markBooked, readSession, sendLead, trackStep, type Session } from "@/lib/funnel";
import { BOOKING_URL, PrimaryButton } from "../ui";
import { Calendar } from "./Calendar";
import { OneFounder } from "./FounderVideo";
import { Ticks } from "./FunnelParts";

const CALENDAR_ORIGIN = new URL(BOOKING_URL).origin;

/**
 * ?fit=1 shows the calendar, but only to someone who qualified in this session. Everyone else gets the note.
 * If our own calendar can't load its times, GHL's widget takes its place (`backup`).
 */
export function ThankYou() {
  const router = useRouter();
  const fit = useSearchParams().get("fit");
  const [session, setSession] = useState<Session | null>(null);
  const [backup, setBackup] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = readSession();
    const qualified = fit === "1" && !!saved?.qualified;
    setSession(qualified ? saved : null);
    setReady(true);
    if (qualified) return sendLead(saved!.leadId);
  }, [fit]);

  const useBackup = useCallback(() => setBackup(calendarUrl(BOOKING_URL)), []);

  // GHL's widget tells the page when a booking has gone through (never when it merely loads).
  useEffect(() => {
    if (!backup) return;
    let done = false;
    const onMessage = (e: MessageEvent) => {
      if (done || e.origin !== CALENDAR_ORIGIN || !Array.isArray(e.data) || e.data[0] !== "msgsndr-booking-complete") return;
      done = true;
      markBooked();
      router.push("/booked/");
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [backup, router]);

  if (!ready) return <div className="fn-simple__body" />;

  if (!session)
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
        {/* Something to do next. Same tab on purpose: a new one would forget that Meta must hear nothing (silenceMeta) */}
        <section className="fn-stories fn-meanwhile">
          <h2>While you wait, meet a founder we built for</h2>
          <OneFounder />
          <PrimaryButton href="/blog/mvp-development-process/">How an MVP gets built</PrimaryButton>
        </section>
      </div>
    );

  return (
    <div className="fn-simple__body fn-simple__body--calendar container">
      <h1 className="h1">
        You’re in. <span className="fn-mark">Pick your call time.</span>
      </h1>
      <p className="lead">Choose a day and a time that suits you. It’s free.</p>
      {backup ? (
        <div className="fn-calendar">
          {!loaded && <p role="status">Loading the calendar…</p>}
          <iframe src={backup} title="Pick a time for your scope call" onLoad={() => { setLoaded(true); trackStep("calendar"); }} />
        </div>
      ) : (
        <Calendar session={session} onDown={useBackup} />
      )}
    </div>
  );
}
