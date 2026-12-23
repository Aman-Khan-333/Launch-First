import type { Block, ContentPage as Page } from "@/content/types";
import { blogCoverFor, blogIndex } from "@/content/guides";
import { BlogCover, FeaturedCover } from "./BlogCover";
import { BlockBody, PageCta, PageHeader, trailFor } from "./ContentPage";
import { BlogIndex, type BlogCardData } from "./BlogIndex";
import { CopyText } from "./CopyText";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Check } from "./icons";
import { JsonLd, articleSchema, faqSchema } from "./JsonLd";
import { Nav } from "./Nav";
import { Pricing } from "./Pricing";
import { Swashed } from "./ServicePage";
import { Process } from "./Process";
import { RichText } from "./RichText";
import { CompareTable, LinkCards, PointCards, PriceScales, TplSection, cardsOf, slugify } from "./TemplateParts";
import { Testimonials } from "./Testimonials";
import { Pill } from "./ui";

// The guide template (layout: "guide" in content/guides.ts), used by every guide and the /blog hub.
// A guide, in this order:
//   hero        the answer in the lead, then "By Launch First team · Updated … · n min read". No booking button.
//   takeaways   a black card with the page's takeaways and an "On this page" chip for every section
//   body        every block in order, each a centred section with a pill badge. The kind and view pick the layout:
//                 steps → the dark process timeline (view "cards": numbered cards; id "template" adds a copy button)
//                 table → a data table (view "compare": options side by side; view "scale": less ↔ more scales)
//                 list → a two-column check list (view "cards": numbered cards)
//                 features → numbered cards · showcase → product cards · text → the reading column
//   proof       showcase with id "proof": one product we built, shown once
//   testimonials  the founders named in page.testimonials
//   pricing     the home page's price card (page.pricing: the cost guides only)
//   sources     the "Sources" list as a footnote
//   FAQ, related guides as cards, then the closing box
// The hub (no "updated" date) shows its links blocks as cards; id "featured" is the large dark card.

const formatDate = (d: string) => new Date(d).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

const DEFAULT_PILL: Record<string, string> = {
  steps: "Step by step",
  table: "At a glance",
  list: "Checklist",
  features: "Why it matters",
  showcase: "From our builds",
  text: "Explained",
  quote: "In their words",
  links: "Guides",
};

const isSources = (b: Block) => b.kind === "list" && b.label === "Sources";
const isRelated = (b: Block) => b.kind === "links" && b.label === "Related guides";

/** A table with id "list" (the companies list) as an ItemList: its first column, in order. */
function itemListSchema(b: Block) {
  if (b.kind !== "table") return {};
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: b.label.replace(/\.$/, ""),
    itemListOrder: "https://schema.org/ItemListUnordered",
    numberOfItems: b.rows.length,
    itemListElement: b.rows.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r[0].replace(/\*\*/g, "") })),
  };
}

/** About 220 words a minute, over everything a reader sees on the page. */
function minutes(page: Page) {
  const text = [page.lead, ...(page.takeaways ?? []), JSON.stringify(page.blocks), ...(page.faqs ?? []).map((f) => `${f.q} ${f.a}`)]
    .join(" ")
    .replace(/\]\([^)]*\)|https?:\S+|[{}[\]":,]|\*\*/g, " ");
  return Math.max(1, Math.round(text.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length / 220));
}

const anchorOf = (b: Block) => b.id ?? slugify(b.label);

/** The template as plain text, for the copy button. */
const templateText = (b: Extract<Block, { kind: "steps" }>) =>
  b.items.map((s, i) => `${i + 1}. ${s.title}\n${s.body.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")}`).join("\n\n");

/** One block as a centred section with its pill badge. Also used by the company template (CompanyPage.tsx). */
export function Body({ block: b }: { block: Block }) {
  const id = anchorOf(b);
  const pill = DEFAULT_PILL[b.kind];

  if (b.kind === "steps" && b.view !== "cards") {
    return (
      <div id={id} className="gd-process">
        <Process pill={b.pill ?? pill} title={b.label} lead={b.intro ? <RichText text={b.intro} /> : ""} steps={b.items} />
      </div>
    );
  }
  if (b.view === "cards" || b.kind === "features") {
    return (
      <TplSection block={b} id={id} pill={b.view === "cards" ? "Key points" : pill} className="svc-who gd-cards">
        <PointCards cards={cardsOf(b)} max={b.kind === "steps" ? 3 : 4} />
        {b.kind === "steps" && b.id === "template" && (
          <div className="gd-copy">
            <CopyText text={templateText(b)} />
            <span>Paste it into any document. No sign-up.</span>
          </div>
        )}
      </TplSection>
    );
  }
  if (b.kind === "table" && b.view === "compare") {
    return (
      <TplSection block={b} id={id} pill="Side by side" className="svc-compare-sec">
        <CompareTable block={b} highlight={false} />
      </TplSection>
    );
  }
  if (b.kind === "table" && b.view === "scale") {
    return (
      <TplSection block={b} id={id} pill="What moves the cost" className="gd-scale">
        <PriceScales block={b} />
      </TplSection>
    );
  }
  if (b.kind === "showcase") {
    return <TplSection block={b} id={id} pill={pill} className="svc-work" />;
  }
  if (b.kind === "links") {
    return (
      <TplSection block={b} id={id} pill={pill}>
        <LinkCards block={b} />
      </TplSection>
    );
  }
  // text, list, table and quote: the reading column
  return (
    <TplSection block={b} id={id} pill={pill} className={`gd-read gd-read--${b.kind}`}>
      <div className="gd-col">
        <BlockBody block={b} hideIntro />
      </div>
    </TplSection>
  );
}

const shortDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** The blog page: the heading, topic buttons, the featured guide, then one grid of every other guide (BlogIndex). */
function GuideHub({ page }: { page: Page }) {
  const { featured, topics, cards } = blogIndex();
  const data = (g: Page, topic: { id: string; name: string }, body: string, cover: BlogCardData["cover"]): BlogCardData => ({
    href: g.path,
    title: g.h1,
    body,
    topic: topic.id,
    topicName: topic.name,
    minutes: minutes(g),
    cover,
  });
  return (
    <>
      <Nav />
      <main className="pg gd gd-hub bl">
        <PageHeader pill={page.pill} title={<Swashed text={page.h1} />} lead={page.lead} trail={trailFor(page)} />
        <BlogIndex
          topics={topics}
          featured={{ ...data(featured.guide, featured.topic, featured.body, { icon: "layers" }), updated: shortDate(featured.guide.updated!) }}
          cards={cards.map((c) => data(c.guide, c.topic, c.body, c.cover))}
        />
        <PageCta />
      </main>
      <Footer />
    </>
  );
}

export function GuidePage({ page }: { page: Page }) {
  if (!page.updated) return <GuideHub page={page} />;
  const body = page.blocks.filter((b) => b.id !== "proof" && !isSources(b) && !isRelated(b));
  const proof = page.blocks.find((b) => b.id === "proof");
  const sources = page.blocks.find(isSources);
  const related = page.blocks.find(isRelated);
  const list = page.blocks.find((b) => b.id === "list" && b.kind === "table");
  const cover = blogCoverFor(page.path);

  return (
    <>
      {page.faqs && <JsonLd data={faqSchema(page.faqs)} />}
      <JsonLd data={articleSchema(page)} />
      {list && <JsonLd data={itemListSchema(list)} />}
      <Nav />
      <main className="pg gd">
        <PageHeader pill={page.pill} title={page.h1} lead={page.lead} trail={trailFor(page)}>
          <p className="pg-head__updated gd-byline">
            By Launch First team<span aria-hidden="true">·</span>Updated{" "}
            <time dateTime={page.updated}>{formatDate(page.updated)}</time>
            <span aria-hidden="true">·</span>
            {minutes(page)} min read
          </p>
        </PageHeader>

        {cover && (
          <div className="container gd-cover">
            {cover.featured ? <FeaturedCover size="page" /> : <BlogCover topic={cover.topic} cover={cover.cover} size="page" />}
          </div>
        )}

        {page.takeaways && (
          <div className="gd-take container">
            <div className="gd-take__card">
              <Pill dark>Key takeaways</Pill>
              <ul className="gd-take__list">
                {page.takeaways.map((t) => (
                  <li key={t}>
                    <Check />
                    <span>
                      <RichText text={t} />
                    </span>
                  </li>
                ))}
              </ul>
              <nav className="gd-take__toc" aria-label="On this page">
                <span>On this page</span>
                {body.map((b) => (
                  <a key={b.label} href={`#${anchorOf(b)}`}>
                    {b.label.replace(/[.?]$/, "")}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        )}

        {body.map((b) => (
          <Body key={b.label} block={b} />
        ))}

        {proof && <TplSection block={proof} pill={proof.pill ?? "From our builds"} className="svc-work gd-proof" />}

        {page.testimonials && (
          <section className="cases-section svc-vids gd-vids" data-nav-dark>
            <Testimonials
              names={page.testimonials}
              pill="What founders say"
              title="In their own words."
              lead="From a recorded interview with a founder we've built a product for."
            />
          </section>
        )}

        {page.pricing && (
          <div className="svc-pricing gd-pricing">
            <Pricing guarantee more={false} />
          </div>
        )}

        {sources && sources.kind === "list" && (
          <aside className="gd-sources container" aria-label="Sources">
            <Pill>Sources</Pill>
            <ol>
              {sources.items.map((s) => (
                <li key={s}>
                  <RichText text={s} />
                </li>
              ))}
            </ol>
          </aside>
        )}

        {page.faqs && <Faq items={page.faqs} />}

        {related && related.kind === "links" && (
          <TplSection block={related} pill="Keep reading" className="gd-related">
            <LinkCards block={related} />
          </TplSection>
        )}
        <PageCta />
      </main>
      <Footer />
    </>
  );
}
