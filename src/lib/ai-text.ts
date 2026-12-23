import { contentPages, getContentPage } from "@/content/pages";
import type { Block, ContentPage } from "@/content/types";
import { cases, getCase, platformsOf } from "@/data/cases";
import { homeFaqs } from "@/data/faqs";
import { processSteps } from "@/data/process";
import { testimonials } from "@/data/testimonials";
import { caseLinks } from "./case-links";
import { facts, factStrip, priceRange, pageUrl } from "./site-facts";

// Plain-text (markdown) version of each page for AI tools: same link, same facts, simpler format.
// middleware.ts serves these when ChatGPT, Claude or Perplexity opens a page for a person.

const u = (path: string) => pageUrl(path);
const absolute = (s: string) => s.replace(/\]\((\/[^)]*)\)/g, (_, p: string) => `](${u(p)})`);
const bullets = (items: string[]) => items.map((i) => `- ${i}`).join("\n");
const faqText = (items: { q: string; a: string }[]) => items.map((f) => `### ${f.q}\n${f.a}`).join("\n\n");
const join = (parts: (string | false | undefined)[]) => absolute(parts.filter(Boolean).join("\n\n")) + "\n";

const footer = (path: string) =>
  `---\nPage: ${u(path)}\nBook a free scope call: ${facts.bookingUrl}\nEmail: ${facts.email}\n${facts.notAffiliated}`;

function blockText(b: Block): string {
  const title = `## ${b.label}`;
  switch (b.kind) {
    case "text":
      return [title, ...b.paras].join("\n\n");
    case "list":
      return [title, b.intro, bullets(b.items)].filter(Boolean).join("\n\n");
    case "steps":
      return [title, b.intro, b.items.map((s, i) => `${i + 1}. **${s.title}:** ${s.body}`).join("\n")].filter(Boolean).join("\n\n");
    case "table":
      return [title, b.intro, [b.head, b.head.map(() => "---"), ...b.rows].map((r) => `| ${r.join(" | ")} |`).join("\n")]
        .filter(Boolean)
        .join("\n\n");
    case "quote":
      return `${title}\n\n> "${b.quote}"\n> ${b.by}`;
    case "links":
      return `${title}\n\n${bullets(b.items.map((l) => `[${l.title}](${l.href}): ${l.body}`))}`;
    case "features":
      return [title, b.intro, bullets(b.items.map((f) => {
        const name = f.href ? `[${f.title}](${f.href})` : f.title;
        return f.body ? `**${name}:** ${f.body}` : name;
      }))].filter(Boolean).join("\n\n");
    case "showcase":
      return [title, b.intro, bullets(b.items.map((s) => `[${getCase(s.slug)?.name ?? s.slug}](/case-studies/${s.slug}): ${s.body}`))]
        .filter(Boolean)
        .join("\n\n");
  }
}

const caseLine = (slug: string) => {
  const c = getCase(slug);
  return c ? `[${c.name}](/case-studies/${c.slug}): ${c.summary}` : "";
};

const keyFacts = (p: ContentPage) => p.facts && `## Key facts\n\n${bullets(factStrip.map((f) => `${f.label}: ${f.value}. ${f.note}.`))}`;
const founders = (p: ContentPage) =>
  p.testimonials &&
  `## What founders say\n\n${testimonials
    .filter((t) => p.testimonials!.includes(t.name))
    .map((t) => `> "${t.quote}"\n> ${t.name}, ${t.role}`)
    .join("\n\n")}`;
const questions = (p: ContentPage) => p.faqs && `## Questions\n\n${faqText(p.faqs)}`;
const isSources = (b: Block) => b.kind === "list" && b.label === "Sources";
const isRelatedGuides = (b: Block) => b.kind === "links" && b.label === "Related guides";
const ourPrice = `## What an MVP costs with ${facts.name}\n\n${priceRange} for a standard build, fixed before any code is written, on a 14-day plan. If we're late: ${facts.guarantee}`;

const contentText = (p: ContentPage) =>
  join([
    `# ${p.h1}`,
    p.lead,
    keyFacts(p),
    ...p.blocks.map(blockText),
    p.cases && `## Related case studies\n\n${bullets(p.cases.map(caseLine))}`,
    founders(p),
    questions(p),
    p.updated && `Updated: ${p.updated}`,
    footer(p.path),
  ]);

// The guide template's order (GuidePage.tsx): takeaways, the body, the product, founders, our price (cost guides),
// sources, questions, related guides.
const guideText = (p: ContentPage) => {
  const proof = p.blocks.find((b) => b.id === "proof");
  const sources = p.blocks.find(isSources);
  const related = p.blocks.find(isRelatedGuides);
  return join([
    `# ${p.h1}`,
    p.lead,
    p.updated && `By ${facts.name} team. Updated: ${p.updated}`,
    p.takeaways && `## Key takeaways\n\n${bullets(p.takeaways)}`,
    ...p.blocks.filter((b) => b !== proof && b !== sources && b !== related).map(blockText),
    proof && blockText(proof),
    founders(p),
    p.pricing && ourPrice,
    sources && blockText(sources),
    questions(p),
    related && blockText(related),
    footer(p.path),
  ]);
};

