// Every page built from content/pages.ts uses these blocks. The designed page (components/ContentPage.tsx) and the
// plain-text version for AI tools (lib/ai-text.ts) both read the same content, so their facts can't drift apart.
// Text may contain [links](/path) and **bold**.
// id: optional anchor for the section (/page#id), used where an old page now redirects to one section.
export type Block = (
  | { kind: "text"; label: string; paras: string[] }
  | { kind: "list"; label: string; intro?: string; items: string[] }
  | { kind: "steps"; label: string; items: { title: string; body: string }[] }
  | { kind: "table"; label: string; intro?: string; head: string[]; rows: string[][] }
  | { kind: "quote"; label: string; quote: string; by: string }
  | { kind: "links"; label: string; items: { title: string; href: string; body: string }[] }
  // Short feature lists as cards with a green icon tile (icon names: FEATURE_ICONS in components/icons.tsx)
  | { kind: "features"; label: string; intro?: string; items: { icon: FeatureIcon; title: string; body?: string }[] }
  // Projects as screenshot cards linking to their case studies (body is plain text: the whole card is a link)
  | { kind: "showcase"; label: string; intro?: string; items: { slug: string; body: string }[] }
) & { id?: string };

export type FeatureIcon =
  | "pen" | "rocket" | "users" | "key" | "shield" | "file" | "message" | "camera" | "sparkles" | "building"
  | "bulb" | "wallet" | "chart" | "trend" | "compass";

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
};
