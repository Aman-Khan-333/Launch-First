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
import { JsonLd, organizationSchema, serviceSchema, websiteSchema } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { Pricing } from "@/components/Pricing";
import { Process } from "@/components/Process";

// Main keyword: "MVP development company" (see audits/05-keyword-map.md). /services/mvp-development owns "MVP development services".
export const metadata: Metadata = pageMeta({
  title: "MVP Development Company: Fixed Price, 14 Days | Launch First",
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
      <Nav />
      <Hero />
      <Stats />
      <Concerns />
      <CaseStudies />
      <Approach />
      <Comparison />
      <Process more />
      <Pricing />
      <GetPricing />
      <Faq more />
      <Footer />
    </main>
  );
}
