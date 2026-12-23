import { testimonials } from "@/data/testimonials";
import { facts } from "./site-facts";

// VideoObject for the founder testimonial videos shown on the page (home and service pages).
// uploadDate = the day each video was added to the site (git history: Blake Wilson 11 Nov 2026, the rest 13 Nov 2026).
const UPLOADED: Record<string, string> = { "Blake Wilson": "2026-11-11" };

export const videoSchema = () => ({
  "@context": "https://schema.org",
  "@graph": testimonials
    .filter((t) => t.video)
    .map((t) => ({
      "@type": "VideoObject",
      name: `${t.name}, ${t.role}, on working with Launch First`,
      description: t.quote,
      thumbnailUrl: `${facts.url}${t.thumb}`,
      contentUrl: `${facts.url}${t.video}`,
      uploadDate: UPLOADED[t.name] ?? "2026-11-13",
      inLanguage: "en",
    })),
});
