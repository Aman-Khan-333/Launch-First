import Image from "next/image";
import Link from "next/link";
import type { Block, ContentPage as Page } from "@/content/types";
import { factStrip } from "@/lib/site-facts";
import { BlockBody, PageCta, PageHeader, trailFor } from "./ContentPage";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Check, ChevronRight, FEATURE_ICONS } from "./icons";
import { JsonLd, faqSchema, servicePageSchema } from "./JsonLd";
import { Nav } from "./Nav";
import { Pricing } from "./Pricing";
import { Process } from "./Process";
import { RichText } from "./RichText";
import { Testimonials } from "./Testimonials";
import { TechStack } from "./TechStack";
import { videoSchema } from "@/lib/video-schema";
import { MeetCallButton, SectionHeader } from "./ui";
import { ReviewBadge } from "./ReviewBadge";

// The service page template (layout: "service" in content/pages.ts), used by /services and every service page.
// Sections come from blocks by id, always in this order, and each is left out when a page has no such block:
//   services  links with case slugs: the hub's service cards
//   work      showcase: the products, once; "build" links show as a row of pills under them
//   who       features: who it's for, as the home page's numbered concern cards
//   scale     3-column table: one scale per row from one end to the other (e.g. first version ↔ later)
//   points    features: more numbered cards (e.g. costs and risks)
//   process   steps: the home page's process section with this page's steps
//   price     3-column table: what moves the price, as scales under the price card ("facts" pages only)
//   related   links: a row of pills under the price (or after the process on pages without a price)
//   compare   table: the options side by side, ours first in black
//   deep      table: the same side-by-side layout with no option highlighted
//   quote     quote: shown as the lead of the testimonials
// Each fact has one place: the products once, the price in the fact strip, the price card, the comparison and the
// closing box. Pricing follows Process as on the home page; the price card's button is the mid-page call to action.

const PILLS: Record<string, string> = {
  services: "Services",
  work: "Our work",
  who: "Who it's for",
  compare: "Your options",
};

/** The heading with the home page's green swash under its last word (as under "certainty." on the home page). */
export function Swashed({ text }: { text: string }) {
  const i = text.lastIndexOf(" ");
  return (
    <>
      {text.slice(0, i + 1)}
      <span className="concerns__mark">
        <Image className="concerns__swash" src="/images/swash.png" alt="" width={230} height={60} />
        {text.slice(i + 1)}
      </span>
    </>
  );
}

/** Centred section: pill, the block's label as the heading, its intro as the lead, then its content. */
function Section({
  block,
  className = "",
  swash = false,
  children,
}: {
  block: Block;
  className?: string;
  swash?: boolean;
  children?: React.ReactNode;
}) {
  const intro = "intro" in block ? block.intro : undefined;
  return (
    <section id={block.id} className={`svc-sec container ${className}`}>
      <SectionHeader
        pill={block.pill ?? PILLS[block.id ?? ""] ?? block.label}
        title={swash ? <Swashed text={block.label} /> : block.label}
        lead={intro && <RichText text={intro} />}
        titleClass={`svc-sec__title${swash ? " concerns__title" : ""}`}
        leadClass="svc-sec__lead"
      />
      <div className="svc-sec__body">{children ?? <BlockBody block={block} hideIntro />}</div>
    </section>
  );
}

