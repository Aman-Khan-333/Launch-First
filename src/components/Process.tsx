import { processSteps } from "@/data/process";
import { ProcessTimeline } from "./ProcessTimeline";
import { Pill, PrimaryButton } from "./ui";

export function Process({ more = false }: { more?: boolean }) {
  return (
    <section className="process" id="process" data-nav-dark>
      <div className="process__inner container">
        <div className="process__intro">
          <Pill dark>14-Day Process</Pill>
          <h2 className="h2 process__title">
            From idea to a live
            {/* Kept on phones too, so "product" always starts the second line */}
            <br className="br-always" /> product in 14 days.
          </h2>
          <p className="lead process__lead">
            A clear, low-risk path where the price and scope are settled before the build even starts.
          </p>
          {more && (
            <PrimaryButton href="/how-it-works" className="btn-primary--light pg-process-link">
              See how it works
            </PrimaryButton>
          )}
        </div>
        <ProcessTimeline steps={processSteps} />
      </div>
    </section>
  );
}
