import type { MetadataRoute } from "next";
import { getContentPage } from "@/content/pages";
import { textPaths } from "@/lib/ai-text";
import { facts } from "@/lib/site-facts";

// lastmod tells search engines when a page last really changed, so keep these dates honest:
// - guides use their own "Updated" date (content/guides.ts)
// - the legal pages use the "Last updated" date shown on them
// - every other page was rewritten in the December 2026 restructure; move SITE_UPDATED forward when pages change
const SITE_UPDATED = "2026-12-22";
const LEGAL_UPDATED = "2026-11-25";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = textPaths.map((p) => ({ path: p, date: getContentPage(p)?.updated ?? SITE_UPDATED }));
  const legal = ["/terms", "/privacy"].map((p) => ({ path: p, date: LEGAL_UPDATED }));
  return [...pages, ...legal].map(({ path, date }) => ({
    url: facts.url + (path === "/" ? "" : path),
    lastModified: date,
  }));
}
