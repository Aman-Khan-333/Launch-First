import type { MetadataRoute } from "next";
import { facts } from "@/lib/site-facts";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }], // allows Google and all AI crawlers
    sitemap: `${facts.url}/sitemap.xml`,
  };
}
