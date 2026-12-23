import type { Block, ContentPage as Page } from "@/content/types";
import { factStrip } from "@/lib/site-facts";
import { BlockBody, PageCta, PageHeader, trailFor } from "./ContentPage";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Check, FEATURE_ICONS } from "./icons";
import { JsonLd, faqSchema } from "./JsonLd";
import { Nav } from "./Nav";
import { Pricing } from "./Pricing";
import { Process } from "./Process";
import { RichText } from "./RichText";
import { Chips, LinkCards, LinkRow, PointCards, PriceScales, ReadyTable, TplSection, cardsOf } from "./TemplateParts";
import { Testimonials } from "./Testimonials";
import { MeetCallButton } from "./ui";

// The industry template (layout: "industry" in content/pages.ts): /industries and each industry page.
// Sections, in this order, each left out when a page has no such block:
//   hero + the dark fact strip, one booking button
//   work      showcase: the products in this industry, shown once
//   who       features: who it's for, as numbered cards on the dashed grid
//   types     text (heading) + lists with view "group": one card per kind of app, each with its own anchor
//   includes  features: what a first version includes, as one framed panel with a column per part (BuildMap)
//   ready     table with view "ready" (first version vs takes longer) + text with view "note" under it, as cards
// Each product appears once, in "work": later sections and FAQ answers don't name the products again.
//   any other block in order, each starting a section (the hub's industries). Blocks with view "chips",
//             "ready" or "note" and no id join the section before them.
//   process + price: the home page's 14-day process, then the price card with id "price" as scales under it
//   testimonials (page.testimonials), FAQ, related links (id "related" and the related guides), closing box

const SLOTS = new Set(["work", "who", "types", "includes", "price", "related"]);
const ATTACHED = new Set(["chips", "ready", "note"]);
const isRelatedGuides = (b: Block) => b.kind === "links" && b.label === "Related guides";

/**
 * What a first version includes, as one framed panel with a column per part (customer app, dashboard, admin…), on
 * the dashed grid with the comparison's green glows. A different look from the "who it's for" cards above it.
 */
