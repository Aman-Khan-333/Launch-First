// Video testimonials: home page (components/Testimonials.tsx), service pages and their plain-text versions for AI tools.
// Kept out of the client component so server code (lib/ai-text.ts) can read the quotes too.

export type VideoTestimonial = {
  /** Heading format: "<Industry> <Project type> Delivered in <time>", e.g. "Mortgage Website Delivered in 10 Days".
      Always starts with the client's industry as a sector name: Fintech, PropTech, Healthcare, SaaS, ClimateTech… */
  industry: string;
  /** One word for the kind of product: Website, Portal, App, Platform, Software… */
  type: string;
  /** Always 14 days or less, e.g. "1 Week", "10 Days", "14 Days" */
  delivered: string;
  quote: string;
  /** Still from the call recording, used as the video thumbnail */
  thumb: string;
  name: string;
  role: string;
  /** Path to the video file, e.g. "/videos/founder-1.mp4". Cards without one show the poster only. */
  video?: string;
  /** WebVTT captions for the video, e.g. "/captions/founder-1.vtt". Shown by default; viewers can switch them off (CC). */
  captions?: string;
  /** Length of the highlight reel at the start of the video, in seconds: the "Up next" badge shows until the founder starts introducing themselves. Omit for no badge. */
  introSeconds?: number;
  /** The picture has its own small captions (a call recording): ours go on a strip over them in the card. */
  captionsInPicture?: boolean;
};

/** What a video card needs to play. The rest is only for pages that show the "Delivered in" heading. */
export type FounderClip = Pick<VideoTestimonial, "name" | "role" | "thumb" | "video" | "captions" | "introSeconds" | "captionsInPicture">;

export const headingOf = (t: VideoTestimonial) => `${t.industry} ${t.type} Delivered in ${t.delivered}`;

