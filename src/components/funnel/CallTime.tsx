"use client";

import { useEffect, useState } from "react";
import { readCall } from "@/lib/funnel";
import { CalendarCheckIcon } from "../icons";

/** /booked: the time picked in our own calendar. Shows nothing if the call was booked another way. */
export function CallTime() {
  const [text, setText] = useState<{ day: string; time: string } | null>(null);
  useEffect(() => {
    const call = readCall();
    if (!call) return;
    const at = new Date(call.start);
    const show = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { ...o, timeZone: call.timezone }).format(at);
    setText({
      day: show({ weekday: "long", month: "long", day: "numeric" }),
      time: show({ hour: "numeric", minute: "2-digit", timeZoneName: "short" }),
    });
  }, []);
  if (!text) return null;
  return (
    <p className="fn-when">
      <CalendarCheckIcon />
      <span>
        <strong>{text.day}</strong> at {text.time}
      </span>
    </p>
  );
}
