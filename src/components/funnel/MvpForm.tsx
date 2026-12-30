"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  atMost, BUDGETS, captureClick, checkDetail as check, isQualified, isTooLate, LAST_STEP, newId, saveLast, saveSession, saveStep, STAGES, TIMELINES, trackStep, type Answers, type Step,
} from "@/lib/funnel";
import { countries, fullPhone, guessCountry, type Country } from "@/lib/phone";
import { isInternal, silenceMeta } from "@/lib/pixel";
import { ChevronRight } from "../icons";
import { FormSheet } from "./FormSheet";

const QUESTIONS = [
  { key: "stage", title: "What stage are you at?", options: STAGES },
  { key: "launch_timeline", title: "How soon do you want to launch?", options: TIMELINES },
  { key: "budget", title: "What’s your budget for this build?", options: BUDGETS },
] as const;

const FIELDS = {
  email: { step: 1, label: "Email", type: "email", placeholder: "Your email", autoComplete: "email" },
  name: { step: 2, label: "Full name", type: "text", placeholder: "Your name", autoComplete: "name" },
  phone: { step: 2, label: "Phone number", type: "tel", placeholder: "Your number", autoComplete: "tel" },
} as const;
type Field = keyof typeof FIELDS;

/** Longest anyone waits on the last save before moving on (it still finishes in the background). */
const SAVE_WAIT_MS = 4000;

/**
 * The hero card (on phones its first step is only a title, an email field and a button on a black block): email first, then name and phone, then three one-tap questions, then /thank-you.
 * `children` is the proof line at the foot of the card, the same on every step.
 */
