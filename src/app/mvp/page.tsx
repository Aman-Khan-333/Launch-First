import type { Metadata } from "next";
import Image from "next/image";
import { Faq } from "@/components/Faq";
import { Builds } from "@/components/funnel/Builds";
import { FinalCta } from "@/components/funnel/FinalCta";
import { FounderVideo } from "@/components/funnel/FounderVideo";
import { FunnelFooter, FunnelHeader, Ticks } from "@/components/funnel/FunnelParts";
import { MvpForm } from "@/components/funnel/MvpForm";
import { PartyPopper } from "@/components/funnel/PartyPopper";
import { QuoteRow } from "@/components/funnel/QuoteRow";
import { StartingPoints } from "@/components/funnel/StartingPoints";
import { StickyCta } from "@/components/funnel/StickyCta";
import { HeroGlow } from "@/components/HeroGlow";
import { Check } from "@/components/icons";
import { Process } from "@/components/Process";
import { PrimaryButton, SectionHeader } from "@/components/ui";
import { homeFaqs } from "@/data/faqs";
import { testimonials } from "@/data/testimonials";
import { FUNNEL_SHARE_IMAGE, pageMeta } from "@/lib/meta";

// Landing page for Meta ads (spec: "LaunchFirst /mvp ad funnel", 27 Dec 2026). Paid traffic only: noindex, not in the
// sitemap and not linked from the site. No menu, no way out but Privacy and Terms; every button goes to the form card.
export const metadata: Metadata = {
  ...pageMeta({
    title: "Your MVP, Live in 14 Days | Launch First",
    description: "A working MVP live in 14 days, at one fixed price agreed before any code. You own 100% of the code.",
    path: "/mvp",
    image: FUNNEL_SHARE_IMAGE,
  }),
  robots: { index: false, follow: false },
};

// One-colour versions of the products' own logos. Terravive's screens only show its symbol, so the name is set in text.
const products = [
  { name: "Fade", file: "fade", w: 89, h: 24 },
  { name: "Kynos", file: "kynos", w: 95, h: 27 },
  { name: "Terravive", file: "terravive", w: 26, h: 26, wordmark: true },
  { name: "Data Capture", file: "data-capture", w: 106, h: 25 },
  { name: "SafetyNexus", file: "safetynexus", w: 124, h: 30 },
  { name: "Prime Roster", file: "prime-roster", w: 65, h: 29 },
  { name: "Wedding Realm", file: "wedding-realm", w: 180, h: 28 },
];

const stats = [
  { value: "200+", label: "Products shipped for founders" },
  { value: "14 days", label: "From kickoff to a live product" },
  { value: "1 price", label: "Fixed before any code" },
  { value: "100%", label: "Of the code and IP is yours" },
];

const steps = [
  {
    title: "Days 1–3 · Your first screens",
    body: "Day 1 starts from your fixed-price, fixed-scope plan and NDA. By day 3, you see and approve your custom screens.",
  },
  {
    title: "Days 4–13 · Custom build & test",
    body: "A dedicated team builds and tests production-grade code, not vibe-coded shortcuts. Senior engineers review every line.",
  },
  {
    title: "Day 14 · Live, and it’s yours",
    body: "Live and production-ready, with 100% of the code and IP. Not live? We keep building free.",
  },
];

const included = [
  "A full, production-ready working product in 14 days",
  "Fixed scope & price, locked before a single line of code",
  "Direct access to the developers building it",
  "100% code & IP ownership, senior-engineer reviewed",
  "Want more later? You approve the price first",
  "Late? We keep building free until it’s live",
];

// The spec also names Ben Fisher and Keith Kagoro: we have no approved quote from either yet, so Blake Wilson and Mike
// Turner stand in. Every quote is the founder's own words from their recorded interview (data/testimonials.ts).
const QUOTES = ["Godswill Peter", "Darin Chase", "Todd Degner", "Dionis Taveras", "Blake Wilson", "Mike Turner"];
const quotes = QUOTES.map((n) => testimonials.find((t) => t.name === n)!);

// The home page's six, plus what stops people booking (page audit, 29 Dec 2026). TODO: Aleem to confirm the three answers.
const faqs = [
  ...homeFaqs,
  {
    q: "What counts as “live”?",
    a: "Everything in the plan you approved before day 1, working on your own web address and ready for real users.",
  },
  {
    q: "What if my idea is too big for 14 days?",
    a: "We’ll tell you on the free call, and show you which complete product to launch first.",
  },
  {
    q: "What happens after launch?",
    a: "You own the code and can take it anywhere. If you’d like us to keep building, we can plan that with you every week.",
  },
];

// Which hero the page opens with. "light" is the one that went live on 29 Dec 2026, kept as it was; "dark" is the black one.
const HERO: "light" | "dark" = "dark";

