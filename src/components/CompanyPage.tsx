import type { ContentPage as Page } from "@/content/types";
import { factStrip } from "@/lib/site-facts";
import { videoSchema } from "@/lib/video-schema";
import { PageCta, PageHeader, trailFor } from "./ContentPage";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Body } from "./GuidePage";
import { JsonLd, faqSchema } from "./JsonLd";
import { Nav } from "./Nav";
import { Pricing } from "./Pricing";
import { TechStack } from "./TechStack";
import { Testimonials } from "./Testimonials";
import { MeetCallButton } from "./ui";

// The company template (layout: "company"): Pricing, How it works (/process) and About. Same look as the service
// and guide pages: centred sections with a pill badge, no headings in a left column. In this order:
//   hero          pill, H1, lead, booking button
//   facts         the dark fact strip (page.facts)
//   price card    the home page's price card with the late guarantee (page.pricing)
//   body          every block, laid out by kind and view as in the guide template (GuidePage.tsx Body)
//   tech stack    page.stack
//   testimonials  the founders named in page.testimonials
//   FAQ, then the closing box (with page.cases as case study cards)
export function CompanyPage({ page }: { page: Page }) {
  return (
    <>
      {page.faqs && <JsonLd data={faqSchema(page.faqs)} />}
      {page.testimonials && <JsonLd data={videoSchema()} />}
      <Nav />
      <main className="pg gd co">
        <PageHeader pill={page.pill} title={page.h1} lead={page.lead} trail={trailFor(page)}>
          <MeetCallButton wrapClassName="pg-head__cta" />
        </PageHeader>

        {page.facts && (
          <dl className="pg-facts pg-facts--dark container">
            {factStrip.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  {f.value}
                  <span>{f.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}

        {page.pricing && (
          <div className="svc-pricing gd-pricing">
            <Pricing guarantee more={false} />
          </div>
        )}

        {page.blocks.map((b) => (
          <Body key={b.label} block={b} />
        ))}

        {page.stack && <TechStack />}

        {page.testimonials && (
          <section className="cases-section svc-vids" data-nav-dark>
            <Testimonials
              names={page.testimonials}
              pill="What founders say"
              title="In their own words."
              lead="From recorded interviews with founders we've built products for."
            />
          </section>
        )}

        {page.faqs && <Faq items={page.faqs} />}
        <PageCta slugs={page.cases} />
      </main>
      <Footer />
    </>
  );
}
