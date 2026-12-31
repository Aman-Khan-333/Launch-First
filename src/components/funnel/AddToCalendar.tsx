"use client";

import { useEffect, useRef, useState } from "react";
import type { calendarLinks } from "@/lib/funnel";

const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
/** A white tile with the letters cut out in the menu's black. */
const tile = (letters: string, size: number) => (
  <>
    <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="currentColor" />
    <text x="12" y="12.5" fill="#0b0d0a" fontSize={size} fontWeight="800" textAnchor="middle" dominantBaseline="central">
      {letters}
    </text>
  </>
);
const calendar = <path {...line} d="M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5zM4 10h16M8 3v4M16 3v4" />;
const icons = {
  Google: tile("31", 10),
  Apple: (
    <path
      fill="currentColor"
      transform="translate(1.8 1.4) scale(.85)"
      d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
    />
  ),
  Outlook: tile("O", 15),
  "Office 365": <path fill="currentColor" d="M3.5 18V6.2L14 2.2l6.5 2v15.6L14 21.8 3.5 18l10.5 1.4V5.2L7.2 6.8v9.7z" />,
  Yahoo: tile("y!", 12),
  "Download ICS": <path {...line} d="M12 4v10.5m0 0 4-4m-4 4-4-4M4.5 15.5v3A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5v-3" />,
};
const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

/** One button that opens a list of calendars. Apple and "Download ICS" are the same file. */
export function AddToCalendar({ links }: { links: ReturnType<typeof calendarLinks> }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const list: [keyof typeof icons, string][] = [
    ["Google", links.google],
    ["Apple", links.file],
    ["Outlook", links.outlook],
    ["Office 365", links.office],
    ["Yahoo", links.yahoo],
    ["Download ICS", links.file],
  ];
  return (
    <div className="fn-add" ref={box}>
      <button ref={button} type="button" aria-expanded={open} aria-controls="fn-add-list" onClick={() => setOpen(!open)}>
        <Icon>{calendar}</Icon>
        Add to Calendar
      </button>
      <ul id="fn-add-list" hidden={!open}>
        {list.map(([name, href]) => (
          <li key={name}>
            <a href={href} {...(href === links.file ? {} : { target: "_blank", rel: "noopener noreferrer" })} onClick={() => setOpen(false)}>
              <Icon>{icons[name]}</Icon>
              {name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
