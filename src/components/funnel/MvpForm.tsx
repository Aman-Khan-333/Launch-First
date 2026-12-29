"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  atMost, BUDGETS, captureClick, isQualified, LAST_STEP, newId, saveSession, saveStep, STAGES, TIMELINES, type Answers, type Step,
} from "@/lib/funnel";
import { ChevronRight } from "../icons";
import { FormSheet } from "./FormSheet";

const QUESTIONS = [
  { key: "stage", title: "What stage are you at?", options: STAGES },
  { key: "launch_timeline", title: "How soon do you want to launch?", options: TIMELINES },
  { key: "budget", title: "What’s your budget for this build?", options: BUDGETS },
] as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** 7 to 15 digits, however they are spaced; a leading + for the country code. */
const isPhone = (v: string) => /^\+?[\d\s().-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, ""));

const FIELDS = {
  email: { step: 1, label: "Email", type: "email", placeholder: "Your email", autoComplete: "email" },
  name: { step: 2, label: "Full name", type: "text", placeholder: "Your name", autoComplete: "name" },
  phone: { step: 2, label: "Phone number", type: "tel", placeholder: "+1 555 123 4567", autoComplete: "tel" },
} as const;
type Field = keyof typeof FIELDS;

const check: Record<Field, (v: string) => string | undefined> = {
  email: (v) => (EMAIL.test(v) ? undefined : "Please enter a valid email address."),
  name: (v) => (v ? undefined : "Please enter your name."),
  phone: (v) => (isPhone(v) ? undefined : "Please enter a valid phone number."),
};

/** Longest anyone waits on the last save before moving on (it still finishes in the background). */
const SAVE_WAIT_MS = 4000;

/**
 * The hero card: email first (saved at once), then name and phone, then three one-tap questions, then /thank-you.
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
  const heading = useRef<HTMLHeadingElement>(null);
  const honey = useRef("");
  const leadId = useRef("");
  // Saves go out one after another, so a later step never reaches the CRM before the contact exists
  const saves = useRef<Promise<unknown>>(Promise.resolve());

  useEffect(() => {
    captureClick();
    router.prefetch("/thank-you/");
    // OK waits for this script (sooner, the browser would post the form itself, to an error page). Keep what was typed.
    const typed = document.querySelector<HTMLInputElement>("#fn-email")?.value;
    if (typed) setWho((w) => ({ ...w, email: w.email || typed }));
    setReady(true);
  }, [router]);

  // Each new question is announced, and keyboard users carry on from it (step 2 straight into the name)
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    const empty = step === 2 ? document.querySelector<HTMLInputElement>("#fn-name:placeholder-shown") : null;
    (empty ?? heading.current)?.focus({ preventScroll: true });
  }, [step]);

  const save = (n: Step, person: typeof who, a: Answers) => {
    saves.current = saves.current.then(() => saveStep(n, { ...person, honey: honey.current }, a, leadId.current));
    return atMost(SAVE_WAIT_MS, saves.current);
  };

  const go = (n: Step) => {
    moved.current = true;
    setStep(n);
  };

  const fields = (Object.keys(FIELDS) as Field[]).filter((k) => FIELDS[k].step === step);

  const onDetails = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step > 2) return;
    honey.current ||= String(new FormData(e.currentTarget).get("_honey") ?? "");
    const person = { name: who.name.trim(), email: who.email.trim(), phone: who.phone.trim() };
    const next = Object.fromEntries(fields.map((k) => [k, check[k](person[k])]));
    setErrors(next);
    const wrong = fields.find((k) => next[k]);
    if (wrong) {
      document.getElementById(`fn-${wrong}`)?.focus();
      return;
    }
    leadId.current ||= newId();
    setWho(person);
    save(step, person, answers);
    go((step + 1) as Step);
  };

  const onAnswer = async (value: string) => {
    if (busy || step < 3) return;
    const next = { ...answers, [QUESTIONS[step - 3].key]: value };
    setAnswers(next);
    if (step < LAST_STEP) {
      save(step, who, next);
      go((step + 1) as Step);
      return;
    }
    setBusy(true);
    const qualified = isQualified(next);
    saveSession({ ...who, qualified, leadId: leadId.current });
    await save(LAST_STEP, who, next);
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
      <div className="fn-card" id="start">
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
              {/* A tap on an answer moves on by itself; OK is for someone who came back and keeps the answer they gave */}
              <div className="fn-step__nav">
                {back}
                <button
                  type="button"
                  className="btn-primary btn-primary--form"
                  disabled={busy || !answers[question.key]}
                  onClick={() => onAnswer(answers[question.key]!)}
                >
                  <span className="btn-primary__icon">
                    <ChevronRight />
                  </span>
                  <span className="btn-primary__label">{busy ? "One moment…" : "OK"}</span>
                </button>
              </div>
            </div>
          ) : (
            // method="post": if someone submits before the page's script has loaded, their details never land in the address
            <form className="fn-step" key={step} method="post" noValidate onSubmit={onDetails}>
              {step > 1 && count}
              {step === 1 ? (
                <>
                  <h2 className="fn-card__title" ref={heading} tabIndex={-1}>
                    Book Your <span>Free</span> MVP Call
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
                <div className="field" key={k}>
                  <label className={step === 1 ? "fn-hidden" : "field__label"} htmlFor={`fn-${k}`}>
                    {FIELDS[k].label}*
                  </label>
                  <input
                    id={`fn-${k}`}
                    className="field__control"
                    name={k}
                    type={FIELDS[k].type}
                    placeholder={FIELDS[k].placeholder}
                    autoComplete={FIELDS[k].autoComplete}
                    required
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
              <div className="fn-step__nav">
                {step > 1 && back}
                <button type="submit" className="btn-primary btn-primary--form" disabled={!ready}>
                  <span className="btn-primary__icon">
                    <ChevronRight />
                  </span>
                  <span className="btn-primary__label">{step === 1 ? "Book my free call" : "OK"}</span>
                </button>
              </div>
            </form>
          )}
          {children}
        </div>
      </div>
    </FormSheet>
  );
}
