"use client";

import { useEffect } from "react";
import { markBooked, sendSchedule } from "@/lib/funnel";
import { BOOKING_URL } from "../ui";

/** Reports the booking, once. If GHL's redirect opened this page inside the calendar's frame, moves it to the full window. */
export function Booked() {
  useEffect(() => {
    if (window.top && window.top !== window) {
      markBooked();
      window.top.location.href = window.location.pathname;
      return;
    }
    return sendSchedule(new URL(BOOKING_URL).origin);
  }, []);
  return null;
}
