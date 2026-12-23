// Each case study links to the service it shows, and to its industry page or section when there is one, so the
// proof sends readers (and search engines) on to the pages that sell. Used by the case study page and its text version.

type PageLink = { label: string; href: string };

const SERVICE = {
  mobile: { label: "Mobile app MVP development", href: "/services/mvp-app-development" },
  web: { label: "SaaS and web app MVP development", href: "/services/saas-mvp-development" },
  ai: { label: "AI MVP development", href: "/services/ai-mvp-development" },
} satisfies Record<string, PageLink>;

const INDUSTRY = {
  booking: "/industries/booking-apps",
  fintech: "/industries/fintech-mvp",
  proptech: "/industries#proptech",
  wellness: "/industries/health-and-fitness-apps",
  recruitment: "/industries#recruitment",
};

const links: Record<string, { service: PageLink; industry?: string }> = {
  fade: { service: SERVICE.mobile, industry: INDUSTRY.booking },
  "fresh-pass": { service: SERVICE.mobile, industry: INDUSTRY.booking },
  herd: { service: SERVICE.mobile },
  "my-focus-5": { service: SERVICE.mobile },
  oyf: { service: SERVICE.mobile, industry: INDUSTRY.fintech },
  "food-prediction-app": { service: SERVICE.ai, industry: INDUSTRY.wellness },
  "eye-detect": { service: SERVICE.ai, industry: INDUSTRY.wellness },
  kynos: { service: SERVICE.web, industry: INDUSTRY.wellness },
  "championship-life": { service: SERVICE.ai, industry: INDUSTRY.wellness },
  "data-capture": { service: SERVICE.web, industry: INDUSTRY.proptech },
  "prime-roster": { service: SERVICE.web, industry: INDUSTRY.recruitment },
  govbeacon: { service: SERVICE.web, industry: INDUSTRY.fintech },
  "beneficiary-platform": { service: SERVICE.web, industry: INDUSTRY.fintech },
  flightpath: { service: SERVICE.web },
  "imacitizen-theorist": { service: SERVICE.web },
  safetynexus: { service: SERVICE.ai },
  terravive: { service: SERVICE.ai },
  "invenci-ai-gateway": { service: SERVICE.ai },
};

/** The service a case study shows (MVP development when it isn't mapped), and its industry link if any. */
export function caseLinks(slug: string): { service: PageLink; industry?: string } {
  return links[slug] ?? { service: { label: "MVP development", href: "/services/mvp-development" } };
}
