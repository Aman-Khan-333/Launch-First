"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { VideoTestimonial } from "@/data/testimonials";

const SPEED = 38; // px a second
const COPIES = 3; // enough to fill a very wide screen while one set slides out

/** The clients' own logos, from their sites and app listing, shown in white. `text` sets the name beside a bare symbol. */
const LOGOS: Record<string, { src: string; h: number; text?: string; icon?: boolean }> = {
  "Nexus Innovations": { src: "n3xus.webp", h: 30, text: "Nexus", icon: true },
  "Rev Up Portal": { src: "revup.svg", h: 30, text: "Rev Up" },
  Terravive: { src: "terravive.svg", h: 24, text: "Terravive" },
  "Rush on Demand": { src: "rush-ondemand.webp", h: 38 },
  "Blake Talks Mortgage": { src: "blake-talks-mortgage.webp", h: 32 },
  "Alamo Tech": { src: "alamo-tech.webp", h: 32, text: "Alamo Tech" },
};

/**
 * Founders' quotes in one endless row that glides sideways. It waits under the mouse, and can be dragged or swiped: let
 * go and it carries on with the throw, then settles back to its own pace. Visitors who ask for less motion get a still
 * row they can drag.
 */
export function QuoteRow({ quotes }: { quotes: VideoTestimonial[] }) {
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = row.current!;
    const track = el.firstElementChild as HTMLElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0;
    let speed = 0; // now, px a second to the left; eases towards its target
    let hover = false;
    let drag: { id: number; from: number; at: number; time: number } | null = null;
    let seen = false;
    let frame = 0;
    let last = 0;

    const place = () => {
      const set = track.scrollWidth / COPIES;
      if (set) x = ((x % set) + set) % set;
      track.style.transform = `translate3d(${-x}px, 0, 0)`;
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!drag) {
        const target = hover || still ? 0 : SPEED;
        speed += (target - speed) * Math.min(1, dt * 3.5);
        x += speed * dt;
        place();
      }
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === seen) return;
      seen = e.isIntersecting;
      cancelAnimationFrame(frame);
      if (seen) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    io.observe(el);

    const down = (e: PointerEvent) => {
      if (e.button) return;
      drag = { id: e.pointerId, from: e.clientX, at: e.clientX, time: e.timeStamp };
      speed = 0;
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (Math.abs(e.clientX - drag.from) > 4 && !el.hasPointerCapture(e.pointerId)) {
        el.setPointerCapture(e.pointerId);
        el.classList.add("is-dragging");
      }
      const by = drag.at - e.clientX;
      const dt = Math.max(1, e.timeStamp - drag.time) / 1000;
      speed = speed * 0.6 + Math.max(-2200, Math.min(2200, by / dt)) * 0.4;
      x += by;
      drag.at = e.clientX;
      drag.time = e.timeStamp;
      place();
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (e.timeStamp - drag.time > 90) speed = 0; // held still before letting go: no throw
      drag = null;
      el.classList.remove("is-dragging");
    };
    const enter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hover = true;
    };
    const leave = () => {
      hover = false;
    };
    const key = (e: KeyboardEvent) => {
      const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!by) return;
      e.preventDefault();
      speed = by * 1400;
    };
    // Focus holds it still, like the mouse
    const focus = () => {
      if (el.matches(":focus-visible")) hover = true;
    };
    const on: [string, EventListener][] = [
      ["pointerdown", down as EventListener],
      ["pointermove", move as EventListener],
      ["pointerup", up as EventListener],
      ["pointercancel", up as EventListener],
      ["pointerenter", enter as EventListener],
      ["pointerleave", leave],
      ["keydown", key as EventListener],
      ["focus", focus],
      ["blur", leave],
    ];
    on.forEach(([n, f]) => el.addEventListener(n, f));
    return () => {
      on.forEach(([n, f]) => el.removeEventListener(n, f));
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="fn-row" ref={row} tabIndex={0} role="group" aria-label="Founders’ quotes. Use the arrow keys to move along.">
      <div className="fn-row__track">
        {Array.from({ length: COPIES }, (_, copy) => (
          <ul key={copy} aria-hidden={copy > 0}>
            {quotes.map((t) => {
              const cut = t.role.lastIndexOf(", ");
              const company = t.role.slice(cut + 2);
              const logo = LOGOS[company];
              return (
                <li key={t.name}>
                  <figure>
                    <blockquote>{t.quote}</blockquote>
                    <figcaption>
                      <Image src={t.thumb} alt="" width={96} height={96} sizes="96px" loading="eager" fetchPriority="low" draggable={false} />
                      <span className="fn-row__who">
                        <b>{t.name}</b>
                        {t.role.slice(0, cut)}
                      </span>
                    </figcaption>
                    <div className="fn-row__brand">
                      {logo && (
                        // eslint-disable-next-line @next/next/no-img-element -- already small, nothing to optimise
                        <img
                          className={logo.icon ? "is-icon" : undefined}
                          src={`/images/clients/${logo.src}`}
                          alt={logo.text ? "" : company}
                          height={logo.h}
                          style={{ height: logo.h }}
                          draggable={false}
                        />
                      )}
                      {logo ? logo.text : company}
                    </div>
                  </figure>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
