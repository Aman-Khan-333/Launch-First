// The one place for the facts that schema, llms.txt, the facts strip and the AI text version share.
// The written page copy (content/pages.ts and the home page sections) must be kept in step by hand.
export const facts = {
  name: "Launch First",
  url: "https://www.launchfirst.com",
  email: "info@launchfirst.com",
  bookingUrl: "https://cal.launchfirst.com/widget/booking/nSvYccJOPeRIOPtDVT3Q",
  trustpilotUrl: "https://www.trustpilot.com/review/launchfirst.com",
  // Read on Trustpilot on 23 December 2026. Update both numbers when new reviews come in: the badge shows them as written.
  trustpilot: { score: 4.3, reviews: 7 },
  // Official profiles, confirmed by the owner on 21 December 2026. Add Clutch, GoodFirms and the others as they go live.
  profiles: [
    "https://www.linkedin.com/company/launch-first-llc/",
    "https://www.instagram.com/launch_first/",
    "https://www.facebook.com/profile.php?id=61596919490874",
  ],
  summary:
    "Launch First builds working MVPs for startup founders and businesses on a 14-day plan, at a fixed price agreed before any code is written.",
  notAffiliated: "Not affiliated with LaunchFirst Group (launchfirstgroup.com).",
  priceFrom: 4000, // CONFIRM: follows the Terms page
  priceTo: 9000, // CONFIRM: follows the Terms page
  currency: "USD",
  guarantee:
    "If we miss the agreed date for reasons within our control, we keep building at no extra cost until the agreed scope is live.", // CONFIRM: Trustpilot says "the build is free"
  ownership: "You own 100% of the code and IP created for your project, in repositories you control.",
  team: "You work directly with the developers, during US business hours.",
  builds: ["Web apps", "iOS and Android apps", "Dashboards", "AI products"],
};

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
export const priceRange = `${usd(facts.priceFrom)} to ${usd(facts.priceTo)}`;

/** The strip under the headline on service and industry pages. */
export const factStrip = [
  { label: "Price", value: priceRange, note: "Fixed before any code" },
  { label: "Timeline", value: "14-day plan", note: "From the agreed start date" },
  { label: "Ownership", value: "100% yours", note: "Code, design and IP" },
  { label: "If we're late", value: "We keep building", note: "At no extra cost" },
];

/** Page addresses end in a slash (next.config.ts trailingSlash, keyword dashboard rule). Content keeps paths without
    one; add it here when writing a URL out: "/about" -> "/about/", "/industries#fintech" -> "/industries/#fintech". */
export const slashed = (path: string) => {
  const [p, hash] = path.split("#");
  const out = p === "/" || p.endsWith("/") ? p : `${p}/`;
  return hash ? `${out}#${hash}` : out;
};
/** Absolute page URL with the trailing slash. */
export const pageUrl = (path: string) => `${facts.url}${slashed(path)}`;
