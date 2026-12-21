import type { ContentPage } from "@/content/types";
import { facts } from "@/lib/site-facts";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

// Put <JsonLd data={organizationSchema} /> and <JsonLd data={serviceSchema} /> on the homepage.
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${facts.url}/#organization`,
  name: facts.name,
  url: facts.url,
  logo: `${facts.url}/images/logo-black-474.png`,
  email: facts.email,
  description: facts.summary,
  disambiguatingDescription: facts.notAffiliated,
  sameAs: [facts.trustpilotUrl, ...facts.profiles], // add new profiles in site-facts.ts
};

// The 8 countries in audits/05-keyword-map.md. We work remotely, so this lists where clients are, not offices.
const areaServed = ["United States", "United Kingdom", "Canada", "Australia", "Ireland", "New Zealand", "Singapore", "United Arab Emirates"].map(
  (name) => ({ "@type": "Country", name }),
);

const offers = {
  "@type": "Offer",
  priceSpecification: {
    "@type": "PriceSpecification",
    minPrice: facts.priceFrom,
    maxPrice: facts.priceTo,
    priceCurrency: facts.currency,
  },
};

export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "14-day MVP development",
  serviceType: "MVP development",
  description: `${facts.summary} ${facts.ownership}`,
  provider: { "@id": `${facts.url}/#organization` },
  areaServed,
  offers,
};

// The site itself (home page). No SearchAction: the site has no search.
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${facts.url}/#website`,
  url: facts.url,
  name: facts.name,
  inLanguage: "en",
  publisher: { "@id": `${facts.url}/#organization` },
};

// One per service page (/services/*), from that page's own name and description.
export const servicePageSchema = (p: ContentPage) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: p.metaTitle.replace(/ \| Launch First$/, ""),
  serviceType: p.name,
  description: p.metaDescription,
  url: `${facts.url}${p.path}`,
  provider: { "@id": `${facts.url}/#organization` },
  areaServed,
  offers,
});

// The trail from the home page to this page, matching the site's own sections.
export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: `${facts.url}${t.path === "/" ? "" : t.path}`,
  })),
});

// Use only for questions and answers that are visible on the page.
export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

// Guides: tells Google the publisher and the date the guide was last checked.
export const articleSchema = (p: ContentPage) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: p.metaTitle.replace(/ \| Launch First$/, ""),
  description: p.metaDescription,
  datePublished: p.updated,
  dateModified: p.updated,
  mainEntityOfPage: `${facts.url}${p.path}`,
  image: `${facts.url}/images/og/launch-first-og.png`,
  author: { "@id": `${facts.url}/#organization` },
  publisher: { "@id": `${facts.url}/#organization` },
});
