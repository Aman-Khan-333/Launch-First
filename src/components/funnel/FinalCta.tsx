"use client";

import { useEffect, useRef, useState } from "react";
import { Check, RocketIcon, TagIcon } from "../icons";
import { PrimaryButton } from "../ui";

const MOMENTS = [
  { icon: <RocketIcon />, title: "You’re live", text: "Open to everyone" },
  { icon: <Check />, title: "New sign-up", text: "Your first user joined" },
  { icon: <TagIcon />, title: "New order", text: "Your first customer paid" },
];

/** Closing call to action: launch day as the founder will feel it. The phone is an illustration, not a real product's numbers. */
export function FinalCta() {
  const phone = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  // The notifications land one after another, the first time the phone is on screen
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setSeen(true);
        io.disconnect();
      },
      { threshold: 0.45 },
    );
    if (phone.current) io.observe(phone.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="fn-final container">
      <div className="fn-final__box">
        <div className="fn-final__text">
          <h2 className="fn-final__title">
            Picture launch day.
            <br />
            Now let’s build it.
          </h2>
          <p>
            Your product, live, with your name on it. Start with a free scope call and one fixed price before any code. If
            we’re late, we keep building free until it’s live.
          </p>
          <PrimaryButton href="#start">Get my fixed-price plan</PrimaryButton>
        </div>
        <div className={`fn-day${seen ? " is-in" : ""}`} ref={phone} aria-hidden="true">
          <div className="fn-day__phone">
            <span className="fn-day__island" />
            <p>Launch day</p>
          </div>
          <ul>
            {MOMENTS.map((m) => (
              <li key={m.title}>
                <span>{m.icon}</span>
                <div>
                  <b>{m.title}</b>
                  {m.text}
                </div>
                <small>now</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
