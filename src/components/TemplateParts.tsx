import Image from "next/image";
import Link from "next/link";
import type { Block, FeatureIcon } from "@/content/types";
import { BlockBody } from "./ContentPage";
import { Check, ChevronRight, FEATURE_ICONS } from "./icons";
import { RichText } from "./RichText";
import { SectionHeader } from "./ui";

// Sections shared by the guide and industry templates (GuidePage.tsx, IndustryPage.tsx). They use the same markup
// and CSS classes as the service template (ServicePage.tsx), so all three look alike: a centred pill badge and
// heading on every section, the home page's concern cards, scales and comparison table.

/** "What raises the price" → "what-raises-the-price": the anchor for a section without an id. */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/\*\*|\[|\]\([^)]*\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The heading with the home page's green swash under its last word. */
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

/** Centred section: pill badge, the block's label as the heading, its intro as the lead, then the content. */
export function TplSection({
  block,
  pill,
  id,
  className = "",
  swash = false,
  children,
}: {
  block: Block;
  pill: string;
  id?: string;
  className?: string;
  swash?: boolean;
  children?: React.ReactNode;
}) {
  const intro = "intro" in block ? block.intro : undefined;
  return (
    <section id={id ?? block.id} className={`svc-sec container ${className}`}>
      <SectionHeader
        pill={block.pill ?? pill}
        title={swash ? <Swashed text={block.label} /> : block.label}
        lead={intro && <RichText text={intro} />}
        titleClass={`svc-sec__title${swash ? " concerns__title" : ""}`}
        leadClass="svc-sec__lead"
      />
      <div className="svc-sec__body">{children ?? <BlockBody block={block} hideIntro />}</div>
    </section>
  );
}

type Card = { title: string; body?: string; icon?: FeatureIcon; id?: string };

/** "**Slow feedback:** every day…" → title "Slow feedback", body "Every day…". Items with no bold lead keep their text as the title. */
function splitItem(item: string): Card {
  const m = item.match(/^\*\*(.+?)[:.,]?\*\*[:.,;]?\s*(.*)$/);
  if (!m) return { title: item };
  const body = m[2] ? m[2].charAt(0).toUpperCase() + m[2].slice(1) : undefined;
  return { title: m[1], body };
}

export function cardsOf(block: Block): Card[] {
  switch (block.kind) {
    case "features":
      return block.items;
    case "steps":
      return block.items;
    case "list":
      return block.items.map(splitItem);
    default:
      return [];
  }
}

/**
 * The home page's numbered concern cards. With an icon the card shows it in the green tile and the number in the
 * corner; without one, the green tile holds the number. Up to 5 in a row, then they wrap.
 */
