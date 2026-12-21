"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { whenPageShows } from "@/lib/page-shows";
import { FIRST_SCREEN } from "./ScrollReveal";

/** Headings that reveal word by word. Headings on the first screen are left out on purpose (FIRST_SCREEN in
    ScrollReveal: hiding them until the loader lifts would make the headline paint late and hurt LCP). */
const HEADINGS =
  "h1.h1, h2.h2, .vids__cta-title, .pg-head__title, .legal__title, .cs2-intro__title, .cs2-head__title";

/** Seconds between one word and the next. */
const WORD_STAGGER = 0.07;

/** Wrap every word inside `el` in a span, keeping spaces, line breaks and inline elements where they are. */
function splitWords(el: HTMLElement) {
  let i = 0;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  for (const node of texts) {
    const parts = (node.textContent ?? "").split(/(\s+)/);
    if (parts.every((p) => !p.trim())) continue;
    const frag = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      if (!part.trim()) {
        frag.appendChild(document.createTextNode(part));
        continue;
      }
      const span = document.createElement("span");
      span.className = "word";
      span.style.setProperty("--i", String(i++));
      span.textContent = part;
      frag.appendChild(span);
    }
    node.replaceWith(frag);
  }
}

/**
 * Word by word: when a heading scrolls into view its words fade and rise into place,
 * one after another (styles in globals.css). Runs on every page; skipped for reduced-motion users.
 */
export function HeadingWords() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const headings = Array.from(document.querySelectorAll<HTMLElement>(HEADINGS)).filter(
      (h) => !h.closest(FIRST_SCREEN) && !h.dataset.words,
    );
    headings.forEach((h) => {
      splitWords(h);
      h.dataset.words = "1";
      h.style.setProperty("--word-stagger", `${WORD_STAGGER}s`);
      h.classList.add("words");
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("words-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.2 },
    );
    const stopWaiting = whenPageShows(() => headings.forEach((h) => io.observe(h)));
    // Tell LeadFit the headings changed shape, so it re-measures body widths
    window.dispatchEvent(new Event("resize"));
    return () => {
      stopWaiting();
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
