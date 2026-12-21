import { contentPages, getContentPage } from "@/content/pages";
import type { Block, ContentPage } from "@/content/types";
import { cases, getCase, platformsOf } from "@/data/cases";
import { homeFaqs } from "@/data/faqs";
import { processSteps } from "@/data/process";
import { caseLinks } from "./case-links";
import { facts, factStrip, priceRange } from "./site-facts";

// Plain-text (markdown) version of each page for AI tools: same link, same facts, simpler format.
// middleware.ts serves these when ChatGPT, Claude or Perplexity opens a page for a person.

const u = (path: string) => facts.url + (path === "/" ? "" : path);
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
      return `${title}\n\n${b.items.map((s, i) => `${i + 1}. **${s.title}:** ${s.body}`).join("\n")}`;
    case "table":
      return [title, b.intro, [b.head, b.head.map(() => "---"), ...b.rows].map((r) => `| ${r.join(" | ")} |`).join("\n")]
        .filter(Boolean)
        .join("\n\n");
    case "quote":
      return `${title}\n\n> "${b.quote}"\n> ${b.by}`;
    case "links":
      return `${title}\n\n${bullets(b.items.map((l) => `[${l.title}](${l.href}): ${l.body}`))}`;
    case "features":
      return [title, b.intro, bullets(b.items.map((f) => (f.body ? `**${f.title}:** ${f.body}` : f.title)))].filter(Boolean).join("\n\n");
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

const contentText = (p: ContentPage) =>
  join([
    `# ${p.h1}`,
    p.lead,
    p.facts && `## Key facts\n\n${bullets(factStrip.map((f) => `${f.label}: ${f.value}. ${f.note}.`))}`,
    ...p.blocks.map(blockText),
    p.cases && `## Related case studies\n\n${bullets(p.cases.map(caseLine))}`,
    p.faqs && `## Questions\n\n${faqText(p.faqs)}`,
    p.updated && `Updated: ${p.updated}`,
    footer(p.path),
  ]);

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
  return page ? contentText(page) : null;
}

/** Short index for /llms.txt */
export const llmsIndex = () =>
  join([
    `# ${facts.name}`,
    `> ${facts.summary} ${facts.notAffiliated}`,
    `## Pages\n\n${bullets(["[Home](/)", ...contentPages.map((p) => `[${p.name}](${p.path}): ${p.metaDescription}`)])}`,
    `## Case studies\n\n${bullets(cases.map((c) => `[${c.name}](/case-studies/${c.slug}): ${c.tag}`))}`,
  ]);