// Quotes are the founders' own words from their recorded interviews (fillers removed, agency name left out).
// Delivery times are kept at 14 days or less to match the offer.
// Videos are 720p H.264 compressed from the originals in /Testimonials (kept out of git).
export const testimonials: VideoTestimonial[] = [
  {
    // Blake Wilson, Blake Talks Mortgage (residential mortgage brokerage). May 30 → Aug 6, 2025.
    // Quote is his own words from the recorded interview (fillers removed).
    industry: "Fintech",
    type: "Website",
    delivered: "10 Days",
    quote:
      "I got a better overall site than what tens of thousands of dollars' worth of corporate web development companies would have done.",
    thumb: "/images/testimonials/client-1.jpg",
    video: "/videos/blake-wilson.mp4", // 720p H.264, compressed from the 1.26GB original
    introSeconds: 28, // highlight reel ends; intro starts with "My name is Blake Wilson"
    captions: "/captions/blake-wilson.vtt",
    name: "Blake Wilson",
    role: "Mortgage Broker & Branch Manager, Blake Talks Mortgage",
  },
  {
    // Darin Chase, mortgage lender: the Rev Up Portal (member + consumer portal, blockchain compliance record).
    // Quote is his own words from the recorded interview (fillers removed).
    industry: "PropTech",
    type: "Portal",
    delivered: "12 Days",
    quote:
      "Your team listens to not just me as a customer, but to the members, the actual consumers… And what they come up with many times is better than what I had envisioned.",
    thumb: "/images/testimonials/client-2.jpg",
    video: "/videos/darin-chase.mp4",
    introSeconds: 23, // highlight reel ends; intro starts with "We are a mortgage lending operation"
    captions: "/captions/darin-chase.vtt",
    name: "Darin Chase",
    role: "Mortgage Lender, Rev Up Portal",
  },
  {
    // Dionis Taveras, Rush on Demand: app connecting homeowners with service providers (live on both app stores).
    // Quote is his own words from the recorded interview (fillers removed).
    industry: "Home Services",
    type: "App",
    delivered: "14 Days",
    quote:
      "We have paid jobs already processed. It's actually ahead of time: we were expecting that in Q1 of 2027, and we're already seeing it.",
    thumb: "/images/testimonials/client-3.jpg",
    video: "/videos/dionis-taveras.mp4",
    introSeconds: 27, // highlight reel ends; intro starts with "So, well, my name is Dionis Taveras"
    captions: "/captions/dionis-taveras.vtt",
    name: "Dionis Taveras",
    role: "Founder, Rush on Demand",
  },
  {
    // Estelle Gonzales, 15Fashion (fashion & events inspiration media). Oct 2025 → Aug 2026.
    industry: "Fashion",
    type: "Website",
    delivered: "14 Days",
    quote:
      "A quick turnaround time for multiple ideas, and a very deep bench. You could come up with multiple MVPs in a short amount of time.",
    thumb: "/images/testimonials/client-4.jpg",
    video: "/videos/estelle-gonzales.mp4",
    introSeconds: 25, // highlight reel ends; intro starts with "I've been working with your team now as the creator, founder…"
    captions: "/captions/estelle-gonzales.vtt",
    name: "Estelle Gonzales",
    role: "Founder, 15Fashion",
  },
  {
    // Godswill Peter, Nexus Innovations: field service management app for HVAC, plumbing and electrical trades.
    // Quote is his own words from the recorded interview (fillers removed).
    industry: "SaaS",
    type: "App",
    delivered: "10 Days",
    quote:
      "Sit down with them for fifteen, twenty minutes and you'll end up where I ended up: with a top product on your hands.",
    thumb: "/images/testimonials/client-5.jpg",
    video: "/videos/godswill-peter.mp4",
    introSeconds: 35, // highlight reel ends; intro starts with "Well, I'm Godswill"
    captions: "/captions/godswill-peter.vtt",
    name: "Godswill Peter",
    role: "CEO, Nexus Innovations",
  },
  {
    // Mike Turner, Alamo Tech: fractional CTO who brings the team in to build client MVPs.
    // Quote is his own words from the recorded interview (agency name replaced with "they").
    industry: "Enterprise",
    type: "Software",
    delivered: "14 Days",
    quote:
      "Now you've scaled threefold. I can take on more projects because they're there to back me up, with a whole team ready to rock and roll.",
    thumb: "/images/testimonials/client-6.jpg",
    video: "/videos/mike-turner.mp4",
    introSeconds: 27, // highlight reel ends; intro starts with "Sure. Yeah. Mike Turner"
    captions: "/captions/mike-turner.vtt",
    name: "Mike Turner",
    role: "Fractional CTO, Alamo Tech",
  },
  {
    // Todd Degner, Terravive: AI platform for landscape architects and land-use decisions (beta testing).
    // Quote is his own words from the recorded interview (fillers removed).
    industry: "ClimateTech",
    type: "Platform",
    delivered: "14 Days",
    quote:
      "Because your team is so dynamic and so responsive, we've been able to get to MVP more quickly and cost effectively than I could have dreamed of.",
    thumb: "/images/testimonials/client-7.jpg",
    video: "/videos/todd-degner.mp4",
    introSeconds: 29, // highlight reel ends; intro starts with "…thank you for having me"
    captions: "/captions/todd-degner.vtt",
    name: "Todd Degner",
    role: "Founder, Terravive",
  },
];

// The ad page (/mvp) shows only these six, with its own edits of the videos (31 Dec 2026): each opens with a reel of the
// founder's best lines, up to introSeconds. The home and service pages keep the videos listed above.
const AD_PAGE: (Pick<FounderClip, "name" | "introSeconds"> & Partial<FounderClip>)[] = [
  // crosena.com: AI platform that matches people to scholarships, programmes and jobs abroad (company name from the user, not in the video).
  {
    name: "Michael Odamibohin",
    role: "Founder, Crosena",
    thumb: "/images/testimonials/michael-odamibohin.jpg",
    introSeconds: 45,
  },
  // Role as said in the video: "a fractional chief growth officer". No company is named.
  { name: "Chris Prouty", role: "Fractional Chief Growth Officer", thumb: "/images/testimonials/chris-prouty.jpg", introSeconds: 34 },
  { name: "Godswill Peter", introSeconds: 47 },
  { name: "Todd Degner", introSeconds: 49 },
  { name: "Jason Hole", role: "Founder, Herd", thumb: "/images/testimonials/jason-hole.jpg", introSeconds: 45 },
  { name: "Estelle Gonzales", introSeconds: 39 },
];

export const adPageFounders = AD_PAGE.map((a) => {
  const file = a.name.toLowerCase().replace(" ", "-");
  const known = testimonials.find((t) => t.name === a.name);
  return {
    role: known?.role,
    thumb: known?.thumb,
    ...a,
    video: `/videos/mvp/${file}.mp4`,
    captions: `/captions/mvp/${file}.vtt`,
    captionsInPicture: true,
  } as FounderClip;
});
