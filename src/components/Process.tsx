import { processSteps } from "@/data/process";
import { ProcessTimeline } from "./ProcessTimeline";
import { Pill, PrimaryButton } from "./ui";

/** Home page and /process use the default heading; service pages pass their own title and lead. */
export function Process({
  more = false,
  pill = "14-Day Process",
  title,
  lead = "A clear, low-risk path where the price and scope are settled before the build even starts.",
  steps,
  children,
}: {
  more?: boolean;
  /** The badge above the heading (guides pass their own) */
  pill?: string;
  title?: React.ReactNode;
  lead?: React.ReactNode;
  /** A page's own steps (service pages); the 14-day steps by default */
  steps?: { title: string; body: string }[];
  /** The ad page's button: under the lead, or after the steps once the section is stacked (one shows at a time) */
  children?: React.ReactNode;
}) {
  return (
    <section className="process" id="process" data-nav-dark>
      <div className="process__inner container">
        <div className="process__intro">
          <Pill dark>{pill}</Pill>
          <h2 className="h2 process__title">
            {title ?? (
              <>
                From idea to a live
                {/* Kept on phones too, so "product" always starts the second line */}
                <br className="br-always" /> product in 14 days.
              </>
            )}
          </h2>
          <p className="lead process__lead">{lead}</p>
          {more && (
            <PrimaryButton href="/process" className="btn-primary--light pg-process-link">
              See how it works
            </PrimaryButton>
          )}
          {children && <div className="process__beside">{children}</div>}
        </div>
        <ProcessTimeline steps={steps ? steps.map((st, i) => ({ n: `${String(i + 1).padStart(2, "0")}.`, ...st })) : processSteps} />
        {children && <div className="process__after">{children}</div>}
      </div>
    </section>
  );
}
