import Image from "next/image";

// A guide's cover: its topic colour, an icon and a short phrase from its title (or the PoC > Prototype > MVP steps).
// The same cover is on the guide's card on /blog (BlogIndex.tsx) and at the top of the guide itself (GuidePage.tsx).
// The data is blogTopicList in content/guides.ts.

export type BlogCoverData = { word?: string; sub?: string; flow?: string[]; tag?: string; icon: string };

const ICONS: Record<string, React.ReactNode> = {
  layers: <path d="M4 6h16M4 12h10M4 18h6" />,
  star: <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />,
  bulb: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" />,
  screen: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M3 9h18M8 21h8" />
    </>
  ),
  dollar: <path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" />,
  phone: (
    <>
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  chart: <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  doc: (
    <>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M9 12h7M9 16h5" />
    </>
  ),
  check: <path d="M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" />,
  rocket: <path d="M12 15l-3-3a15 15 0 0 1 9-8.5 1 1 0 0 1 1.5 1.5A15 15 0 0 1 12 15zM9 12H5l2-4h4M12 15v4l4-2v-4" />,
  people: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5" />
    </>
  ),
};

export function BlogCover({ topic, cover: c, size = "card" }: { topic: string; cover: BlogCoverData; size?: "card" | "page" }) {
  return (
    <div className={`bl-cover bl-cover--${topic} bl-cover--${size}`} aria-hidden="true">
      <span className="bl-cover__icon">
        <svg viewBox="0 0 24 24">{ICONS[c.icon]}</svg>
      </span>
      {c.tag && <span className="bl-cover__tag">{c.tag}</span>}
      {c.flow ? (
        <div className="bl-cover__flow">
          {c.flow.map((step, i) => (
            <span key={step} className="bl-cover__step-wrap">
              {i > 0 && <span className="bl-cover__sep">›</span>}
              <span className={i === c.flow!.length - 1 ? "bl-cover__step bl-cover__step--us" : "bl-cover__step"}>{step}</span>
            </span>
          ))}
        </div>
      ) : (
        <div className="bl-cover__word">
          {c.word}
          {c.sub && <small>{c.sub}</small>}
        </div>
      )}
    </div>
  );
}

/** The featured guide's cover ("What is an MVP?"): a big MVP with the green swash, on black. */
export function FeaturedCover({ size = "card" }: { size?: "card" | "page" }) {
  return (
    <div className={`bl-feat__cover bl-feat__cover--${size}`} aria-hidden="true">
      <span className="bl-feat__big">
        MVP
        <Image className="bl-feat__swash" src="/images/swash.png" alt="" width={230} height={60} />
      </span>
    </div>
  );
}
