// Every page built from content/pages.ts uses these blocks. The designed page (components/ContentPage.tsx) and the
// plain-text version for AI tools (lib/ai-text.ts) both read the same content, so their facts can't drift apart.
// Text may contain [links](/path) and **bold**.
// id: optional anchor for the section (/page#id), used where an old page now redirects to one section.
// pill: optional label above a section heading (service, guide and industry templates).
// view: how the guide and industry templates show a block, where its kind alone doesn't say (see GuidePage.tsx
// and IndustryPage.tsx): cards (numbered cards), scale (less ↔ more scales), compare (options side by side),
// chips (a row of pills), ready (first version vs takes longer), note (a short note under the previous section),
// group (one of several cards shown together, each with its own list).
export type Block = (
  | { kind: "text"; label: string; paras: string[] }
  | { kind: "list"; label: string; intro?: string; items: string[] }
  | { kind: "steps"; label: string; intro?: string; items: { title: string; body: string }[] }
  | { kind: "table"; label: string; intro?: string; head: string[]; rows: string[][] }
  | { kind: "quote"; label: string; quote: string; by: string }
  // slug and note: the service hub's cards (a case study screenshot, and where the founder is)
  | { kind: "links"; label: string; items: { title: string; href: string; body: string; slug?: string; note?: string }[] }
  // Short feature lists as cards with a green icon tile (icon names: FEATURE_ICONS in components/icons.tsx).
  // With href the whole card is a link, so its body must be plain text.
  | { kind: "features"; label: string; intro?: string; items: { icon: FeatureIcon; title: string; body?: string; href?: string; id?: string }[] }
  // Projects as screenshot cards linking to their case studies (body is plain text: the whole card is a link)
  | { kind: "showcase"; label: string; intro?: string; items: { slug: string; body: string }[] }
) & { id?: string; pill?: string; view?: "cards" | "scale" | "compare" | "chips" | "ready" | "note" | "group" };

export type FeatureIcon =
  | "pen" | "rocket" | "users" | "key" | "shield" | "file" | "message" | "camera" | "sparkles" | "building"
  | "bulb" | "wallet" | "chart" | "trend" | "compass" | "phone" | "calendar" | "heart" | "grid";

export type ContentPage = {
  path: string;
  /** Short name for the sitemap, llms.txt and breadcrumbs */
  name: string;
  metaTitle: string;
  metaDescription: string;
  pill: string;
  h1: string;
  lead: string;
  /** Price / timeline / ownership / guarantee strip under the headline */
  facts?: boolean;
  blocks: Block[];
  /** Case study slugs shown as cards */
  cases?: string[];
  /** Plain text only: also used for FAQ schema */
  faqs?: { q: string; a: string }[];
  /** Guides only (YYYY-MM-DD): shows "Updated ..." and adds Article schema */
  updated?: string;
  /**
   * "service": the service page template (components/ServicePage.tsx), with centred sections in place of the
   * heading-on-the-left rows. It picks blocks by id: work (showcase), who and build (features), process (steps),
   * price (table under the price card), compare (table shown as option cards) and related (links after the FAQ).
   * Keep the blocks in that order, so the plain-text version for AI tools reads in the same order as the page.
   */
  layout?: "service" | "guide" | "industry" | "company";
  /** Guides: 3 to 5 short takeaways, shown in the black card under the headline */
  takeaways?: string[];
  /** Guides: show the home page's price card (the two cost guides only) */
  pricing?: boolean;
  /** Company template: show the tech stack section */
  stack?: boolean;
  /** Names of the founders whose video testimonials are shown (data/testimonials.ts) */
  testimonials?: string[];
};