export function PointCards({ cards, max = 5 }: { cards: Card[]; max?: number }) {
  return (
    <ol className="concerns__grid svc-who__grid" style={{ "--n": Math.min(cards.length, max) } as React.CSSProperties}>
      {cards.map((f, i) => {
        const Icon = f.icon ? FEATURE_ICONS[f.icon] : null;
        const n = String(i + 1).padStart(2, "0");
        return (
          <li key={f.title} id={f.id} className="concern">
            <div className="concern__top">
              <span className={`concern__icon${Icon ? "" : " tpl-num"}`}>{Icon ? <Icon /> : n}</span>
              {Icon && (
                <span className="concern__num" aria-hidden="true">
                  {n}
                </span>
              )}
            </div>
            <div className="concern__body">
              <h3 className="concern__title">
                <RichText text={f.title} />
              </h3>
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

/** One scale per row (less work ↔ more work). No dollar figures at either end. */
export function PriceScales({ block }: { block: Extract<Block, { kind: "table" }> }) {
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

/** A row of pill links with a label, e.g. "Related guides:". */
export function LinkRow({ block }: { block: Extract<Block, { kind: "links" }> }) {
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

function optionName(cell: string) {
  const link = cell.match(/\[([^\]]+)\]\(([^)]+)\)/);
  return { name: (link ? link[1] : cell).replace(/\*\*/g, ""), href: link?.[2] };
}

/**
 * A table whose first header cell is empty has the options as columns ("", PoC, Prototype, MVP) and the questions as
 * rows. The comparison layout wants one column per option, so turn it round.
 */
function byOption(block: Extract<Block, { kind: "table" }>): Extract<Block, { kind: "table" }> {
  if (block.head[0] !== "") return block;
  const options = block.head.slice(1);
  return {
    ...block,
    head: ["", ...block.rows.map((r) => r[0].replace(/\*\*/g, ""))],
    rows: options.map((o, j) => [o, ...block.rows.map((r) => r[j + 1])]),
  };
}

/** The options side by side, in the home page comparison's style. Ours first in black only when highlight is set. */
export function CompareTable({ block: raw, highlight }: { block: Extract<Block, { kind: "table" }>; highlight: boolean }) {
  const block = byOption(raw);
  const labels = block.head.slice(1);
  return (
    <div className="svc-vs" style={{ "--cols": block.rows.length } as React.CSSProperties}>
      <span className="svc-vs__glow svc-vs__glow--tl" aria-hidden="true" />
      <span className="svc-vs__glow svc-vs__glow--br" aria-hidden="true" />
      {/* One grid row per question (the CSS default is 3); labels and columns span them all */}
      <div
        className="svc-vs__table"
        role="table"
        aria-label={block.label}
        style={{ gridTemplateRows: `auto repeat(${labels.length}, auto)` }}
      >
        <div className="svc-vs__labels" role="rowgroup" aria-hidden="true" style={{ gridRow: `span ${labels.length + 1}` }}>
          <span />
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        {block.rows.map((row, r) => {
          const us = highlight && r === 0;
          const { name, href } = optionName(row[0]);
          return (
            <div
              key={name}
              className={`svc-vs__col${us ? " svc-vs__col--us" : ""}`}
              role="rowgroup"
              style={{ gridRow: `span ${labels.length + 1}` }}
            >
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

/**
 * "Can be in a first version" vs "Usually takes longer": two cards side by side, the first in black with green
 * checks. The table's two columns become the two cards.
 */
export function ReadyTable({ block }: { block: Extract<Block, { kind: "table" }> }) {
  const cols = [0, 1].map((c) => ({ head: block.head[c], items: block.rows.map((r) => r[c]).filter(Boolean) }));
  return (
    <div className="tpl-ready" role="table" aria-label={block.label}>
      {cols.map((col, c) => (
        <div key={col.head} className={`tpl-ready__col${c === 0 ? " tpl-ready__col--now" : ""}`} role="rowgroup">
          <h3 className="tpl-ready__head" role="columnheader">
            {col.head}
          </h3>
          <ul>
            {col.items.map((it) => (
              <li key={it} role="cell">
                {c === 0 ? <Check className="tpl-ready__icon" /> : <span className="tpl-ready__dot" aria-hidden="true" />}
                <span>
                  <RichText text={it} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** A list as a row of pills, e.g. what a first version can include. */
export function Chips({ block }: { block: Extract<Block, { kind: "list" }> }) {
  return (
    <div className="tpl-chips">
      <span className="tpl-chips__label">{block.label}</span>
      <ul>
        {block.items.map((it) => (
          <li key={it}>
            <Check />
            <span>
              <RichText text={it} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Link cards: title, one line, arrow. The first card can be the dark featured one. */
export function LinkCards({ block, featured = false }: { block: Extract<Block, { kind: "links" }>; featured?: boolean }) {
  return (
    <ul className={`tpl-cards${featured ? " tpl-cards--featured" : ""}`}>
      {block.items.map((l) => (
        <li key={l.href} className={l.note ? "tpl-cards__hi" : undefined}>
          <Link href={l.href} className="tpl-cards__link">
            {l.note && <span className="tpl-cards__note">{l.note}</span>}
            <strong>{l.title}</strong>
            <span className="tpl-cards__body">{l.body}</span>
            <span className="tpl-cards__go" aria-hidden="true">
              <ChevronRight />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
