import type { Metadata } from "next";
import { HeroGlow } from "@/components/HeroGlow";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { ChevronRight, RocketIcon } from "@/components/icons";
import { Nav } from "@/components/Nav";
import { PrimaryButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "404 | Launch First",
  description: "This page doesn't exist. Find our services, pricing and case studies instead.",
};

const links = [
  { title: "Services", href: "/services", body: "MVPs, AI products, mobile and web apps." },
  { title: "Case studies", href: "/case-studies", body: "Products we've built for founders." },
  { title: "Pricing", href: "/pricing", body: "One fixed price, agreed before any code." },
];

/** Shown, with a 404 status, for any address that doesn't exist. */
export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="pg nf">
        <div className="cs-top">
          <HeroGlow />
          <div className="nf__inner container">
            {/* 404, with a launch pad for the zero */}
            <div className="nf__code" aria-hidden="true">
              <span>4</span>
              <span className="nf__pad">
                <RocketIcon className="nf__rocket" />
              </span>
              <span>4</span>
            </div>
            <h1 className="h2 pg-head__title">This page never launched.</h1>
            <p className="pg-head__lead">
              The link may be old, or the address may have a typo. Everything else is live and ready to explore.
            </p>
            <PrimaryButton href="/" className="nf__home">
              Go to the homepage
            </PrimaryButton>
            <ul className="pg-links nf__links">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>
                    <span>
                      <strong>{l.title}</strong>
                      {l.body}
                    </span>
                    <ChevronRight />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
