import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Approach } from "@/components/Approach";
import { CaseStudies } from "@/components/CaseStudies";
import { Comparison } from "@/components/Comparison";
import { Concerns, Stats } from "@/components/Concerns";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { GetPricing } from "@/components/GetPricing";
import { Hero } from "@/components/Hero";
import { JsonLd, faqSchema, organizationSchema, serviceSchema, websiteSchema } from "@/components/JsonLd";
import { TechStack } from "@/components/TechStack";
import { homeFaqs } from "@/data/faqs";
import { videoSchema } from "@/lib/video-schema";
import { Nav } from "@/components/Nav";
import { Pricing } from "@/components/Pricing";
import { Process } from "@/components/Process";

// Main keyword: "MVP development company" (see audits/05-keyword-map.md). /services/mvp-development owns "MVP development services".
export const metadata: Metadata = pageMeta({
  title: "MVP Development Company: Launch Your MVP in 14 Days | Launch First",
  description:
    "Launch First is an MVP development company for startups. A working product on a 14-day plan, at a fixed price of $4,000 to $9,000. You own the code.",
  path: "/",
});

export default function Home() {
  return (
    <main>
      <JsonLd data={organizationSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={faqSchema(homeFaqs)} />
      <JsonLd data={videoSchema()} />
      <Nav />
      <Hero />
      <Stats />
      <Concerns />
      <CaseStudies />
      <Approach />
      <Comparison />
      <TechStack title="The tech stack behind your MVP." />
      <Process more />
      <Pricing />
      <GetPricing />
      <Faq more />
      <Footer />
    </main>
  );
}
