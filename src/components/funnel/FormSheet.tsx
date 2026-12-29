"use client";

import { useEffect, useRef, useState } from "react";
import { Cross } from "../icons";

const CLOSE_MS = 280; // matches the .fn-sheet exit in funnel.css

/** Opens the form card where the visitor is (StickyCta). */
export const OPEN_FORM = "fn:open-form";

/**
 * Holds the form card. Closed, it is simply part of the hero; opened, the very same card slides up from the bottom of
 * the screen. One card means one form: answers, saves and tracking carry on wherever it was started.
 */
export function FormSheet({ children }: { children: React.ReactNode }) {
  const slot = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<"" | "is-open" | "is-closing">("");

  useEffect(() => {
    const dialog = ref.current!;
    let timer = 0;
    const release = () => {
      document.documentElement.classList.remove("has-modal");
      window.dispatchEvent(new Event("modal:close"));
    };
    const show = () => {
      window.clearTimeout(timer);
      if (!dialog.open) {
        // The hero keeps its height while the card is away, so the page behind doesn't move
        slot.current!.style.height = `${slot.current!.offsetHeight}px`;
        dialog.showModal();
        dialog.querySelector("h2")?.focus({ preventScroll: true });
      }
      setState("is-open");
      document.documentElement.classList.add("has-modal");
      window.dispatchEvent(new Event("modal:open")); // pauses the smooth scroll
    };
    const hide = () => {
      setState("is-closing");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        dialog.close();
        slot.current!.style.height = "";
        setState("");
        release();
      }, CLOSE_MS);
    };
    const onCancel = (e: Event) => {
      e.preventDefault(); // Esc: slide away rather than vanish
      hide();
    };
    const onClick = (e: MouseEvent) => {
      if (dialog.open && (e.target === dialog || (e.target as Element).closest(".fn-sheet__close"))) hide();
    };
    window.addEventListener(OPEN_FORM, show);
    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("click", onClick);
    return () => {
      window.removeEventListener(OPEN_FORM, show);
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("click", onClick);
      window.clearTimeout(timer);
      if (dialog.open) release(); // the last answer leads straight to /thank-you
    };
  }, []);

  return (
    <div ref={slot} className="fn-slot">
      <dialog ref={ref} className={`fn-sheet ${state}`} aria-label="Book your free scope call" data-lenis-prevent>
        <button type="button" className="fn-sheet__close" aria-label="Close">
          <Cross />
        </button>
        {children}
      </dialog>
    </div>
  );
}