// The industry template's order (IndustryPage.tsx): the blocks as written, with the 14-day process before the
// price, then founders, questions and the related links.
const industryText = (p: ContentPage) => {
  const related = p.blocks.filter((b) => b.id === "related" || isRelatedGuides(b));
  return join([
    `# ${p.h1}`,
    p.lead,
    keyFacts(p),
    ...p.blocks
      .filter((b) => !related.includes(b))
      .flatMap((b) =>
        b.id === "price"
          ? [blockText({ kind: "steps", label: "How it works", items: processSteps }), blockText(b)]
          : [blockText(b)],
      ),
    founders(p),
    questions(p),
    ...related.map(blockText),
    footer(p.path),
  ]);
};

const homeText = () =>
  join([
    `# ${facts.name}`,
    `${facts.summary} ${facts.notAffiliated}`,
    `## Key facts\n\n${bullets([
      `Price: ${priceRange} for a standard build, fixed before any code is written`,
      "Timeline: 14-day plan, counted from the agreed start date",
      `If late: ${facts.guarantee}`,
      `Ownership: ${facts.ownership}`,
      `Team: ${facts.team}`,
      `Builds: ${facts.builds.join(", ")}`,
    ])}`,
    blockText({ kind: "steps", label: "How it works", items: processSteps }),
    `## Questions\n\n${faqText(homeFaqs)}`,
    `## Pages\n\n${bullets(contentPages.map((p) => `[${p.name}](${p.path}): ${p.metaDescription}`))}`,
    `## Case studies\n\n${bullets(cases.map((c) => caseLine(c.slug)))}`,
    footer("/"),
  ]);

const caseListText = () =>
  join(["# Case studies", `${cases.length} products built by ${facts.name}.`, bullets(cases.map((c) => caseLine(c.slug))), footer("/case-studies")]);

function caseText(slug: string) {
  const c = getCase(slug);
  if (!c) return null;
  const { service, industry } = caseLinks(c.slug);
  // The timeline is left out when the case study doesn't state one: the page's "14 days" is only a default.
  return join([
    `# ${c.name}: ${c.tag}`,
    c.summary,
    c.background,
    bullets([
      industry ? `Industry: [${c.tag}](${industry})` : `Industry: ${c.tag}`,
      `Service: [${service.label}](${service.href})`,
      `Platforms: ${platformsOf(c)}`,
      ...(c.stack ? [`Built with: ${c.stack.join(", ")}`] : []),
      ...(c.timeline ? [`Timeline: ${c.timeline}`] : []),
      "Ownership: 100% code and IP, owned by the client",
    ]),
    `## Challenge\n\n${c.challenge}`,
    `## What we built\n\n${bullets(c.built)}`,
    c.mobile && `## Mobile app\n\n${c.mobile.summary}\n\n${bullets(c.mobile.features)}`,
    c.howItWorks && `## How it works\n\n${c.howItWorks}`,
    c.results && `## Results\n\n${bullets(c.results.map((r) => `${r.value} ${r.label}${r.detail ? ` (${r.detail})` : ""}`))}`,
    `## Outcome\n\n${c.outcome}`,
    footer(`/case-studies/${c.slug}`),
  ]);
}

/** Every page with a text version (also the sitemap). Legal pages are left out: AI tools get the normal page. */
export const textPaths = [
  "/",
  ...contentPages.map((p) => p.path),
  "/case-studies",
  ...cases.map((c) => `/case-studies/${c.slug}`),
];

export function textFor(path: string): string | null {
  if (path === "/") return homeText();
  if (path === "/case-studies") return caseListText();
  if (path.startsWith("/case-studies/")) return caseText(path.slice("/case-studies/".length));
  const page = getContentPage(path);
  if (!page) return null;
  if (page.layout === "guide" && page.updated) return guideText(page);
  if (page.layout === "industry") return industryText(page);
  return contentText(page);
}

/** Short index for /llms.txt */
export const llmsIndex = () =>
  join([
    `# ${facts.name}`,
    `> ${facts.summary} ${facts.notAffiliated}`,
    `## Pages\n\n${bullets(["[Home](/)", ...contentPages.map((p) => `[${p.name}](${p.path}): ${p.metaDescription}`)])}`,
    `## Case studies\n\n${bullets(cases.map((c) => `[${c.name}](/case-studies/${c.slug}): ${c.tag}`))}`,
  ]);
