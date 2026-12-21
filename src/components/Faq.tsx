"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { homeFaqs } from "@/data/faqs";
import { ChevronDown } from "./icons";
import { PrimaryButton, SectionHeader } from "./ui";

/** The home page questions by default; other pages pass their own. */
export function Faq({
  items: faqs = homeFaqs,
  title = "Questions, answered",
  more = false,
}: {
  items?: { q: string; a: string }[];
  title?: string;
  /** Show the button to the full FAQ page */
  more?: boolean;
}) {
  const [open, setOpen] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  // Reserve the list's tallest state (all closed + the longest answer open) so the
  // content below never shifts when questions open or close.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      list.style.minHeight = "";
      const items = [...list.querySelectorAll<HTMLElement>(".faq__item")];
      const extra = items.map((item) => {
        const q = item.querySelector<HTMLElement>(".faq__q")!;
        const inner = item.querySelector<HTMLElement>(".faq__panel-inner")!;
        const cs = getComputedStyle(q);
        const padNow = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
        const isOpen = item.classList.contains("is-open");
        // Height an item adds when open = its answer + the extra open padding.
        return { isOpen, inner, padNow };
      });
      const closedPad = 2 * 19.67; // .faq__q closed padding (top + bottom)
      const openPad = 21.5 + 20.5; // .faq__item.is-open .faq__q padding (top + bottom)
      const deltas = extra.map((e) => e.inner.scrollHeight + (openPad - closedPad));
      const currentExtra = extra.reduce((sum, e) => sum + (e.isOpen ? e.inner.offsetHeight + (e.padNow - closedPad) : 0), 0);
      const closedHeight = list.offsetHeight - currentExtra;
      list.style.minHeight = `${closedHeight + Math.max(...deltas)}px`;
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section className="faq" id="faq">
      <SectionHeader pill="FAQs" title={title} />
      <ul className="faq__list" ref={listRef}>
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <li key={f.q} className={isOpen ? "faq__item is-open" : "faq__item"}>
              <button
                type="button"
                className="faq__q"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>
                  <span className="faq__question">{f.q}</span>
                  <span className="faq__panel" aria-hidden={!isOpen}>
                    <span className="faq__panel-inner">
                      <span className="faq__a">{f.a}</span>
                    </span>
                  </span>
                </span>
                <span className="faq__toggle">
                  <ChevronDown />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {more && (
        <div className="pg-more">
          <PrimaryButton href="/faq">See all questions</PrimaryButton>
        </div>
      )}
    </section>
  );
}
