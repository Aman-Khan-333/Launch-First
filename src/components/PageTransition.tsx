"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// Moving between pages: the loading screen's six green columns rise over the old page, the new page swaps in
// behind them, then they lift away and the new page's own animations start ("page:enter").
// Column timings are set inline here; the keyframes are in pages.css (cover) and globals.css (exit).
const COLUMNS = 6;
const COVER = { column: 320, stagger: 28 };
const EXIT = { column: 480, stagger: 38 };
const total = (t: typeof COVER) => t.column + t.stagger * (COLUMNS - 1);
/** Lift the columns anyway if the next page still hasn't arrived after this long. */
const GIVE_UP_MS = 8000;

type Phase = "idle" | "cover" | "exit";

/** The page a click should move to, or null when the browser or another script should handle the click. */
function nextPage(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
  if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return null;
  const url = new URL(a.href);
  if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return null;
  return url.pathname + url.search + url.hash;
}

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const busy = useRef(false);
  const timers = useRef<number[]>([]);
  const firstRender = useRef(true);
  const lift = useRef(() => {});

  lift.current = () => {
    timers.current.forEach(window.clearTimeout);
    // A moment for the new page to lay out and scroll to its top behind the columns.
    timers.current = [
      window.setTimeout(() => {
        setPhase("exit");
      }, 60),
      // Start the new page's animations once the columns have begun to clear it, so they're seen.
      window.setTimeout(() => {
        document.documentElement.classList.remove("is-changing");
        window.dispatchEvent(new Event("page:enter"));
      }, 60 + 220),
      window.setTimeout(() => {
        setPhase("idle");
        busy.current = false;
      }, 60 + total(EXIT)),
    ];
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = nextPage(e);
      if (!href || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault(); // next/link leaves prevented clicks alone
      if (busy.current) return;
      busy.current = true;
      router.prefetch(href);
      document.documentElement.classList.add("is-changing");
      setPhase("cover");
      timers.current = [
        window.setTimeout(() => router.push(href), total(COVER)),
        window.setTimeout(() => lift.current(), total(COVER) + GIVE_UP_MS),
      ];
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [router]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (busy.current) lift.current();
    // Back and forward buttons swap the page at once, so it only fades in.
    else if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      document.querySelector("main")?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: "ease-out" });
  }, [pathname]);

  if (phase === "idle") return null;
  const { column, stagger } = phase === "cover" ? COVER : EXIT;

  return (
    <div className={`page-cover page-cover--${phase}`} aria-hidden="true">
      {Array.from({ length: COLUMNS }, (_, i) => (
        <span
          key={i}
          className="loader__col"
          style={{
            ["--i" as string]: i,
            left: `${(i / COLUMNS) * 100}%`,
            animationDelay: `${(COLUMNS - 1 - i) * stagger}ms`, // rightmost column first, like the loading screen
            animationDuration: `${column}ms`,
          }}
        />
      ))}
    </div>
  );
}
