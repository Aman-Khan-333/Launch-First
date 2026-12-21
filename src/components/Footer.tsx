import Image from "next/image";
import Link from "next/link";
import { Mail } from "./icons";

const columns = [
  {
    title: "Services",
    links: [
      { label: "MVP development", href: "/services/mvp-development" },
      { label: "AI products", href: "/services/ai-mvp" },
      { label: "Mobile apps", href: "/services/mobile-app-mvp" },
      { label: "Web apps and SaaS", href: "/services/web-app-mvp" },
      { label: "Finish my app", href: "/services/finish-my-app" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Case studies", href: "/case-studies" },
      { label: "Pricing", href: "/pricing" },
      { label: "How it works", href: "/how-it-works" },
      { label: "About", href: "/about" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Guides", href: "/guides" },
      { label: "Industries", href: "/industries" },
      { label: "Compare options", href: "/compare" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="footer container">
      <div className="footer__card" data-nav-dark>
        <div className="footer__brand">
          <Image src="/images/logo-white.png" alt="launch first." width={1000} height={173} />
          <p className="footer__desc">
            A real, working product in 14 days fixed scope, fixed price of $4,000 to $9,000, agreed before a single
            line of code. You own 100% of the code and IP.
          </p>
          <a className="mail-link mail-link--dark" href="mailto:info@launchfirst.com">
            <span className="mail-link__icon">
              <Mail />
            </span>
            info@launchfirst.com
          </a>
        </div>
        <nav className="footer__navs" aria-label="Footer">
          {columns.map((c) => (
            <div key={c.title} className="footer__nav">
              <p className="footer__heading">{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="footer__bottom">
        <p>© 2026 LaunchFirst. All rights reserved. Not affiliated with LaunchFirst Group.</p>
        <nav className="footer__legal" aria-label="Legal">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </nav>
      </div>
    </footer>
  );
}