/** The home page's numbered concern cards: green icon, number in the corner, then the text. Up to 5 in a row. */
function PointCards({ block }: { block: Extract<Block, { kind: "features" }> }) {
  return (
    <ol
      className="concerns__grid svc-who__grid"
      style={{ "--n": Math.min(block.items.length, 5) } as React.CSSProperties}
    >
      {block.items.map((f, i) => {
        const Icon = FEATURE_ICONS[f.icon];
        return (
          <li key={f.title} className="concern">
            <div className="concern__top">
              <span className="concern__icon">
                <Icon />
              </span>
              <span className="concern__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="concern__body">
              <h3 className="concern__title">{f.title}</h3>
              {f.body && (
                <p className="concern__text">
                  <RichText text={f.body} />
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * What moves the price, as one scale per factor (less work ↔ more work), echoing the range bar on the price card.
 * No dollar figures at either end: what each end of the range includes isn't confirmed.
 */
function PriceScales({ block }: { block: Extract<Block, { kind: "table" }> }) {
  return (
    <div className="svc-scale" role="table" aria-label={block.label}>
      <div className="svc-scale__head" role="row">
        <span role="columnheader" />
        <span role="columnheader" className="svc-scale__less">
          {block.head[1]}
        </span>
        <span aria-hidden="true" />
        <span role="columnheader" className="svc-scale__more">
          {block.head[2]}
        </span>
      </div>
      {block.rows.map((r) => (
        <div key={r[0]} className="svc-scale__row" role="row">
          <span role="rowheader" className="svc-scale__label">
            {r[0].replace(/\*\*/g, "")}
          </span>
          <span role="cell" className="svc-scale__less">
            {r[1]}
          </span>
          <span className="svc-scale__track" aria-hidden="true" />
          <span role="cell" className="svc-scale__more">
            {r[2]}
          </span>
        </div>
      ))}
    </div>
  );
}

/** A row of pill links with a label, e.g. "We build:" under the products or "Before your call:" under the price. */
function LinkRow({ block }: { block: Extract<Block, { kind: "links" }> }) {
  return (
    <div className="svc-reads">
      <span className="svc-reads__label">{block.label}:</span>
      {block.items.map((l) => (
        <Link key={l.href} href={l.href} className="svc-reads__link" title={l.body}>
          {l.title}
          <ChevronRight />
        </Link>
      ))}
    </div>
  );
}

/** The hub's services as a numbered list: where you are, the service, what you get, and an arrow.
    No product screenshots here: the products belong to the case studies. */
function ServiceCards({ block }: { block: Extract<Block, { kind: "links" }> }) {
  return (
    <ol className="svc-menu">
      {block.items.map((l, i) => (
        <li key={l.href}>
          <Link href={l.href} className="svc-menu__link">
            <span className="svc-menu__n">{String(i + 1).padStart(2, "0")}</span>
            <span className="svc-menu__name">
              {l.note && <span className="svc-menu__note">{l.note}</span>}
              <strong>{l.title}</strong>
            </span>
            <span className="svc-menu__body">{l.body}</span>
            <span className="svc-menu__go" aria-hidden="true">
              <ChevronRight />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** Strips **bold** and [links](...) from an option's name; the link goes on the column head instead. */
function optionName(cell: string) {
  const link = cell.match(/\[([^\]]+)\]\(([^)]+)\)/);
  return { name: (link ? link[1] : cell).replace(/\*\*/g, ""), href: link?.[2] };
}

/**
 * The options side by side, in the home page comparison's style: labels on the left, one column per option,
 * ours first in black with the logo. Rows line up across columns (CSS subgrid); on smaller screens each option
 * becomes its own card with the labels inline.
 */
function CompareTable({ block, highlight }: { block: Extract<Block, { kind: "table" }>; highlight: boolean }) {
  const labels = block.head.slice(1);
  return (
    <div className="svc-vs" style={{ "--cols": block.rows.length } as React.CSSProperties}>
      <span className="svc-vs__glow svc-vs__glow--tl" aria-hidden="true" />
      <span className="svc-vs__glow svc-vs__glow--br" aria-hidden="true" />
      <div className="svc-vs__table" role="table" aria-label={block.label}>
        <div className="svc-vs__labels" role="rowgroup" aria-hidden="true">
          <span />
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        {block.rows.map((row, r) => {
          const us = highlight && r === 0;
          const { name, href } = optionName(row[0]);
          return (
            <div key={name} className={`svc-vs__col${us ? " svc-vs__col--us" : ""}`} role="rowgroup">
              <div className="svc-vs__head" role="columnheader">
                {us ? (
                  <Image src="/images/logo-white.png" alt="Launch First" width={1000} height={173} />
                ) : href ? (
                  <Link href={href}>
                    {name}
                    <ChevronRight />
                  </Link>
                ) : (
                  name
                )}
              </div>
              {row.slice(1).map((cell, i) => (
                <div key={i} className="svc-vs__cell" role="cell" data-label={labels[i]}>
                  {us ? <Check className="svc-vs__icon" /> : <span className="svc-vs__dot" aria-hidden="true" />}
                  <span>
                    <RichText text={cell} />
                  </span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ServicePage({ page }: { page: Page }) {
  const get = (id: string) => page.blocks.find((b) => b.id === id);
  const services = get("services");
  const work = get("work");
  const build = get("build");
  const who = get("who");
  const scale = get("scale");
  const points = get("points");
  const process = get("process");
  const price = get("price");
  const related = get("related");
  const compare = get("compare");
  const deep = get("deep");
  const quote = get("quote");
  const relatedRow = related && related.kind === "links" && <LinkRow block={related} />;

  return (
    <>
      {page.faqs && <JsonLd data={faqSchema(page.faqs)} />}
      <JsonLd data={servicePageSchema(page)} />
      <Nav />
      <main className="pg svc">
        <PageHeader pill={page.pill} title={page.h1} lead={page.lead} trail={trailFor(page)}>
          <MeetCallButton wrapClassName="pg-head__cta" />
          <ReviewBadge />
        </PageHeader>
        {page.facts && (
          <dl className="pg-facts pg-facts--dark container">
            {factStrip.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  {f.value}
                  <span>{f.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}

        {services && services.kind === "links" && (
          <Section block={services} className="svc-services">
            <ServiceCards block={services} />
          </Section>
        )}
        {work && (
          <Section block={work} className="svc-work">
            <BlockBody block={work} hideIntro />
            {build && build.kind === "links" && <LinkRow block={build} />}
          </Section>
        )}
        {who && who.kind === "features" && (
          <Section block={who} className="svc-who" swash>
            <div className="concerns__bg" aria-hidden="true" />
            <PointCards block={who} />
          </Section>
        )}
        {scale && scale.kind === "table" && (
          <Section block={scale} className="svc-scale-sec">
            <PriceScales block={scale} />
          </Section>
        )}
        {points && points.kind === "features" && (
          <Section block={points} className="svc-who svc-points">
            <PointCards block={points} />
          </Section>
        )}

        {process && process.kind === "steps" && (
          <div className="svc-process">
            <Process title={process.label} lead={process.intro} steps={process.items} more />
          </div>
        )}

        {page.facts ? (
          <div className="svc-pricing">
            <Pricing guarantee more={false}>
              <div className="svc-moves" id={price?.id}>
                {price && price.kind === "table" && (
                  <>
                    <h3 className="svc-moves__title">{price.label}</h3>
                    <PriceScales block={price} />
                  </>
                )}
                {relatedRow}
              </div>
            </Pricing>
          </div>
        ) : (
          relatedRow && <div className="container svc-related-row">{relatedRow}</div>
        )}

        {compare && compare.kind === "table" && (
          <Section block={compare} className="svc-compare-sec">
            <CompareTable block={compare} highlight />
          </Section>
        )}
        {deep && deep.kind === "table" && (
          <Section block={deep} className="svc-compare-sec">
            <CompareTable block={deep} highlight={false} />
          </Section>
        )}

        {/* The MVP service pages show the tech stack; the hub and Finish my app don't (dashboard brief: 8 of 10 ranking pages list one) */}
        {page.path !== "/services" && !page.path.includes("finish-my-app") && <TechStack />}

        {page.testimonials && <JsonLd data={videoSchema()} />}
        {page.testimonials && (
          <section className="cases-section svc-vids" data-nav-dark>
            <Testimonials
              names={page.testimonials}
              pill="What founders say"
              title="In their own words."
              lead={
                quote && quote.kind === "quote"
                  ? `\u201c${quote.quote}\u201d ${quote.by}.`
                  : "From recorded interviews with founders we've built products for."
              }
            />
          </section>
        )}

        {page.faqs && <Faq items={page.faqs} />}
        <PageCta />
      </main>
      <Footer />
    </>
  );
}
