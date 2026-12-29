"use client";

import Image from "next/image";
import { useState } from "react";
import { adPageFounders, testimonials } from "@/data/testimonials";
import { Check } from "../icons";
import { VideoCard } from "../Testimonials";
import { SectionHeader } from "../ui";
import { PlayerControls } from "./PlayerControls";

// Everything here is said in the founder's video (public/captions/<name>.vtt). The quotes are word for word, except Mike Turner's: "they’re" stands in for the agency's name.
// The first story leads: on wide screens it takes a whole row and shows its facts.
const STORIES = [
  {
    name: "Dionis Taveras",
    hook: ["Launched the app. Then ", "investors came calling."],
    quote: "We got an offer to invest more than what we’re asking.",
    facts: ["Paid jobs already processed, ahead of plan", "Approved on both app stores", "Several offers to buy the company already"],
  },
  {
    name: "Chris Prouty",
    hook: ["Lovable for a hobby. ", "Not for a business."],
    quote: "While vibe coding is great to create proofs of concept or mockups, once you try to sell it, things start to fall apart.",
  },
  {
    name: "Ide Ehigiato",
    hook: ["AI can write code. ", "They got the vision."],
    quote: "You can get AI to code for you these days. But you really want the human element.",
  },
  {
    name: "Jason Hole",
    hook: ["From a pub idea to ", "the App Store."],
    quote: "It’s going to be a two-week sprint… this will be delivered on this date, which 99% of the time it was delivered.",
  },
  {
    name: "Todd Degner",
    hook: ["Built the whole product. ", "Kept the equity."],
    quote: "We’ve been able to bootstrap and build something that’s complete, and keep that equity and ownership in-house.",
  },
  {
    name: "Godswill Peter",
    hook: ["Skeptical at first. Now ", "ready for investors."],
    quote: "I have something that I could put in front of even potential investors and say, look, this thing right here, it works.",
  },
  {
    name: "Blake Wilson",
    hook: ["So good, the ", "parent company copied it."],
    quote: "My parent company has stolen a good few parts of my website and put it onto theirs, with my permission, of course.",
  },
  {
    name: "Darin Chase",
    hook: ["Left a slow dev team. Now ", "ships weekly."],
    quote: "My expectations were not just met but exceeded.",
  },
  {
    name: "Estelle Gonzales",
    hook: ["From a paper napkin to ", "a live MVP."],
    quote: "You could come up with multiple MVPs in a short amount of time.",
  },
  {
    name: "Mike Turner",
    hook: ["A fractional CTO’s ", "go-to build team."],
    quote: "I can take on more projects now because they’re there to back me up.",
  },
].map((s) => ({ ...s, t: [...testimonials, ...adPageFounders].find((t) => t.name === s.name)! }));

function Story({ s, playing, onPlay }: { s: (typeof STORIES)[number]; playing: boolean; onPlay: () => void }) {
  return (
    <VideoCard t={s.t} playing={playing} onPlay={onPlay} controls={(v) => <PlayerControls video={v} captions={!!s.t.captions} />}>
      <div className="fn-story">
        <h3>
          {s.hook[0]}
          <span className="fn-mark">{s.hook[1]}</span>
        </h3>
        <blockquote>“{s.quote}”</blockquote>
        {s.facts && (
          <ul className="fn-story__facts">
            {s.facts.map((f) => (
              <li key={f}>
                <span className="fn-ticks__icon">
                  <Check />
                </span>
                {f}
              </li>
            ))}
          </ul>
        )}
        <div className="fn-story__who">
          <Image src={s.t.thumb} alt="" width={96} height={96} sizes="96px" />
          <span>
            <b>{s.name}</b>
            {s.t.role}
          </span>
        </div>
      </div>
    </VideoCard>
  );
}

/** One founder's video on its own, for the thank-you note: the first story. */
export function OneFounder() {
  const [playing, setPlaying] = useState(false);
  return (
    <ul className="fn-stories__grid">
      <Story s={STORIES[0]} playing={playing} onPlay={() => setPlaying(true)} />
    </ul>
  );
}

/** Every founder's video as a card: the video, the hook, their words, who they are. One plays at a time, loaded on tap. */
export function FounderVideo() {
  const [playing, setPlaying] = useState<number | null>(null);

  return (
    <section className="fn-stories container">
      <SectionHeader pill="Founder stories" title="Founders, in their own words" />
      <ul className="fn-stories__grid">
        {STORIES.map((s, i) => (
          <Story key={s.name} s={s} playing={playing === i} onPlay={() => setPlaying(i)} />
        ))}
      </ul>
    </section>
  );
}
