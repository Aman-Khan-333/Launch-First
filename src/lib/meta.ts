import type { Metadata } from "next";
import { slashed } from "./site-facts";

// One place for each page's title, description, canonical link and share preview (Open Graph and X/Twitter),
// so a link shared on LinkedIn, Slack, WhatsApp or X shows the right title, text and image.
export const SHARE_IMAGE = {
  url: "/images/og/launch-first-og.png",
  width: 1200,
  height: 630,
  alt: "Launch First: MVP development for startups. Fixed price, $4,000 to $9,000.",
};

/** The ad pages (/mvp, /thank-you, /booked): no price range, so nothing argues with the one price on /mvp. */
export const FUNNEL_SHARE_IMAGE = {
  url: "/images/og/launch-first-mvp-og.png",
  width: 1200,
  height: 630,
  alt: "Launch First: we’ll build your MVP. Live in 14 days, or we work free.",
};

export function pageMeta({
  title,
  description,
  path,
  type = "website",
  updated,
  image = SHARE_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** YYYY-MM-DD, guides only */
  updated?: string;
  image?: typeof SHARE_IMAGE;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: slashed(path) },
    openGraph: {
      title,
      description,
      url: slashed(path),
      siteName: "Launch First",
      locale: "en_US",
      images: [image],
      ...(type === "article" ? { type: "article", modifiedTime: updated } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
