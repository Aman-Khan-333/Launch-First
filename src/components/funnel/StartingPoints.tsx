import { Check } from "../icons";

/* A small picture of each situation. Illustrations only: hidden from screen readers, the card's text says the same. */

const Line = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

function Idea() {
  return (
    <div className="fn-scene fn-scene--idea" aria-hidden="true">
      <div className="fn-window">
        <p className="fn-window__bar">
          <i />
          <i />
          <i />
          <span>Your idea</span>
        </p>
        <div className="fn-sketch">
          <span className="fn-sketch__bulb">
            <Line d="M9.8 15.4c0-.9-.5-1.5-1.1-2.1a5.5 5.5 0 1 1 6.6 0c-.6.6-1.1 1.2-1.1 2.1M9.8 18.2h4.4M10.8 20.8h2.4" />
          </span>
          <span className="fn-sketch__dots" />
          <span className="fn-sketch__phone">
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
    </div>
  );
}

function Prototype() {
  return (
    <div className="fn-scene fn-scene--proto" aria-hidden="true">
      <div className="fn-window">
        <p className="fn-window__bar">
          <span>Your prototype</span>
          <b>Blueprint</b>
        </p>
        <div className="fn-blueprint">
          <ul>
            {["Lovable", "Replit", "Bolt"].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <svg className="fn-blueprint__wires" viewBox="0 0 34 92" fill="none" stroke="#d3d9ce" strokeWidth="1.5">
            <path d="M0 13c20 0 12 33 34 33M0 46h34M0 79c20 0 12-33 34-33" />
          </svg>
          <span className="fn-blueprint__plan">
            <svg viewBox="0 0 92 70" fill="none" stroke="#000" strokeWidth="1.8" strokeLinecap="round">
              <rect x="1" y="1" width="90" height="68" rx="6" />
              <path d="M1 15h90M10 28h26M10 37h18" />
              <rect x="48" y="25" width="33" height="34" rx="4" />
              <rect x="10" y="48" width="24" height="10" rx="3" fill="#97fc57" stroke="none" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

function Stalled() {
  return (
    <div className="fn-scene fn-scene--stalled" aria-hidden="true">
      <div className="fn-window">
        <p className="fn-window__bar">
          <span>Your new build</span>
          <b>Agreed</b>
        </p>
        <div className="fn-bars">
          <p>
            Last build <em>Stalled</em>
          </p>
          <span className="fn-bars__track is-stalled">
            <i />
          </span>
          <p>
            New build <span>Day 14</span>
          </p>
          <span className="fn-bars__track">
            <i />
            <b>
              <Check />
            </b>
          </span>
        </div>
      </div>
    </div>
  );
}

function Deadline() {
  return (
    <div className="fn-scene fn-scene--date" aria-hidden="true">
      <div className="fn-window">
        <p className="fn-window__bar">
          <i />
          <i />
          <i />
          <span>yourproduct.com</span>
          <b className="fn-live">Live</b>
        </p>
        {/* Three weeks: 14 build days in green, the flag on the last one */}
        <div className="fn-days">
          {Array.from({ length: 21 }, (_, i) =>
            i === 18 ? (
              <b key={i}>
                <Line d="M6 21V4M6 5h12l-3 4 3 4H6" />
              </b>
            ) : (
              <i key={i} className={i > 3 && i < 18 ? "is-on" : undefined} />
            ),
          )}
        </div>
      </div>
      <span className="fn-owned">
        <Check /> Ready for your pitch
      </span>
    </div>
  );
}

const POINTS = [
  {
    Scene: Idea,
    icon: "M17 3.5a2.12 2.12 0 0 1 3 3L8 18.5 4 19.5l1-4ZM14.5 6l3 3",
    title: "You have an idea",
    body: "No tech skills or specs needed. We turn it into a written plan, and you see your screens by day 3.",
  },
  {
    Scene: Prototype,
    icon: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8ZM14 3v5h5M9 14.5l2 2 4-4",
    title: "You have a prototype",
    body: "Built it in Lovable, Replit or Bolt? That’s the blueprint. We build the real app from it.",
  },
  {
    Scene: Stalled,
    icon: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94Z",
    title: "Your last build stalled",
    body: "Paid a developer and never got to launch? This time the price is fixed and the date is guaranteed.",
  },
  {
    Scene: Deadline,
    icon: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09ZM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2ZM9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",
    title: "You have a date to hit",
    body: "Investor meeting or demo day coming up? Walk in with a live product, built in 14 days.",
  },
];

/** The four places a founder can be starting from. On phones, a short list without the pictures. */
export function StartingPoints() {
  return (
    <ul className="fn-where container">
      {POINTS.map(({ Scene, icon, title, body }) => (
        <li key={title} className="concern">
          <Scene />
          <div className="fn-where__text">
            <h3>
              {title}
              <Line d={icon} />
            </h3>
            <p>{body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
