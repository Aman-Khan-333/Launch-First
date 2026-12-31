"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { bookCall, CALL_MINUTES, checkDetail, markBooked, saveCall, saveSession, trackStep, type Session } from "@/lib/funnel";
import { fullPhone } from "@/lib/phone";
import { isInternal } from "@/lib/pixel";
import { CalendarCheckIcon, Check, ChevronRight, ClockIcon, GoogleMeetLogo } from "../icons";

type Slots = Record<string, string[]>; // "2026-12-30" -> the day's start times, exactly as the leads API sent them
type Field = "name" | "email" | "phone";

const BLOCK = 31; // the leads API lists up to 31 days per request
const BLOCKS = 3; // how far ahead a visitor can look: about three months
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const FIELDS: { id: Field; label: string; type: string; autoComplete: string }[] = [
  { id: "name", label: "Full name", type: "text", autoComplete: "name" },
  { id: "email", label: "Email", type: "email", autoComplete: "email" },
  { id: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
];

// Days are plain "YYYY-MM-DD" text, worked out in UTC so the visitor's own clock can't move them.
const utc = (day: string) => new Date(`${day}T00:00:00Z`);
const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (day: string, n: number) => iso(new Date(utc(day).getTime() + n * 86_400_000));
const daysBetween = (a: string, b: string) => Math.round((utc(b).getTime() - utc(a).getTime()) / 86_400_000);
const addMonths = (month: string, n: number) => {
  const d = utc(`${month}-01`);
  d.setUTCMonth(d.getUTCMonth() + n);
  return iso(d).slice(0, 7);
};
const todayIn = (timeZone: string) => new Intl.DateTimeFormat("en-CA", { timeZone }).format(new Date());
const dayText = (day: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { ...o, timeZone: "UTC" }).format(utc(day));
const longDay = (day: string) => dayText(day, { weekday: "long", month: "long", day: "numeric" });
const timeText = (at: string | number, timeZone: string) =>
  new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" }).format(new Date(at));
const hourIn = (at: string, timeZone: string) =>
  Number(new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", hourCycle: "h23" }).format(new Date(at)));
const zoneText = (zone: string) => zone.replace(/_/g, " ").replace(/\//g, " / ");

/** The weeks a month's page shows, Sunday to Saturday. */
function weeksOf(month: string) {
  const first = `${month}-01`;
  const start = addDays(first, -utc(first).getUTCDay());
  const weeks: string[][] = [];
  for (let day = start; day < `${addMonths(month, 1)}-01`; day = addDays(day, 7))
    weeks.push(Array.from({ length: 7 }, (_, i) => addDays(day, i)));
  return weeks;
}

const deviceZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone || "America/New_York";

/** The time zone of the visitor's IP address; the device's own when that isn't known or takes too long. */
async function findZone() {
  try {
    const { timezone } = await (await fetch("/api/timezone/", { signal: AbortSignal.timeout(2500) })).json();
    if (timezone && new Intl.DateTimeFormat("en-US", { timeZone: timezone })) return timezone as string;
  } catch {}
  return deviceZone();
}

async function loadBlock(from: string, timezone: string, fresh: boolean): Promise<Slots> {
  const res = await fetch("/api/slots/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ start_date: from, end_date: addDays(from, BLOCK - 1), timezone, fresh }),
  });
  const json = await res.json();
  if (!json.ok) throw new Error(json.error);
  return json.slots;
}

/**
 * Our own booking calendar: a day and a time, then the visitor's details, already filled in from the form. Times come from
 * GHL and the booking is made there (/api/slots, /api/book). `onDown` runs when the times can't be loaded at all.
 */
export function Calendar({ session, onDown }: { session: Session; onDown: () => void }) {
  const router = useRouter();
  const [zone, setZone] = useState(deviceZone);
  const [zones, setZones] = useState<string[]>([]);
  const [today, setToday] = useState(() => todayIn(zone));
  const [month, setMonth] = useState(() => today.slice(0, 7));
  const [slots, setSlots] = useState<Slots>({});
  const [blocks, setBlocks] = useState(0); // blocks of days loaded so far
  const [loading, setLoading] = useState(true);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [who, setWho] = useState({ name: session.name, email: session.email, phone: session.phone });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [unsure, setUnsure] = useState(false);
  const run = useRef(0); // the newest load wins
  const panel = useRef<HTMLDivElement>(null);
  const times = useRef<HTMLDivElement>(null);

  /** Loads the first `count` blocks, and picks the first free day of `at` (or of the calendar, when `at` is empty). */
  const load = useCallback(
    async (timezone: string, count: number, at: string, fresh = false) => {
      const id = ++run.current;
      const from = todayIn(timezone);
      setLoading(true);
      try {
        const parts = await Promise.all(
          Array.from({ length: count }, (_, i) => loadBlock(addDays(from, i * BLOCK), timezone, fresh)),
        );
        if (id !== run.current) return;
        const all: Slots = Object.assign({}, ...parts);
        const free = Object.keys(all).filter((d) => all[d].length).sort();
        const pick = free.find((d) => (at.length === 10 ? d === at : d.startsWith(at))) ?? (at.length === 7 ? null : free[0]) ?? null;
        setToday(from);
        setSlots(all);
        setBlocks(count);
        setDay(pick);
        setMonth(pick?.slice(0, 7) ?? (at.slice(0, 7) || from.slice(0, 7)));
        setLoading(false);
        trackStep("calendar");
      } catch {
        if (id === run.current) onDown();
      }
    },
    [onDown],
  );

  useEffect(() => {
    let gone = false;
    void findZone().then((found) => {
      if (gone || run.current) return; // left, or already picked one
      setZone(found);
      void load(found, 1, "");
    });
    setZones(Intl.supportedValuesOf?.("timeZone") ?? []);
    return () => {
      gone = true;
    };
  }, [load]);

  const lastMonth = addDays(today, BLOCK * BLOCKS - 1).slice(0, 7);
  const weeks = weeksOf(month);
  const free = Object.keys(slots).filter((d) => slots[d].length).sort();

  function showMonth(next: string) {
    setNote("");
    setMonth(next);
    const end = weeksOf(next).at(-1)![6];
    const need = Math.min(BLOCKS, Math.ceil((daysBetween(today, end) + 1) / BLOCK));
    if (need > blocks) void load(zone, need, next);
    else setDay(free.find((d) => d.startsWith(next)) ?? null);
  }

  function pickDay(next: string) {
    setNote("");
    setDay(next);
    // Phones: the times are under the month, so bring them into view
    if (window.matchMedia("(max-width: 760px)").matches)
      requestAnimationFrame(() => times.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }

  function changeZone(next: string) {
    setZone(next);
    if (slot) setDay(new Intl.DateTimeFormat("en-CA", { timeZone: next }).format(new Date(slot)));
    void load(next, Math.max(1, blocks), "");
  }

  const toPanel = () =>
    requestAnimationFrame(() => {
      panel.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

  function pickTime(at: string) {
    setNote("");
    setSlot(at);
    toPanel();
  }

  function back() {
    setNote("");
    setSlot(null);
    toPanel();
  }

  async function confirm(e: React.FormEvent) {
    e.preventDefault();
    if (busy || !slot) return;
    const clean = { name: who.name.trim(), email: who.email.trim(), phone: who.phone.trim() };
    const wrong: Partial<Record<Field, string>> = {};
    for (const f of FIELDS) {
      const error = checkDetail[f.id](clean[f.id]);
      if (error) wrong[f.id] = error;
    }
    setBusy(true); // a second press can't slip in while the number is checked
    const full = wrong.phone ? null : await fullPhone(clean.phone, session.country ?? "US");
    if (full) clean.phone = full.phone;
    else wrong.phone ??= "That number doesn’t look right. Please start with + and your country code.";
    setErrors(wrong);
    const first = FIELDS.find((f) => wrong[f.id]);
    if (first) {
      setBusy(false);
      return void setTimeout(() => document.getElementById(`cal-${first.id}`)?.focus()); // once the field is enabled again
    }

    setNote("");
    const now = { ...session, ...clean, internal: isInternal(clean.email) };
    const res = await bookCall(slot, zone, now, session.email);
    // "duplicate_booking": an earlier press already booked this time
    if (res.ok || res.error === "duplicate_booking") {
      saveCall({ start: slot, timezone: zone });
      saveSession(now); // Schedule is about the details on the booking
      // The server's own id, on a repeat too, so Meta counts one Schedule. Without it the server's report stands alone
      if (res.event_id) markBooked(res.event_id);
      router.push("/booked/");
      return;
    }
    setBusy(false);
    if (res.error === "booking_unconfirmed") return setUnsure(true);
    if (res.error === "slot_unavailable") {
      const was = day ?? "";
      setSlot(null);
      setNote("Sorry, someone just took that time. Please pick another one.");
      toPanel();
      return void load(zone, Math.max(1, blocks), was, true);
    }
    setNote(
      res.error === "network"
        ? "We couldn’t reach our calendar. Please check your internet and press the button again."
        : "That didn’t go through, so nothing is booked yet. Please press the button again.",
    );
  }

  const slotDay = slot && new Intl.DateTimeFormat("en-CA", { timeZone: zone }).format(new Date(slot));
  const slotTime = slot && `${timeText(slot, zone)} – ${timeText(Date.parse(slot) + CALL_MINUTES * 60_000, zone)}`;
  const daySlots = day ? (slots[day] ?? []) : [];
  const groups = (
    [
      ["Morning", 0, 12],
      ["Afternoon", 12, 17],
      ["Evening", 17, 24],
    ] as const
  )
    .map(([label, from, to]) => ({ label, at: daySlots.filter((s) => hourIn(s, zone) >= from && hourIn(s, zone) < to) }))
    .filter((g) => g.at.length);

  if (unsure)
    return (
      <div className="cal cal--note" role="status">
        <CalendarCheckIcon />
        <h2>We’ve got your request.</h2>
        <p>
          You asked for {longDay(slotDay!)} at {timeText(slot!, zone)}. We’re confirming it now, so please don’t book again. Look
          out for an email from us.
        </p>
      </div>
    );

  return (
    <div className={`cal${slot ? " cal--confirm" : ""}`}>
      <aside className="cal__info">
        <div className="cal__host">
          <Image src="/images/team/kenny.jpg" alt="" width={104} height={104} sizes="52px" />
          <p>
            <strong>Free scope call</strong>
            <span>with Kenny, Launch First</span>
          </p>
        </div>
        <ul className="cal__facts">
          <li>
            <ClockIcon /> {CALL_MINUTES} minutes
          </li>
          <li>
            <GoogleMeetLogo /> Google Meet
          </li>
        </ul>
        <ul className="cal__do">
          <li>
            <Check /> Talk through your idea
          </li>
          <li>
            <Check /> Map your first version
          </li>
          <li>
            <Check /> Agree a fixed price before any code
          </li>
        </ul>
      </aside>

      <div className="cal__main" ref={panel} tabIndex={-1}>
        {note && (
          <p className="cal__alert" role="alert">
            {note}
          </p>
        )}

        {slot ? (
          <form className="cal__form" onSubmit={confirm} noValidate>
            <div className="cal__picked">
              <CalendarCheckIcon />
              <p>
                <strong>{dayText(slotDay!, { weekday: "long", month: "short", day: "numeric" })}</strong>
                <span>
                  {slotTime} <i>{zoneText(zone.split("/").at(-1)!)} time</i>
                </span>
              </p>
              <button type="button" onClick={back} disabled={busy}>
                Change
              </button>
            </div>
            <h2>Is this you?</h2>
            <p className="cal__hint">We filled this in from your form. Fix anything that’s wrong.</p>
            {FIELDS.map((f) => (
              <div key={f.id} className={`cal__field${errors[f.id] ? " is-wrong" : ""}`}>
                <label htmlFor={`cal-${f.id}`}>{f.label}</label>
                <input
                  id={`cal-${f.id}`}
                  type={f.type}
                  autoComplete={f.autoComplete}
                  value={who[f.id]}
                  disabled={busy}
                  aria-invalid={!!errors[f.id]}
                  aria-describedby={errors[f.id] ? `cal-${f.id}-error` : undefined}
                  onChange={(e) => {
                    setWho({ ...who, [f.id]: e.target.value });
                    setErrors({ ...errors, [f.id]: undefined });
                  }}
                />
                {!checkDetail[f.id](who[f.id].trim()) && <Check className="cal__ok" />}
                {errors[f.id] && (
                  <p id={`cal-${f.id}-error`} className="cal__error">
                    {errors[f.id]}
                  </p>
                )}
              </div>
            ))}
            <button type="submit" className="btn-primary btn-primary--form" disabled={busy}>
              <span className="btn-primary__icon">
                <ChevronRight />
              </span>
              <span className="btn-primary__label">{busy ? "Booking your call…" : "Confirm my call"}</span>
            </button>
          </form>
        ) : (
          <>
            <div className="cal__pick" aria-busy={loading}>
              <div className="cal__month">
                <div className="cal__bar">
                  <h2 aria-live="polite">{dayText(`${month}-01`, { month: "long", year: "numeric" })}</h2>
                  <button
                    type="button"
                    className="cal__prev"
                    aria-label="Previous month"
                    disabled={month <= today.slice(0, 7)}
                    onClick={() => showMonth(addMonths(month, -1))}
                  >
                    <ChevronRight />
                  </button>
                  <button
                    type="button"
                    aria-label="Next month"
                    disabled={month >= lastMonth}
                    onClick={() => showMonth(addMonths(month, 1))}
                  >
                    <ChevronRight />
                  </button>
                </div>
                <div className="cal__week cal__week--names" aria-hidden="true">
                  {WEEKDAYS.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
                {weeks.map((week) => (
                  <div key={week[0]} className={`cal__week${week[6] < today ? " is-past" : ""}`}>
                    {week.map((d) => {
                      const open = !!slots[d]?.length;
                      return (
                        <button
                          key={d}
                          type="button"
                          className={`cal__day${d === today ? " is-today" : ""}${d.startsWith(month) ? "" : " is-other"}`}
                          disabled={!open}
                          aria-pressed={d === day}
                          aria-label={`${longDay(d)}${open ? `, ${slots[d].length} times free` : ", no times free"}`}
                          onClick={() => pickDay(d)}
                        >
                          {Number(d.slice(8))}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="cal__times" ref={times}>
                {loading ? (
                  <div className="cal__wait" role="status">
                    <span className="sr-only">Loading free times…</span>
                    {Array.from({ length: 6 }, (_, i) => (
                      <i key={i} />
                    ))}
                  </div>
                ) : day ? (
                  <>
                    <h3>{dayText(day, { weekday: "long", month: "short", day: "numeric" })}</h3>
                    <div className="cal__list">
                      {groups.map((g) => (
                        <div key={g.label} role="group" aria-label={g.label}>
                          <h4>{g.label}</h4>
                          <div className="cal__slots">
                            {g.at.map((s) => (
                              <button key={s} type="button" onClick={() => pickTime(s)}>
                                {timeText(s, zone)}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="cal__none">
                    <p>No free times in {dayText(`${month}-01`, { month: "long" })} yet.</p>
                    {free[0] ? (
                      <button
                        type="button"
                        onClick={() => {
                          setMonth(free[0].slice(0, 7));
                          pickDay(free[0]);
                        }}
                      >
                        Go to {dayText(free[0], { weekday: "short", month: "short", day: "numeric" })}
                      </button>
                    ) : (
                      <p>New times open every day, so please check back soon.</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            <label className="cal__zone">
              <span>Times shown in</span>
              <select value={zone} onChange={(e) => changeZone(e.target.value)}>
                {(zones.includes(zone) ? zones : [zone, ...zones]).map((z) => (
                  <option key={z} value={z}>
                    {zoneText(z)}
                  </option>
                ))}
              </select>
              <span>Now {timeText(Date.now(), zone)}</span>
            </label>
          </>
        )}
      </div>
    </div>
  );
}