export function MvpForm({ children }: { children?: React.ReactNode }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [who, setWho] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [answers, setAnswers] = useState<Answers>({});
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [test, setTest] = useState(false); // a visit opened with ?test=1 (layout.tsx)
  const [country, setCountry] = useState("US"); // for the phone's country code
  const [list, setList] = useState<Country[]>([]);
  const picked = useRef(false); // the visitor chose the country, so a late guess mustn't change it
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const honey = useRef("");
  const leadId = useRef("");
  // What someone has filled in so far. It stays in the browser until we know whether they are a fit. People who aren't, and
  // people who leave halfway (saved as they go, marked incomplete), only go to our own dashboard, never to the CRM (30 Dec 2026).
  const unfinished = useRef<{ step: Step; person: typeof who; answers: Answers } | null>(null);
  useEffect(() => {
    const leave = () => {
      const u = unfinished.current;
      unfinished.current = null;
      if (u) void saveStep(u.step, { ...u.person, honey: honey.current }, u.answers, leadId.current);
    };
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      leave(); // a link inside the site
    };
  }, []);

  useEffect(() => {
    captureClick();
    router.prefetch("/thank-you/");
    // The button waits for this script (sooner, the browser would post the form itself, to an error page). Keep what was typed.
    const typed = document.querySelector<HTMLInputElement>("#fn-email")?.value;
    if (typed) setWho((w) => ({ ...w, email: w.email || typed }));
    setTest(!!(window as Window & { lfTest?: boolean }).lfTest);
    setReady(true);
  }, [router]);

  // Number rules and country names, ready by the time the phone field shows; not part of the page's first load
  const prepare = useRef(false);
  const onStart = () => {
    if (prepare.current) return;
    prepare.current = true;
    countries().then(setList, () => {});
    guessCountry().then((c) => {
      if (!picked.current) setCountry(c);
    }, () => {});
  };

  // Each new question is announced, and keyboard users carry on from it (step 2 straight into the name)
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    const empty = step === 2 ? document.querySelector<HTMLInputElement>("#fn-name:placeholder-shown") : null;
    (empty ?? heading.current)?.focus({ preventScroll: true });
    // Phones: the questions are taller than the email field they replace, so bring the whole card into view
    if (window.matchMedia("(max-width: 640px)").matches) card.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [step]);

  const go = (n: Step) => {
    moved.current = true;
    setStep(n);
  };

  const fields = (Object.keys(FIELDS) as Field[]).filter((k) => FIELDS[k].step === step);

  const onDetails = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step > 2) return;
    honey.current ||= String(new FormData(e.currentTarget).get("_honey") ?? "");
    const person = { name: who.name.trim(), email: who.email.trim(), phone: who.phone.trim() };
    const next: typeof errors = Object.fromEntries(fields.map((k) => [k, check[k](person[k])]));
    if (step === 2 && !next.phone) {
      const full = await fullPhone(person.phone, country);
      if (full) {
        person.phone = full.phone;
        setCountry(full.country);
        picked.current = true;
      } else next.phone = "That number doesn’t fit the country code. Please check both.";
    }
    setErrors(next);
    const wrong = fields.find((k) => next[k]);
    if (wrong) {
      document.getElementById(`fn-${wrong}`)?.focus();
      return;
    }
    onStart(); // when the browser filled the email in by itself
    leadId.current ||= newId();
    setWho(person);
    unfinished.current = { step, person, answers };
    trackStep(step);
    go((step + 1) as Step);
  };

  const onAnswer = async (value: string) => {
    if (busy || step < 3) return;
    const next = { ...answers, [QUESTIONS[step - 3].key]: value };
    setAnswers(next);
    // Launching too far away: done here, the budget would change nothing
    if (step < LAST_STEP && !isTooLate(next)) {
      unfinished.current = { step, person: who, answers: next };
      trackStep(step);
      go((step + 1) as Step);
      return;
    }
    trackStep(step);
    setBusy(true);
    unfinished.current = null;
    const qualified = isQualified(next);
    silenceMeta(!qualified); // no Meta events for someone who is not a fit
    saveSession({ ...who, qualified, leadId: leadId.current, answers: next, country, internal: isInternal(who.email) });
    if (qualified) await atMost(SAVE_WAIT_MS, saveLast(step, { ...who, honey: honey.current }, next, leadId.current));
    else void saveStep(step, { ...who, honey: honey.current }, next, leadId.current); // our dashboard only (/api/lead)
    router.push(`/thank-you/?fit=${qualified ? 1 : 0}`);
  };

  const question = step > 2 ? QUESTIONS[step - 3] : null;

  const back = (
    <button
      type="button"
      className="fn-step__back"
      aria-label="Back"
      disabled={busy}
      onClick={() => go((step - 1) as Step)}
    >
      <ChevronRight />
    </button>
  );
  const count = (
    <div className="fn-step__top">
      <span>
        Step {step} of {LAST_STEP}
      </span>
    </div>
  );

  return (
    <FormSheet>
      {test && <p className="fn-test">Test mode: nothing goes to Meta or Google</p>}
      <div className={`fn-card${step === 1 ? " fn-card--start" : ""}`} id="start" ref={card}>
        <div className="fn-card__body">
          {question ? (
            <div className="fn-step" key={step} aria-busy={busy}>
              {count}
              <h2 className="fn-card__question" ref={heading} tabIndex={-1}>
                {question.title}
              </h2>
              <ul className="fn-options">
                {question.options.map((o) => (
                  <li key={o}>
                    <button
                      type="button"
                      className="fn-option"
                      aria-pressed={answers[question.key] === o}
                      disabled={busy}
                      onClick={() => onAnswer(o)}
                    >
                      {o}
                      <span className="fn-option__go">
                        <ChevronRight />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              {/* A tap on an answer moves on by itself, so there is only a way back */}
              <div className="fn-step__nav">
                {back}
                <span className="fn-step__wait" role="status">
                  {busy && "One moment…"}
                </span>
              </div>
            </div>
          ) : (
            // method="post": if someone submits before the page's script has loaded, their details never land in the address
            <form className="fn-step" key={step} method="post" noValidate onSubmit={onDetails}>
              {step > 1 && count}
              {step === 1 ? (
                <>
                  <h2 className="fn-card__title" ref={heading} tabIndex={-1}>
                    Book your <b>free</b> MVP call
                  </h2>
                  <p className="fn-card__sub">NDA first. No pressure, no commitment.</p>
                </>
              ) : (
                <h2 className="fn-card__question" ref={heading} tabIndex={-1}>
                  Where can we reach you?
                </h2>
              )}
              <input type="text" name="_honey" className="form__honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              {fields.map((k) => (
                <div className={`field${k === "phone" ? " field--phone" : ""}`} key={k}>
                  <label className={step === 1 ? "fn-hidden" : "field__label"} htmlFor={`fn-${k}`}>
                    {FIELDS[k].label}*
                  </label>
                  {k === "phone" && (
                    <span className="fn-dial">
                      <span aria-hidden="true">
                        {country} {list.find((c) => c.code === country)?.dial ?? (country === "US" && "+1")}
                        <ChevronRight />
                      </span>
                      <select
                        aria-label="Country code"
                        autoComplete="off"
                        value={country}
                        onChange={(e) => {
                          picked.current = true;
                          setCountry(e.target.value);
                          setErrors({ ...errors, phone: undefined });
                        }}
                      >
                        {(list.length ? list : [{ code: country, name: country, dial: "" }]).map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name} {c.dial && `(${c.dial})`}
                          </option>
                        ))}
                      </select>
                    </span>
                  )}
                  <input
                    id={`fn-${k}`}
                    className="field__control"
                    name={k}
                    type={FIELDS[k].type}
                    placeholder={FIELDS[k].placeholder}
                    autoComplete={FIELDS[k].autoComplete}
                    required
                    onFocus={onStart}
                    value={who[k]}
                    aria-invalid={!!errors[k]}
                    aria-describedby={errors[k] ? `fn-${k}-error` : undefined}
                    onChange={(e) => {
                      setWho({ ...who, [k]: e.target.value });
                      if (errors[k]) setErrors({ ...errors, [k]: undefined });
                    }}
                  />
                  {errors[k] && (
                    <p className="fn-error" id={`fn-${k}-error`} role="alert">
                      {errors[k]}
                    </p>
                  )}
                </div>
              ))}
              {step === 2 && (
                <p className="fn-card__contact">
                  We may email, call, text or WhatsApp you about your project.{" "}
                  <a href="/privacy/" target="_blank">
                    Privacy policy
                  </a>
                </p>
              )}
              <div className="fn-step__nav">
                {step > 1 && back}
                <button type="submit" className="btn-primary btn-primary--form" disabled={!ready}>
                  <span className="btn-primary__icon">
                    <ChevronRight />
                  </span>
                  <span className="btn-primary__label">{step === 1 ? "Book my free call" : "Next"}</span>
                </button>
              </div>
              {step === 1 && <p className="fn-card__time">Takes 30 seconds, then pick your time.</p>}
            </form>
          )}
          {children}
        </div>
      </div>
    </FormSheet>
  );
}
