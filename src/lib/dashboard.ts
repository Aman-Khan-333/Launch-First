import { createHmac, randomUUID } from "node:crypto";
import { after } from "next/server";
import { pause } from "./leads-api";

/**
 * Server only: copies form entries and booked calls to our own dashboard (the separate Launch-First-Dashboard app). It is
 * the only place that keeps people who are not a fit: they never go to the CRM, to Meta or into an email.
 *
 * It runs after the visitor has their answer, so a slow or broken dashboard never holds up a lead or a booking.
 * DASHBOARD_URL and DASHBOARD_SECRET are set in the environment; without them nothing is sent.
 */
type Message = {
  type: "entry" | "booking";
  lead_id: string;
  form: "mvp" | "pricing";
  fit: "yes" | "no" | "incomplete" | "unrated";
  email: string;
  crm: "saved" | "failed" | "not_sent";
  is_test: boolean;
  [field: string]: unknown;
};

export function toDashboard(message: Message) {
  const url = process.env.DASHBOARD_URL;
  const secret = process.env.DASHBOARD_SECRET;
  if (!url || !secret) return;
  after(async () => {
    // The same id on every try, so the dashboard counts it once
    const body = JSON.stringify({ id: randomUUID(), ...message });
    let problem = "";
    for (const wait of [0, 2000, 5000]) {
      if (wait) await pause(wait);
      const at = String(Date.now());
      try {
        const res = await fetch(`${url}/api/ingest`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-lf-timestamp": at,
            "x-lf-signature": createHmac("sha256", secret).update(`${at}.${body}`).digest("hex"),
          },
          body,
          redirect: "error",
          signal: AbortSignal.timeout(8000),
        });
        if (res.ok) return;
        problem = String(res.status);
        if (res.status < 500) break; // asking again would get the same answer
      } catch {
        problem = "no answer";
      }
    }
    console.error(`Dashboard: ${message.type} not saved (${problem})`); // never the person's details
  });
}
