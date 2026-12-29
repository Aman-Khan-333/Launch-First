import type { Metadata } from "next";
import { Booked } from "@/components/funnel/Booked";
import { CallTime } from "@/components/funnel/CallTime";
import { FunnelFooter, FunnelHeader, Ticks } from "@/components/funnel/FunnelParts";
import { HeroGlow } from "@/components/HeroGlow";
import { FUNNEL_SHARE_IMAGE, pageMeta } from "@/lib/meta";

// After a booking in the calendar on /thank-you. Not for search engines.
export const metadata: Metadata = {
  ...pageMeta({ title: "You’re booked | Launch First", description: "Your free scope call is booked.", path: "/booked", image: FUNNEL_SHARE_IMAGE }),
  robots: { index: false, follow: false },
};

export default function BookedPage() {
  return (
    <main className="fn fn-simple">
      <HeroGlow />
      <FunnelHeader />
      <div className="fn-simple__body container">
        <h1 className="h1">
          <span className="fn-mark">You’re booked.</span>
        </h1>
        <CallTime />
        <p className="lead">Check your email for the Google Meet link.</p>
        <Ticks
          items={[
            "We’ll talk through your idea and who it’s for",
            "We’ll map the features your first version needs",
            "We’ll agree a fixed price before any code",
          ]}
        />
      </div>
      <FunnelFooter />
      <Booked />
    </main>
  );
}