export default function MvpPage() {
  const dark = (HERO as string) === "dark";
  return (
    <main className="fn">
      <section className={dark ? "fn-hero fn-hero--dark" : "fn-hero"}>
        <HeroGlow />
        <FunnelHeader white={dark} />
        <div className="fn-hero__inner container">
          <div className="fn-hero__text">
            <h1 className="h1 fn-hero__title">
              We’ll build <br className="fn-phone" />
              your MVP.
              <br />
              <span className="fn-mark">Live in 14 days</span>, <br className="fn-hero__br" />
              or we work free.
            </h1>
            <p className="fn-hero__lead">
              From idea to production-ready MVP. <br className="fn-phone" />
              No vibe coding.
            </p>
            <Ticks items={["One fixed price, agreed before any code", "You own 100% of the code"]} />
          </div>
          <MvpForm>
            <div className="fn-proof">
              <span className="fn-proof__faces">
                {quotes.slice(0, 4).map((t) => (
                  <Image key={t.name} src={t.thumb} alt="" width={128} height={128} sizes="128px" />
                ))}
              </span>
              <span>
                <b>200+</b> products shipped for founders
              </span>
            </div>
          </MvpForm>
        </div>
      </section>

      <div className="band fn-strip" aria-label="Products we have shipped">
        <div className="fn-strip__track">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0}>
              {products.map((p) => (
                <li key={p.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- small SVG, nothing to optimise */}
                  <img src={`/images/clients/${p.file}.svg`} alt={p.wordmark ? "" : p.name} width={p.w} height={p.h} />
                  {p.wordmark && p.name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="stats">
        <dl className="stats__list">
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <dt className="stats__value">{s.value}</dt>
              <dd className="stats__label">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <FounderVideo />

      <section className="concerns fn-starting">
        <div className="concerns__bg" aria-hidden="true" />
        <SectionHeader
          pill="Where are you now?"
          title={
            <>
              Founder with an idea, prototype or pitch?
              <br className="br-always" /> We start from{" "}
              <span className="concerns__mark">
                <Image className="concerns__swash" src="/images/swash.png" alt="" width={230} height={60} />
                where you are.
              </span>
            </>
          }
        />
        <StartingPoints />
      </section>

      <Process
        title="How the 14 days work"
        lead="Price and scope are locked before day 1. Then a custom, production-grade build, not vibe-coded."
        steps={steps}
      >
        <PrimaryButton href="#start" className="fn-process-cta">
          Get my fixed-price plan
        </PrimaryButton>
      </Process>
      <PartyPopper />

      <section className="pricing fn-pricing" id="pricing">
        <Image className="pricing__bg" src="/images/pricing-bg-v2.png" alt="" width={2580} height={1388} />
        <div className="pricing__grid" aria-hidden="true" />
        <SectionHeader pill="Fixed cost" title="One fixed number" lead="You see the price before you commit to anything." />
        <div className="price-card">
          <div className="price-card__main">
            <div className="fn-plan">
              <span className="fn-plan__icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.6 2.3 4.7 13.2c-.4.5 0 1.3.6 1.3h5.2l-1.2 6.7c-.1.8.9 1.3 1.4.7l8.7-11c.4-.5 0-1.3-.6-1.3h-5l1.2-6.6c.1-.8-.9-1.3-1.4-.7Z" />
                </svg>
              </span>
              <div>
                <h3 className="fn-plan__name">MVP Development</h3>
                <p className="fn-plan__sub">Live in 14 days</p>
              </div>
            </div>
            <p className="price-card__desc">
              A live requirements session turns your idea into a fixed‑price, fixed‑scope proposal, with an NDA.
            </p>
            <p className="price-card__amount">$9,000</p>
            <p className="price-card__under">One price, agreed before any code</p>
          </div>
          <div className="price-card__panel">
            <h3 className="fn-plan__included">What’s included:</h3>
            <ul className="price-card__list">
              {included.map((i) => (
                <li key={i}>
                  <Check className="price-card__check" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="fn-talk">
          {/* His own words, 8:51 in public/captions/darin-chase.vtt */}
          <figure className="fn-cost">
            <blockquote>“We had the certainty of cost, which is important for any business.”</blockquote>
            <figcaption>
              <b>Darin Chase</b> · Rev Up Portal
            </figcaption>
          </figure>
          <div className="fn-call">
            <div className="fn-kenny">
              <Image src="/images/team/kenny.jpg" alt="Kenny from Launch First" width={160} height={160} />
              <div>
                <h3>Book a call with Kenny</h3>
                <p className="fn-kenny__role">Business Development Manager</p>
                <p>A free 30-minute MVP scope call on Google Meet.</p>
              </div>
            </div>
            <ol className="fn-call__steps">
              <li>Talk through your idea and who it’s for</li>
              <li>Map the features you need</li>
              <li>Agree a fixed price before any code</li>
            </ol>
            <PrimaryButton href="#start">Book a call</PrimaryButton>
          </div>
        </div>
      </section>

      <section className="cases-section fn-builds">
        <div className="cases container">
          <SectionHeader
            dark
            pill="Recent builds"
            title={
              <>
                Ideas we turned into
                <br className="br-always" /> real products.
              </>
            }
          />
          <Builds />
        </div>
      </section>

      <section className="fn-quotes">
        <div className="container">
          <SectionHeader pill="Testimonials" title="What do founders say?" />
        </div>
        <QuoteRow quotes={quotes} />
      </section>

      <Faq items={faqs} />

      <FinalCta />

      <FunnelFooter />
      <StickyCta />
    </main>
  );
}
