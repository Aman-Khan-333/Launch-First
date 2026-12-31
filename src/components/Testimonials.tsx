"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { headingOf, testimonials as allTestimonials, type FounderClip, type VideoTestimonial } from "@/data/testimonials";
import { MeetCallButton, SectionHeader } from "./ui";

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5.6v12.8c0 .8.87 1.28 1.54.86l10.1-6.4a1 1 0 0 0 0-1.72L9.54 4.74A1 1 0 0 0 8 5.6Z" fill="currentColor" />
    </svg>
  );
}

/** Full screen only (the card draws its own captions, see VideoCard): pin every cue near the bottom.
    Chrome ignores bottom alignment for cues, so each cue's top is worked out from its line count instead.
    Font size matches .v-card__video::cue in globals.css. */
function pinCaptions(video: HTMLVideoElement) {
  const height = window.innerHeight || 1;
  const fontPx = Math.min(52, Math.max(22, window.innerHeight * 0.036));
  const linePct = ((fontPx * 1.4) / height) * 100;
  const bottom = 100 - (Math.max(24, window.innerHeight * 0.035) / height) * 100;
  for (const track of Array.from(video.textTracks)) {
    for (const cue of Array.from(track.cues ?? [])) {
      const c = cue as VTTCue;
      const lines = c.text.split("\n").length;
      c.snapToLines = false;
      c.lineAlign = "start";
      c.line = Math.max(0, bottom - lines * linePct);
    }
    // Chrome keeps the caption on screen where it was; toggling the track redraws it in the new spot
    if (track.mode === "showing") {
      track.mode = "hidden";
      track.mode = "showing";
    }
  }
}

