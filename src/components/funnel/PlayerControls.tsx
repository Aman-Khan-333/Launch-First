"use client";

import { useEffect, useRef, useState } from "react";

const HIDE_MS = 2600; // the bar leaves this long after the last move while the video plays
const SKIP = 5; // seconds, for the arrow keys
const SPEEDS = [1, 1.25, 1.5, 2];

const clock = (s: number) => {
  const n = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
};

const PATHS = {
  play: "M8 5.6v12.8c0 .8.87 1.28 1.54.86l10.1-6.4a1 1 0 0 0 0-1.72L9.54 4.74A1 1 0 0 0 8 5.6Z",
  pause: "M7.5 5h2A1.5 1.5 0 0 1 11 6.5v11A1.5 1.5 0 0 1 9.5 19h-2A1.5 1.5 0 0 1 6 17.5v-11A1.5 1.5 0 0 1 7.5 5Zm7 0h2A1.5 1.5 0 0 1 18 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-2a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 14.5 5Z",
};
const Solid = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} fill="currentColor" />
  </svg>
);
const Line = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

type IosVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

/**
 * The page's own video controls, in the brand green, in place of the browser's. They sit in the card's media box, which
 * is also what goes full screen, so they and the captions come along. (An iPhone only allows its own player there.)
 */
