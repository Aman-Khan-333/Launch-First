import type { Metadata } from "next";

// One place for each page's title, description, canonical link and share preview (Open Graph and X/Twitter),
// so a link shared on LinkedIn, Slack, WhatsApp or X shows the right title, text and image.
export const SHARE_IMAGE = {
  url: "/images/og/launch-first-og.png",
  width: 1200,
  height: 630,
  alt: "Launch First: MVP development for startups. Fixed price, $4,000 to $9,000.",
};

export function pageMeta({
  title,
  description,
  path,
  type = "website",
  updated,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** YYYY-MM-DD, guides only */
  updated?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Launch First",
      locale: "en_US",
      images: [SHARE_IMAGE],
      ...(type === "article" ? { type: "article", modifiedTime: updated } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE.url] },
  };
}
