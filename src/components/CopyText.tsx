"use client";

import { useState } from "react";
import { Check } from "./icons";

/** Copies a plain-text version of something on the page (the scope template), with a short "Copied" state. */
export function CopyText({ text, label = "Copy the template" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="tpl-copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          setDone(false);
        }
      }}
    >
      <span className="tpl-copy__icon" aria-hidden="true">
        <Check />
      </span>
      <span aria-live="polite">{done ? "Copied" : label}</span>
    </button>
  );
}
