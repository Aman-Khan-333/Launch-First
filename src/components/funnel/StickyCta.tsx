"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronRight } from "../icons";
import { OPEN_FORM } from "./FormSheet";

/**
 * Phones: a bar floating at the bottom that slides the form card up right there. Hidden while the card, or another button
 * that leads to it, is on screen, so there is never more than one.
 */
export function StickyCta() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const card = document.getElementById("start");
    if (!card) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setShown(!seen.size);
    });
    [card, ...document.querySelectorAll('main a[href="#start"]:not(.fn-dock)')].forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div
      className={`fn-sticky${shown ? " is-shown" : ""}`}
      inert={!shown}
      onClickCapture={(e) => {
        // Before the smooth scroll sees it; the plain link still works until the page's script has loaded
        e.preventDefault();
        e.stopPropagation();
        window.dispatchEvent(new Event(OPEN_FORM));
      }}
    >
      <a href="#start" className="fn-dock">
        <span className="fn-dock__face">
          <Image src="/images/team/kenny.jpg" alt="" width={88} height={88} sizes="44px" />
        </span>
        <span className="fn-dock__text">
          <b>Free 30-min call</b>
          <span>with Kenny</span>
        </span>
        <span className="fn-dock__go">
          Book call
          <ChevronRight />
        </span>
      </a>
    </div>
  );
}