function BuildMap({ block }: { block: Extract<Block, { kind: "features" }> }) {
  return (
    <div className="ind-build">
      <span className="svc-vs__glow svc-vs__glow--tl" aria-hidden="true" />
      <span className="svc-vs__glow svc-vs__glow--br" aria-hidden="true" />
      <ol className="ind-build__grid" style={{ "--n": Math.min(block.items.length, 4) } as React.CSSProperties}>
        {block.items.map((f, i) => {
          const Icon = FEATURE_ICONS[f.icon];
          return (
            <li key={f.title} className="ind-build__part">
              <div className="ind-build__top">
                <span className="ind-build__icon">
                  <Icon />
                </span>
                <span className="ind-build__n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="ind-build__title">{f.title}</h3>
              {f.body && (
                <p className="ind-build__text">
                  <RichText text={f.body} />
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Short notes ("Before you build"): one card per paragraph, side by side, each with a small icon tile. */
function Notes({ blocks }: { blocks: Block[] }) {
  const paras = blocks.flatMap((b) => (b.kind === "text" ? b.paras : []));
  if (!paras.length) return null;
  const label = blocks.length === 1 ? blocks[0].label : undefined;
  return (
    <div className="ind-notes">
      {label && <span className="ind-notes__label">{label}</span>}
      <ul className="ind-notes__grid" style={{ "--n": Math.min(paras.length, 3) } as React.CSSProperties}>
        {paras.map((p) => (
          <li key={p} className="ind-notes__card">
            <span className="ind-notes__icon" aria-hidden="true">
              <FEATURE_ICONS.bulb />
            </span>
            <p>
              <RichText text={p} />
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Attached({ block: b }: { block: Block }) {
  if (b.kind === "list") return <Chips block={b} />;
  if (b.kind === "table") return <ReadyTable block={b} />;
  if (b.kind === "text") return <Notes blocks={[b]} />;
  return <BlockBody block={b} hideIntro />;
}

/** A section of the hub: the block that starts it, then the blocks that join it. */
function Group({ lead, attached }: { lead: Block; attached: Block[] }) {
  const rest = attached.map((b) => <Attached key={b.label} block={b} />);
  switch (lead.kind) {
    case "showcase":
      return (
        <TplSection block={lead} pill={lead.pill ?? "Our work"} className="svc-work ind-sec">
          <BlockBody block={lead} hideIntro />
          {rest}
        </TplSection>
      );
    case "links":
      return (
        <TplSection block={lead} pill={lead.pill ?? "Industries"} className="ind-sec">
          <LinkCards block={lead} />
          {rest}
        </TplSection>
      );
    case "list":
      return (
        <TplSection block={lead} pill={lead.pill ?? "First version"} className="ind-sec">
          {lead.view === "chips" ? <Chips block={{ ...lead, label: "A first version can include" }} /> : <BlockBody block={lead} hideIntro />}
          {rest}
        </TplSection>
      );
    default:
      return (
        <TplSection block={lead} pill={lead.pill ?? "More"} className="ind-sec gd-read">
          <div className="gd-col">
            <BlockBody block={lead} hideIntro />
          </div>
          {rest}
        </TplSection>
      );
  }
}

export function IndustryPage({ page }: { page: Page }) {
  const get = (id: string) => page.blocks.find((b) => b.id === id);
  const work = get("work");
  const who = get("who");
  const types = get("types");
  const includes = get("includes");
  const price = get("price");
  const related = get("related");
  const relatedGuides = page.blocks.find(isRelatedGuides);
  const groups = page.blocks.filter((b) => b.view === "group");
  const ready = page.blocks.find((b) => b.view === "ready" && b.kind === "table");

  // Everything else, as sections in order. A "ready" table joins the section before it (the hub's fintech); on an
  // industry page with no section before it, it gets its own "Be realistic" section with the notes after it.
  const rest = page.blocks.filter(
    (b) => !SLOTS.has(b.id ?? "") && b.view !== "group" && !isRelatedGuides(b),
  );
  const sections: { lead: Block; attached: Block[] }[] = [];
  const own: Block[] = [];
  for (const b of rest) {
    // A block with its own id (an anchor) always starts a section, whatever its view
    if (b.view && ATTACHED.has(b.view) && !b.id) {
      if (sections.length) sections[sections.length - 1].attached.push(b);
      else own.push(b);
    } else sections.push({ lead: b, attached: [] });
  }
  const ownReady = own.find((b) => b === ready);
  const ownNotes = own.filter((b) => b !== ready);

  return (
    <>
      {page.faqs && <JsonLd data={faqSchema(page.faqs)} />}
      <Nav />
      <main className="pg svc ind">
        <PageHeader pill={page.pill} title={page.h1} lead={page.lead} trail={trailFor(page)}>
          <MeetCallButton wrapClassName="pg-head__cta" />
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

        {work && <TplSection block={work} pill="Our work" className="svc-work ind-sec" />}
        {who && (
          <TplSection block={who} pill="Who it's for" className="svc-who" swash>
            <div className="concerns__bg" aria-hidden="true" />
            <PointCards cards={cardsOf(who)} />
          </TplSection>
        )}
        {groups.length > 0 && (
          <TplSection
            block={types ?? { kind: "text", label: "What we build.", paras: [] }}
            pill={types?.pill ?? "What we build"}
            className="ind-types"
          >
            <ul className="tpl-groups" style={{ "--n": Math.min(groups.length, 3) } as React.CSSProperties}>
              {groups.map((g, i) => (
                <li key={g.label} id={g.id} className="tpl-groups__card">
                  <div className="tpl-groups__head">
                    <span className="tpl-groups__n" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{g.label}</h3>
                    {"intro" in g && g.intro && (
                      <p className="tpl-groups__intro">
                        <RichText text={g.intro} />
                      </p>
                    )}
                  </div>
                  {g.kind === "list" && (
                    <ul className="tpl-groups__list">
                      {g.items.map((it) => (
                        <li key={it}>
                          <Check />
                          <span>
                            <RichText text={it} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </TplSection>
        )}
        {includes && (
          <TplSection block={includes} pill="First version" className="ind-includes">
            {includes.kind === "features" ? <BuildMap block={includes} /> : undefined}
          </TplSection>
        )}
        {ownReady && ownReady.kind === "table" && (
          <TplSection block={ownReady} pill={ownReady.pill ?? "Be realistic"} className="ind-ready">
            <ReadyTable block={ownReady} />
            <Notes blocks={ownNotes} />
          </TplSection>
        )}

        {sections.map((s) => (
          <Group key={s.lead.label} lead={s.lead} attached={s.attached} />
        ))}

        {price && price.kind === "table" && (
          <>
            <div className="svc-process">
              <Process more />
            </div>
            <div className="svc-pricing">
              <Pricing guarantee more={false}>
                <div className="svc-moves" id={price.id}>
                  <h3 className="svc-moves__title">{price.label}</h3>
                  <PriceScales block={price} />
                </div>
              </Pricing>
            </div>
          </>
        )}

        {page.testimonials && (
          <section className="cases-section svc-vids" data-nav-dark>
            <Testimonials
              names={page.testimonials}
              pill="What founders say"
              title="In their own words."
              lead="From recorded interviews with founders we've built products for."
            />
          </section>
        )}

        {page.faqs && <Faq items={page.faqs} />}

        {(related || relatedGuides) && (
          <TplSection block={{ kind: "text", label: "Keep exploring.", paras: [] }} pill="Related" className="ind-related">
            <div className="ind-related__rows">
              {related && related.kind === "links" && <LinkRow block={related} />}
              {relatedGuides && relatedGuides.kind === "links" && <LinkRow block={relatedGuides} />}
            </div>
          </TplSection>
        )}
        <PageCta />
      </main>
      <Footer />
    </>
  );
}
