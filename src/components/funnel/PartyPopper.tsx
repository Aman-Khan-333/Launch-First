"use client";

import { useEffect } from "react";

const COLOURS = ["#97fc57", "#97fc57", "#d6ffbd", "#ffffff", "#ffd84d", "#4fd1ff", "#ff7ab8"];
const PIECES = 84;
const FRAMES = 26;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** One piece: blasted out of the number, slowed by the air, then falling; it spins and flickers all the way down. */
function throwPiece(layer: HTMLElement, x: number, y: number, left: number, right: number) {
  const el = document.createElement("i");
  const long = Math.random() < 0.35;
  const size = rand(5, 9);
  el.style.cssText = `left:${x}px;top:${y}px;width:${long ? size * 0.5 : size}px;height:${long ? size * 2 : size * 0.7}px;background:${COLOURS[Math.floor(rand(0, COLOURS.length))]};border-radius:${Math.random() < 0.25 ? "50%" : "1.5px"}`;
  layer.append(el);
  const across = rand(-left, right);
  const up = rand(90, 400);
  const fall = rand(230, 420);
  const spin = rand(2, 5) * 180;
  const turn = rand(-220, 220);
  const beat = Math.floor(rand(2, 4)); // how many frames between flickers
  const frames = Array.from({ length: FRAMES + 1 }, (_, i) => {
    const t = i / FRAMES;
    const out = 1 - (1 - t) ** 3;
    const dy = -up * (1 - (1 - Math.min(1, t * 1.7)) ** 3) + fall * Math.max(0, t - 0.22) ** 1.6 * 1.6;
    return {
      transform: `translate(${across * out + Math.sin(t * 9 + turn) * 9 * t}px, ${dy}px) rotate(${turn * t}deg) rotateX(${spin * t}deg)`,
      opacity: t > 0.8 ? (1 - t) * 5 : i > 3 && i % beat === 0 ? 0.25 : 1,
    };
  });
  return el.animate(frames, { duration: rand(1700, 2700), delay: 100 + rand(0, 90), fill: "both" });
}

/**
 * Launch day on the 14-day timeline: when the line reaches the last step (ProcessTimeline.tsx sets .is-launched), its
 * number goes off like a party popper, in time with the punch in funnel.css. Nothing is left on the page afterwards; it
 * plays again if the step is reached again.
 */
export function PartyPopper() {
  useEffect(() => {
    const section = document.querySelector<HTMLElement>("#process");
    const step = section?.querySelector<HTMLElement>(".step--launch .step__num");
    if (!section || !step || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let layer: HTMLElement | null = null;
    let launched = section.classList.contains("is-launched");

    const fire = () => {
      if (layer) return;
      const box = section.getBoundingClientRect();
      const at = step.getBoundingClientRect();
      const mine = document.createElement("div");
      layer = mine;
      mine.className = "fn-pop";
      mine.setAttribute("aria-hidden", "true");
      section.append(mine);
      const x = at.left + at.width / 2 - box.left;
      const y = at.top + at.height / 2 - box.top;
      // As far as there is room, further to the right where the words are
      const left = Math.min(260, x * 0.9);
      const right = Math.min(620, (box.width - x) * 0.92);
      const all = Array.from({ length: PIECES }, () => throwPiece(mine, x, y, left, right));
      Promise.allSettled(all.map((a) => a.finished)).then(() => {
        mine.remove();
        if (layer === mine) layer = null;
      });
    };

    const watch = new MutationObserver(() => {
      const now = section.classList.contains("is-launched");
      if (now && !launched) fire();
      launched = now;
    });
    watch.observe(section, { attributes: true, attributeFilter: ["class"] });
    return () => {
      watch.disconnect();
      layer?.remove();
    };
  }, []);
  return null;
}
