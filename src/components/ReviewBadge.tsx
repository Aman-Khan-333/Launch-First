import { facts } from "@/lib/site-facts";

/** Trustpilot score under the hero headline: five green star boxes (the last one part-filled), the score and the
    review count, linking to the profile. The numbers come from site-facts.ts. */
// Hidden for now (owner, 23 Dec 2026). Set to true to show the badge again on home and the service pages.
const SHOW = false;

export function ReviewBadge({ className = "" }: { className?: string }) {
  if (!SHOW) return null;
  const { score, reviews } = facts.trustpilot;
  return (
    <a
      className={`rbadge ${className}`}
      href={facts.trustpilotUrl}
      target="_blank"
      rel="noopener"
      aria-label={`Rated ${score} out of 5 on Trustpilot from ${reviews} reviews`}
    >
      <span className="rbadge__stars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => {
          const fill = Math.max(0, Math.min(1, score - i));
          return (
            <span key={i} className="rbadge__star" style={{ "--fill": `${fill * 100}%` } as React.CSSProperties}>
              <svg viewBox="0 0 24 24">
                <path d="M12 2.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.7l7.1-.6z" />
              </svg>
            </span>
          );
        })}
      </span>
      <span className="rbadge__text">
        <strong>{score.toFixed(1)}</strong> from {reviews} reviews on <strong>Trustpilot</strong>
      </span>
    </a>
  );
}
