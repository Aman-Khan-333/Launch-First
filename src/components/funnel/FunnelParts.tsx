import Image from "next/image";
import { Check } from "../icons";

/** Logo only. It opens the homepage in a new tab, so a half-filled form isn't lost. */
export function FunnelHeader({ white = false }: { white?: boolean }) {
  return (
    <header className="fn-header container">
      <a href="/" target="_blank" aria-label="Launch First homepage">
        <Image src={white ? "/images/logo-white-474.png" : "/images/logo-black-474.png"} alt="" width={474} height={82} sizes="170px" priority />
      </a>
    </header>
  );
}

/** Privacy and Terms open in a new tab, so a half-filled form isn't lost. */
export function FunnelFooter() {
  return (
    <footer className="fn-footer container">
      <p>© 2026 Launch First</p>
      <nav aria-label="Legal">
        <a href="/privacy/" target="_blank">Privacy</a>
        <a href="/terms/" target="_blank">Terms</a>
      </nav>
    </footer>
  );
}

export function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="fn-ticks">
      {items.map((t) => (
        <li key={t}>
          <span className="fn-ticks__icon">
            <Check />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}