export function PlayerControls({ video: ref, captions }: { video: React.RefObject<HTMLVideoElement | null>; captions: boolean }) {
  const [paused, setPaused] = useState(false);
  const [waiting, setWaiting] = useState(true);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const [volume, setVolume] = useState(1);
  const [cc, setCc] = useState(captions);
  const [speed, setSpeed] = useState(1);
  const [full, setFull] = useState(false);
  const [awake, setAwake] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLInputElement>(null);
  const play = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);

  const wake = () => {
    setAwake(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      // Never from under a resting mouse: the click meant for a button would land on the video
      if (!root.current?.querySelector(".fn-player__bar:hover") || window.matchMedia("(hover: none)").matches) setAwake(false);
    }, HIDE_MS);
  };

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const seek = (to: number) => {
    const v = ref.current;
    if (!v || !v.duration) return;
    v.currentTime = Math.min(v.duration, Math.max(0, to));
    setTime(v.currentTime);
  };
  const mute = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted && v.volume > 0;
    if (!v.muted && !v.volume) v.volume = 1;
  };
  // VideoCard draws the captions and reads the viewer's choice from the track's mode, as it did with the browser's menu
  const toggleCc = () => {
    const track = ref.current?.textTracks[0];
    if (!track) return;
    track.mode = cc ? "disabled" : "showing";
    setCc(!cc);
  };
  const nextSpeed = () => {
    const v = ref.current;
    if (!v) return;
    v.playbackRate = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
  };
  const toggleFull = () => {
    const v = ref.current as IosVideo | null;
    const box = root.current?.parentElement;
    if (!v || !box) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
    else v.webkitEnterFullscreen?.();
  };

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let frame = 0;
    // The green line follows every frame; the clock beside it only needs the second
    const paint = () => {
      const b = bar.current;
      if (b && v.duration) {
        b.value = String(v.currentTime);
        b.style.setProperty("--at", `${(v.currentTime / v.duration) * 100}%`);
      }
    };
    const run = () => {
      paint();
      frame = requestAnimationFrame(run);
    };
    const sync = () => {
      setPaused(v.paused);
      setTime(Math.floor(v.currentTime));
      setLength(v.duration || 0);
      setVolume(v.muted ? 0 : v.volume);
      setSpeed(v.playbackRate);
      const end = v.buffered.length && v.duration ? v.buffered.end(v.buffered.length - 1) / v.duration : 0;
      bar.current?.style.setProperty("--loaded", `${end * 100}%`);
      paint();
    };
    const wait = () => setWaiting(true);
    const go = () => setWaiting(false);
    const onFull = () => setFull(!!document.fullscreenElement && document.fullscreenElement === root.current?.parentElement);
    const all = ["play", "pause", "ended", "timeupdate", "seeked", "durationchange", "volumechange", "ratechange", "progress"];
    all.forEach((e) => v.addEventListener(e, sync));
    v.addEventListener("waiting", wait);
    ["playing", "canplay", "pause", "error"].forEach((e) => v.addEventListener(e, go));
    document.addEventListener("fullscreenchange", onFull);
    if (v.readyState >= 3) go();
    sync();
    run();
    timer.current = window.setTimeout(() => setAwake(false), HIDE_MS);
    play.current?.focus({ preventScroll: true }); // the thumbnail's button has just gone: keyboard users carry on here
    return () => {
      all.forEach((e) => v.removeEventListener(e, sync));
      v.removeEventListener("waiting", wait);
      ["playing", "canplay", "pause", "error"].forEach((e) => v.removeEventListener(e, go));
      document.removeEventListener("fullscreenchange", onFull);
      cancelAnimationFrame(frame);
      clearTimeout(timer.current);
    };
  }, [ref]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    wake();
    const v = ref.current;
    if (!v) return;
    const onVolume = (e.target as HTMLElement).classList.contains("fn-player__volume");
    const key = e.key.toLowerCase();
    if ((key === "arrowleft" || key === "arrowright") && !onVolume) seek(v.currentTime + (key === "arrowright" ? SKIP : -SKIP));
    else if (key === " " && (e.target as HTMLElement).tagName !== "BUTTON") toggle();
    else if (key === "k") toggle();
    else if (key === "m") mute();
    else if (key === "c" && captions) toggleCc();
    else if (key === "f") toggleFull();
    else return;
    e.preventDefault();
  };

  // A tap on a phone brings the bar up first; a mouse click plays or pauses
  const onScreen = (e: React.PointerEvent) => {
    if (e.button) return;
    if (e.pointerType === "mouse") toggle();
    else if (awake && !paused) setAwake(false);
    else if (paused) toggle();
    else wake();
  };

  const shown = awake || paused;
  return (
    <div
      className={`fn-player${shown ? " is-shown" : ""}${paused ? " is-paused" : ""}`}
      ref={root}
      role="group"
      aria-label="Video controls"
      onPointerMove={(e) => e.pointerType === "mouse" && wake()}
      onPointerLeave={(e) => e.pointerType === "mouse" && setAwake(false)}
      onFocus={wake}
      onKeyDown={onKey}
    >
      <div className="fn-player__screen" onPointerUp={onScreen}>
        {waiting && !paused ? (
          <span className="fn-player__wait" role="status" aria-label="Loading" />
        ) : (
          paused && (
            <span className="fn-player__big" aria-hidden="true">
              <Solid d={PATHS.play} />
            </span>
          )
        )}
      </div>
      <div className="fn-player__bar">
        <input
          ref={bar}
          className="fn-player__seek"
          type="range"
          min={0}
          max={length || 1}
          step="any"
          defaultValue={0}
          aria-label="Position in the video"
          aria-valuetext={`${clock(time)} of ${clock(length)}`}
          onChange={(e) => {
            wake();
            seek(Number(e.target.value));
          }}
        />
        <div className="fn-player__row">
          <button type="button" className="fn-player__play" ref={play} aria-label={paused ? "Play" : "Pause"} onClick={toggle}>
            <Solid d={paused ? PATHS.play : PATHS.pause} />
          </button>
          <span className="fn-player__sound">
            <button type="button" aria-label={volume ? "Mute" : "Unmute"} onClick={mute}>
              <Line d={volume ? "M11 5 6.5 9H3v6h3.5L11 19V5Zm4.5 4a4.2 4.2 0 0 1 0 6M18.4 6.2a8.2 8.2 0 0 1 0 11.6" : "M11 5 6.5 9H3v6h3.5L11 19V5Zm5 4.5 5 5m0-5-5 5"} />
            </button>
            <input
              className="fn-player__volume"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              aria-label="Volume"
              style={{ "--at": `${volume * 100}%` } as React.CSSProperties}
              onChange={(e) => {
                const v = ref.current;
                if (!v) return;
                v.volume = Number(e.target.value);
                v.muted = v.volume === 0;
              }}
            />
          </span>
          <span className="fn-player__time">
            {clock(time)} <span>/ {clock(length)}</span>
          </span>
          {captions && (
            <button type="button" className="fn-player__cc" aria-label="Captions" aria-pressed={cc} onClick={toggleCc}>
              CC
            </button>
          )}
          <button type="button" className="fn-player__speed" aria-label={`Speed: ${speed} times`} onClick={nextSpeed}>
            {speed}×
          </button>
          <button type="button" aria-label={full ? "Leave full screen" : "Full screen"} onClick={toggleFull}>
            <Line d={full ? "M9 4v5H4m11-5v5h5M9 20v-5H4m11 5v-5h5" : "M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"} />
          </button>
        </div>
      </div>
    </div>
  );
}
