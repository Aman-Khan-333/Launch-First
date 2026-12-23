import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page address ends in a slash (/about/), as the keyword dashboard's page plan specifies (audits/14-dashboard-alignment-plan.md).
  // Next.js sends the old form (/about) to the new one with a permanent redirect.
  trailingSlash: true,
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
      ["/answers/what-happens-if-my-mvp-is-late", "/process#guarantee"],
      ["/answers/who-can-build-a-barber-booking-app", "/industries/booking-apps"],
      ["/answers/who-can-build-a-private-ai-workspace", "/services/ai-mvp-development"],
      ["/answers/can-you-build-a-personal-finance-app", "/industries/fintech-mvp"],
      ["/answers/is-launch-first-the-same-as-launchfirst-group", "/about"],
      ["/industries/fintech", "/industries/fintech-mvp"],
      ["/industries/home-services", "/industries#home-services"],
      ["/industries/proptech", "/industries#proptech"],
      ["/industries/wellness", "/industries/health-and-fitness-apps"],
      ["/industries/recruitment", "/industries#recruitment"],
      ["/compare/agency", "/compare#agency"],
      ["/compare/freelancer", "/compare#freelancer"],
      ["/compare/cto", "/compare#cto"],
    ];
    // Moved 23 December 2026 to the keyword dashboard's addresses (audits/14-dashboard-alignment-plan.md).
    const moved: [string, string][] = [
      ["/guides", "/blog"],
      ["/guides/what-is-an-mvp", "/blog/what-is-an-mvp"],
      ["/guides/how-to-build-an-mvp", "/blog/mvp-development-process"],
      ["/guides/mvp-examples", "/blog/mvp-examples"],
      ["/guides/mvp-scope-template", "/blog/mvp-template"],
      ["/guides/mvp-development-cost", "/pricing/mvp-cost"],
      ["/guides/app-development-cost", "/pricing/mvp-app-cost"],
      ["/guides/mvp-vs-prototype-vs-poc", "/compare/prototype-vs-mvp"],
      ["/services/mobile-app-mvp", "/services/mvp-app-development"],
      ["/services/web-app-mvp", "/services/saas-mvp-development"],
      ["/services/ai-mvp", "/services/ai-mvp-development"],
      ["/how-it-works", "/process"],
    ];
    // Destinations end in a slash so each old address takes one hop, not two.
    const slash = (d: string) => (d.includes("#") ? d.replace("#", "/#") : `${d}/`);
    return [...merged, ...moved].map(([source, destination]) => ({ source, destination: slash(destination), permanent: true }));
  },
};

export default nextConfig;
