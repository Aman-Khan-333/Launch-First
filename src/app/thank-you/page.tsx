import type { Metadata } from "next";
import { Suspense } from "react";
import { FunnelFooter, FunnelHeader } from "@/components/funnel/FunnelParts";
import { ThankYou } from "@/components/funnel/ThankYou";
import { HeroGlow } from "@/components/HeroGlow";
import { FUNNEL_SHARE_IMAGE, pageMeta } from "@/lib/meta";

// Where the /mvp form leads: the calendar (?fit=1) or a thank-you note. Not for search engines.
export const metadata: Metadata = {
  ...pageMeta({ title: "Thank you | Launch First", description: "Thanks for telling us about your product.", path: "/thank-you", image: FUNNEL_SHARE_IMAGE }),
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className="fn fn-simple">
      <HeroGlow />
      <FunnelHeader />
      <Suspense fallback={<div className="fn-simple__body" />}>
        <ThankYou />
      </Suspense>
      <FunnelFooter />
    </main>
  );
}
