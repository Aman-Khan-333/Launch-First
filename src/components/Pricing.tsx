import Image from "next/image";
import { facts } from "@/lib/site-facts";
import { Check, ShieldKeyIcon } from "./icons";
import { PriceRange } from "./PriceRange";
import { MeetCallButton, PrimaryButton, SectionHeader } from "./ui";

const included = [
  "A full, production-ready working product in 14 days",
  "Fixed scope & price, locked before a single line of code",
  "Direct access to the developers building it",
  "100% code & IP ownership, senior-engineer reviewed",
  "Add-ons add to the price, never to the 14-day deadline",
];

/** Home page by default. Service pages add the late guarantee to the card and put their own rows (children)
    between the card and the button to /pricing. */
export function Pricing({
  guarantee = false,
  more = true,
  children,
}: {
  guarantee?: boolean;
  /** The button to /pricing under the card (service pages link to it from their own row instead) */
  more?: boolean;
  children?: React.ReactNode;
} = {}) {
  return (
    <section className="pricing" id="pricing">
      <Image className="pricing__bg" src="/images/pricing-bg-v2.png" alt="" width={2580} height={1388} />
      {/* Same dashed grid as the comparison table, above the glow and behind the card */}
      <div className="pricing__grid" aria-hidden="true" />
      <SectionHeader
        pill="Fixed Cost"
        title={
          <>
            One fixed number. Agreed
            <br /> right up front.
          </>
        }
        lead="No hourly surprises, no scope creep. You see the price before you commit to anything."
      />
      <div className="price-card">
        <div className="price-card__main">
          <p className="price-card__under">Your fixed price</p>
          <p className="price-card__amount">
            $4,000 <span>to</span> $9,000
          </p>
          <PriceRange />
          <p className="price-card__desc">
            A full 14-day build. Your exact number inside this range is set with you before any code.
          </p>
          {guarantee && (
            <p className="price-card__guarantee">
              <ShieldKeyIcon />
              <span>{facts.guarantee}</span>
            </p>
          )}
          <div className="price-card__note">
            <h3>Your exact price, on the call</h3>
            <p>
              A live requirements session turns your idea into a fixed-price, fixed-scope proposal the same day, with
              an NDA. so you know the number before you commit.
            </p>
          </div>
        </div>
        <div className="price-card__panel">
          <ul className="price-card__list">
            {included.map((i) => (
              <li key={i}>
                <Check className="price-card__check" />
                {i}
              </li>
            ))}
          </ul>
          <MeetCallButton wrapClassName="price-card__cta" className="btn-primary--block" />
        </div>
      </div>
      {children}
      {more && (
        <div className="pg-more">
          <PrimaryButton href="/pricing">See what affects your price</PrimaryButton>
        </div>
      )}
    </section>
  );
}
