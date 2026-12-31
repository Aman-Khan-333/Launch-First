"use client";

import Image from "next/image";
import { useState } from "react";
import { adPageFounders, testimonials, type FounderClip } from "@/data/testimonials";
import { Check } from "../icons";
import { VideoCard } from "../Testimonials";
import { SectionHeader } from "../ui";
import { PlayerControls } from "./PlayerControls";

// Everything here is said in the founder's video (their .vtt captions). The quotes are word for word, except that Launch First is "they" in Chris Prouty's.
// The ad page shows only these six, each with its own edit of the video (31 Dec 2026).
type Story = { name: string; hook: string[]; quote: string; facts?: string[]; t: FounderClip };

const STORIES: Story[] = [
  {
    name: "Michael Odamibohin",
    hook: ["Nearly 1,000 sign-ups ", "in\u00a0five\u00a0days."],
    quote: "I was literally hoping I would get about a thousand sign-ups in a month. But it turned out that this has happened in less than a week.",
  },
  {
    name: "Chris Prouty",
    hook: ["Vibe-coded demo to ", "enterprise sales."],
    quote: "They built the actual SaaS product. We were able to sell that product into very large organizations.",
  },
  {
    name: "Godswill Peter",
    hook: ["Skeptical at first. Now ", "ready for investors."],
    quote: "I can confidently say that I have something that I could put in front of even potential investors.",
  },
  {
    name: "Todd Degner",
    hook: ["Built the whole product. ", "Kept the equity."],
    quote: "We’ve been able to bootstrap and build something that’s complete, and keep that equity and ownership in-house.",
  },
  {
    name: "Jason Hole",
    hook: ["From a pub idea to ", "the App Store."],
    quote: "It’s going to be a two-week sprint… this will be delivered on this date, which 99% of the time it was delivered.",
  },
  {
    name: "Estelle Gonzales",
    hook: ["From a paper napkin to ", "a live MVP."],
    quote: "You could come up with multiple MVPs in a short amount of time.",
  },
].map((s) => ({ ...s, t: adPageFounders.find((t) => t.name === s.name)! }));

// The thank-you note
const THANK_YOU: Story = {
  name: "Dionis Taveras",
  hook: ["Launched the app. Then ", "investors came calling."],
  quote: "We got an offer to invest more than what we’re asking.",
  facts: ["Paid jobs already processed, ahead of plan", "Approved on both app stores", "Several offers to buy the company already"],
  t: testimonials.find((t) => t.name === "Dionis Taveras")!,
};

function StoryCard({ s, playing, onPlay }: { s: Story; playing: boolean; onPlay: () => void }) {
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

/** One founder's video on its own, for the thank-you note: Dionis Taveras. */
export function OneFounder() {
  const [playing, setPlaying] = useState(false);
  return (
    <ul className="fn-stories__grid">
      <StoryCard s={THANK_YOU} playing={playing} onPlay={() => setPlaying(true)} />
    </ul>
  );
}

/** The ad page's videos as cards: the video, the hook, their words, who they are. One plays at a time, loaded on tap. */
export function FounderVideo() {
  const [playing, setPlaying] = useState<number | null>(null);

  return (
    <section className="fn-stories container">
      <SectionHeader pill="Founder stories" title="Founders, in their own words" />
      <ul className="fn-stories__grid">
        {STORIES.map((s, i) => (
          <StoryCard key={s.name} s={s} playing={playing === i} onPlay={() => setPlaying(i)} />
        ))}
      </ul>
    </section>
  );
}
