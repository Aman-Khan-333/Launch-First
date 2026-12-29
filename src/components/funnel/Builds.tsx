"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "../icons";
import { PrimaryButton } from "../ui";

/** What kind of product it is, in the words founders know, and what it does (facts from data/cases.ts). First ones show first. */
const BUILDS = [
  { name: "OYF", tag: "FinTech MVP", text: "Loans, virtual cards, bills and savings goals in one personal finance app.", image: "oyf-3up" },
  { name: "Kynos", tag: "HealthTech SaaS", text: "Daily check-ins and guided mental wellness programs that people come back to.", image: "kynos" },
  { name: "Invenci AI Gateway", tag: "AI Agent Platform", text: "One secure place for whole organizations to use GPT, Claude and Gemini.", image: "invenci-gateway" },
  { name: "Terravive", tag: "AI SaaS", text: "3D site analysis that helps landscape architects make ecologically sound decisions.", image: "terravive" },
  { name: "SafetyNexus", tag: "AI MVP", text: "An AI coach that helps child protection teams talk through difficult cases.", image: "safetynexus-v2" },
  { name: "Flightpath", tag: "Cybersecurity SaaS", text: "Turns complex security data into the few things a team should act on.", image: "flightpath", w: 848 },
  { name: "Fade", tag: "Marketplace MVP", text: "Customers find and book barbers nearby. Providers run it all from the web.", image: "fade-web" },
  { name: "Data Capture", tag: "PropTech SaaS", text: "Every building component captured, reviewed and reported on, across sites.", image: "data-capture" },
  { name: "Prime Roster", tag: "HR Tech SaaS", text: "Every candidate, pipeline and interview in one clear view for recruiters.", image: "prime-roaster" },
  { name: "Beneficiary Platform", tag: "InsurTech MVP", text: "Insurance beneficiary records, documents and reviews, handled securely.", image: "beneficiary" },
  { name: "Championship Life AI", tag: "AI Coaching MVP", text: "Guided growth paths, levels and an AI companion for personal development.", image: "championship-life" },
  { name: "Wedding Realm", tag: "Wedding Marketplace", text: "Couples plan their big day and connect with vendors in one place.", image: "wedding-realm-card-v2", w: 1440, h: 972 },
];
const STEP = 4;

/** Four builds at a time. Once all are out, the button makes way for the call to action. */
export function Builds() {
  const [shown, setShown] = useState(STEP);
  const list = useRef<HTMLUListElement>(null);

  // Keyboard and screen reader users carry on from the first new build
  useEffect(() => {
    if (shown > STEP) (list.current?.children[shown - STEP] as HTMLElement | undefined)?.focus({ preventScroll: true });
  }, [shown]);

  return (
    <>
      <ul className="cases__grid fn-builds__grid" ref={list}>
        {BUILDS.slice(0, shown).map((b, i) => (
          <li
            key={b.name}
            className={`fn-build${i < STEP ? " case" : " is-new"}`}
            style={{ animationDelay: `${(i % STEP) * 90}ms` }}
            tabIndex={i < STEP ? undefined : -1}
          >
            <div className="fn-build__shot">
              <Image
                src={`/images/hero/${b.image}.png`}
                alt={`${b.name} product screenshot`}
                width={b.w ?? 850}
                height={b.h ?? 844}
                sizes="(max-width: 640px) 100vw, 660px"
              />
            </div>
            <div className="fn-build__text">
              <span className="fn-build__tag">{b.tag}</span>
              <h3>{b.name}</h3>
              <p>{b.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="fn-builds__more">
        {shown < BUILDS.length ? (
          <button type="button" className="fn-more" onClick={() => setShown(shown + STEP)}>
            Load more
            <ChevronDown />
          </button>
        ) : (
          <>
            <p>Yours could be next.</p>
            <PrimaryButton href="#start">Get my fixed-price plan</PrimaryButton>
          </>
        )}
      </div>
    </>
  );
}
