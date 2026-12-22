import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // AVIF first (smaller files, mainly the hero screenshots), WebP for browsers without AVIF
  images: { formats: ["image/avif", "image/webp"] },
  // Self-hosted font (see globals.css). Cached for good, so give the file a new name if the font ever changes.
  async headers() {
    return [
      {
        // Security headers on every page. HSTS leaves out includeSubDomains on purpose: other launchfirst.com
        // subdomains (such as cal.) aren't served from here. No Content-Security-Policy yet: Google Tag Manager,
        // the Meta pixel and the booking widget would each need allowing, so add one with testing on the live site.
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
      {
        source: "/fonts/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Preview copies on vercel.app stay out of search engines; launchfirst.com is not affected.
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  // Pages merged in December 2026 (audits/08-gap-and-structure-review.md): each old address goes to the page or
  // section that now holds its content, so old links and search results keep working. Permanent (308).
  async redirects() {
    const merged: [string, string][] = [
      ["/answers", "/faq"],
      ["/answers/who-owns-the-code", "/faq"],
      ["/answers/what-happens-if-my-mvp-is-late", "/how-it-works#guarantee"],
      ["/answers/who-can-build-a-barber-booking-app", "/industries/booking-apps"],
      ["/answers/who-can-build-a-private-ai-workspace", "/services/ai-mvp"],
      ["/answers/can-you-build-a-personal-finance-app", "/industries#fintech"],
      ["/answers/is-launch-first-the-same-as-launchfirst-group", "/about"],
      ["/industries/fintech", "/industries#fintech"],
      ["/industries/home-services", "/industries#home-services"],
      ["/industries/proptech", "/industries#proptech"],
      ["/industries/wellness", "/industries/health-and-fitness-apps"],
      ["/industries/recruitment", "/industries#recruitment"],
      ["/compare/agency", "/compare#agency"],
      ["/compare/freelancer", "/compare#freelancer"],
      ["/compare/cto", "/compare#cto"],
    ];
    return merged.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