/** `playing` comes from the grid, which plays one video at a time: starting one puts the others back to their thumbnails. */
export function VideoCard({
  t,
  playing,
  onPlay,
  byName = false,
  controls,
  children,
}: {
  /** The "Delivered in" heading and the quote need the full testimonial; with `children`, the clip is enough */
  t: VideoTestimonial | FounderClip;
  playing: boolean;
  onPlay: () => void;
  /** Name and role instead of the "Delivered in" heading (service pages, which make no delivery-time claims) */
  byName?: boolean;
  /** The page's own controls over the video, in place of the browser's (the ad page) */
  controls?: (video: React.RefObject<HTMLVideoElement | null>) => React.ReactNode;
  /** What goes under the video, in place of the heading and quote (the ad page) */
  children?: React.ReactNode;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [caption, setCaption] = useState<string[]>([]);

  // Captions. Chrome lifts its own captions above the controls bar whenever the controls show (paused, hovering),
  // which puts them on the speaker's face. So in the card the track runs "hidden" and we draw the current line
  // ourselves, pinned near the bottom of the frame. In full screen (where our overlay can't follow) Chrome's own
  // captions take over, pinned low. The CC menu still works: picking English or Off is respected.
  useEffect(() => {
    const video = videoRef.current;
    if (!playing || !video || !t.captions) return;
    const tracks = video.textTracks;
    let wanted = true; // viewer's CC choice
    let syncing = false;

    const current = () => tracks[0] ?? null;
    const sync = () => {
      const track = current();
      if (!track) return;
      syncing = true;
      const full = document.fullscreenElement === video;
      if (!wanted) track.mode = "disabled";
      else if (full) {
        track.mode = "showing";
        pinCaptions(video);
      } else track.mode = "hidden";
      syncing = false;
      update();
    };
    const update = () => {
      const track = current();
      const full = document.fullscreenElement === video;
      if (!track || !wanted || full || !track.activeCues) return setCaption([]);
      setCaption(
        Array.from(track.activeCues)
          .map((c) => (c as VTTCue).text)
          .join("\n")
          .split("\n"),
      );
    };
    // The viewer used the CC menu: "showing" means captions on, "disabled" means off
    const onChange = () => {
      if (syncing) return;
      const track = current();
      if (!track) return;
      const full = document.fullscreenElement === video;
      if (track.mode === "showing" && !full) wanted = true;
      else if (track.mode === "disabled") wanted = false;
      else if (track.mode === "showing" && full) wanted = true;
      sync();
    };

    const trackEl = video.querySelector("track");
    sync();
    trackEl?.addEventListener("load", sync);
    tracks.addEventListener("change", onChange);
    const cueTrack = current();
    cueTrack?.addEventListener("cuechange", update);
    document.addEventListener("fullscreenchange", sync);
    window.addEventListener("resize", sync);
    return () => {
      trackEl?.removeEventListener("load", sync);
      tracks.removeEventListener("change", onChange);
      cueTrack?.removeEventListener("cuechange", update);
      document.removeEventListener("fullscreenchange", sync);
      window.removeEventListener("resize", sync);
    };
  }, [playing, t.captions]);

  // "Up next" intro: follows the video's own clock, so it never pauses or delays playback,
  // and comes back if the viewer scrubs to the start.
  const [time, setTime] = useState(0);
  const intro = t.introSeconds ?? 0;
  const introOn = playing && intro > 0 && time > 0.3 && time < intro;

  return (
    <li className="v-card">
      <div className="v-card__media">
        {playing && t.video ? (
          <>
            <video
              ref={videoRef}
              className="v-card__video"
              src={t.video}
              poster={t.thumb}
              controls={!controls}
              autoPlay
              playsInline
              onTimeUpdate={intro ? (e) => setTime(e.currentTarget.currentTime) : undefined}
            >
              {t.captions && <track kind="captions" src={t.captions} srcLang="en" label="English" default />}
            </video>
            {caption.length > 0 && (
              <div className={`v-cap${t.captionsInPicture ? " v-cap--strip" : ""}`} aria-hidden="true">
                {caption.map((line, i) => (
                  <span key={i}>{line}</span>
                ))}
              </div>
            )}
            {controls?.(videoRef)}
            {intro > 0 && (
              <div className={`v-intro${introOn ? " is-on" : ""}`} aria-hidden="true">
                <span className="v-intro__label">
                  <span className="v-intro__dot" />
                  Up next
                </span>
                <span className="v-intro__bar">
                  <span style={{ transform: `scaleX(${Math.min(1, time / intro)})` }} />
                </span>
              </div>
            )}
          </>
        ) : (
          <button
            type="button"
            className="v-card__poster"
            onClick={() => t.video && onPlay()}
            aria-disabled={!t.video}
            aria-label={t.video ? `Play ${t.name}'s video testimonial` : `${t.name}'s video testimonial (coming soon)`}
          >
            <Image className="v-card__thumb" src={t.thumb} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 440px" />
            <span className="v-card__play">
              <PlayIcon />
            </span>
          </button>
        )}
      </div>
      {children ? null : byName ? (
        <h3 className="v-card__title">
          {t.name}
          <span className="v-card__role">{t.role}</span>
        </h3>
      ) : (
        <h3 className="v-card__title">{headingOf(t as VideoTestimonial)}</h3>
      )}
      {children ?? <p className="v-card__quote">{(t as VideoTestimonial).quote}</p>}
    </li>
  );
}

/** Video testimonials: a static grid of call recordings. Rendered at the top of the dark case studies section. */
/** Home page: every founder, with the closing call to action. Service pages pass `names`, their own heading and
    lead, and `byName`; their closing box follows later, so the call to action is left out. */
export function Testimonials({
  names,
  pill = "Testimonials",
  title,
  lead = "Real products shipped in two weeks, trusted by users, backed by investors and built through direct collaboration.",
}: {
  names?: string[];
  pill?: string;
  title?: React.ReactNode;
  lead?: React.ReactNode;
} = {}) {
  const testimonials = names ? allTestimonials.filter((t) => names.includes(t.name)) : allTestimonials;
  const byName = !!names;
  // Index of the card whose video is showing; only one plays at a time
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  return (
    <div className="vids" id="testimonials">
      <div className="container">
        <SectionHeader
          dark
          pill={pill}
          title={
            title ?? (
              <>
                Founders who launched
                <br /> first &amp; kept going.
              </>
            )
          }
          lead={lead}
          titleClass="process__title"
          leadClass="process__lead"
        />
      </div>
      <ul className="vids__grid container">
        {testimonials.map((t, i) => (
          <VideoCard key={t.name} t={t} byName={byName} playing={playingIndex === i} onPlay={() => setPlayingIndex(i)} />
        ))}
      </ul>
      {!byName && (
      <div className="vids__cta container">
        <div>
          <h3 className="vids__cta-title">Get results like these</h3>
          <p className="vids__cta-text">Join the founders already shipping working products with Launch First.</p>
        </div>
        <MeetCallButton />
      </div>
      )}
    </div>
  );
}
