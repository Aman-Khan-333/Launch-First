"use client";

import type Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Space to leave above a section when jumping to it: its CSS scroll-margin-top (Lenis ignores it). */
const marginTop = (el: HTMLElement) => parseFloat(getComputedStyle(el).scrollMarginTop) || 0;

/** Framer-style eased page scrolling (wheel/trackpad); touch keeps native scrolling. */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Phones and tablets scroll natively by touch anyway (Lenis only eases the wheel), so don't load it there:
    // less JavaScript and no animation frame running on every frame. In-page links glide with CSS instead
    // (scroll-behavior in globals.css).
    if (!window.matchMedia("(any-pointer: fine)").matches) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;
    import("lenis").then(({ default: LenisClass }) => {
      if (cancelled) return;
      cleanup = start(LenisClass);
    });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  function start(LenisClass: typeof Lenis) {
    const lenis = new LenisClass({
      duration: 0.8, // 1.2 felt like the page lagged behind the wheel
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
      smoothWheel: true,
      autoRaf: true,
    });
    lenisRef.current = lenis;

    // In-page links (#pricing, #faq…) glide to their section.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!hash) return;
      e.preventDefault();
      const target = hash === "#" ? null : document.querySelector<HTMLElement>(hash);
      lenis.scrollTo(target ?? 0, { offset: target ? -marginTop(target) : 0 });
      history.pushState(null, "", hash === "#" ? window.location.pathname : hash);
    };
    document.addEventListener("click", onClick);

    // Hold the page still behind the booking popup.
    const pause = () => lenis.stop();
    const resume = () => lenis.start();
    window.addEventListener("modal:open", pause);
    window.addEventListener("modal:close", resume);

    // Hold the page still while the loading screen is up.
    if (document.documentElement.classList.contains("is-loading")) {
      lenis.stop();
      window.addEventListener("loader:done", () => lenis.start(), { once: true });
    }

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("modal:open", pause);
      window.removeEventListener("modal:close", resume);
      lenis.destroy();
      lenisRef.current = null;
    };
  }

  // After moving to another page, start at its top, or at the linked section (e.g. /#pricing).
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const lenis = lenisRef.current;
    if (!lenis) return;
    const frame = requestAnimationFrame(() => {
      lenis.resize();
      const target = window.location.hash ? document.querySelector<HTMLElement>(window.location.hash) : null;
      lenis.scrollTo(target ?? 0, { offset: target ? -marginTop(target) : 0, immediate: true, force: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
