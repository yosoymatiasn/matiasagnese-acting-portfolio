"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { portfolio } from "../data/portfolio";

const noteHoldMs = 3000;
const backspaceBeats = [
  { until: 2, characters: 1, intervalMs: 95 },
  { until: 12, characters: 1, intervalMs: 56 },
  { until: 54, characters: 3, intervalMs: 33 },
  { until: Infinity, characters: 7, intervalMs: 24 },
];

function ReelEndNote({ note }: { note: string }) {
  const [erasedCharacters, setErasedCharacters] = useState(0);
  const visibleLength = note.length - erasedCharacters;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let erased = 0;
    let timer: number | undefined;

    function backspace() {
      if (!motion.matches) {
        setErasedCharacters(0);
        return;
      }
      if (erased >= note.length) return;
      const beat = backspaceBeats.find(({ until }) => erased < until);
      if (!beat) return;

      // Leave a beat after erasing the smiley before holding Backspace.
      const delay = erased === 2 ? 280 : beat.intervalMs;
      timer = window.setTimeout(() => {
        erased = Math.min(note.length, beat.until, erased + beat.characters);
        setErasedCharacters(erased);
        backspace();
      }, delay);
    }

    if (motion.matches) timer = window.setTimeout(backspace, noteHoldMs);
    return () => window.clearTimeout(timer);
  }, [note]);

  return (
    <div className="reel-end-note" data-erased={visibleLength === 0}>
      <div>
        <p>
          <span className="sr-only">{note}</span>
          <span aria-hidden="true">
            {note.slice(0, visibleLength)}
            {erasedCharacters > 0 && (
              <span className="reel-end-backspace">{note.slice(visibleLength)}</span>
            )}
          </span>
        </p>
      </div>
    </div>
  );
}

export function FeaturedReel({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const SceneHeading = headingLevel === 1 ? "h1" : "h2";
  const EndHeading = headingLevel === 1 ? "h2" : "h3";
  const scene = portfolio.featuredScene;
  const placeholder = !scene.src;
  const src = scene.src || "/reel/headshots-placeholder.mp4";
  const poster = placeholder ? "/reel/headshots-poster.jpg" : scene.poster;
  const title = scene.title;
  const note = scene.endCard.note;
  const video = useRef<HTMLVideoElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const focusOnPlay = useRef(false);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [failed, setFailed] = useState(false);

  useLayoutEffect(() => {
    if (finished && document.activeElement === video.current) {
      replay.current?.focus({ preventScroll: true });
    } else if (started && !finished && focusOnPlay.current) {
      focusOnPlay.current = false;
      video.current?.focus({ preventScroll: true });
    }
  }, [started, finished]);

  function play() {
    const player = video.current;
    if (!player) return;
    if (player.ended) player.currentTime = 0;
    focusOnPlay.current = true;
    setStarted(true);
    setFinished(false);
    void player.play().catch(() => {
      // Native controls remain available if the browser interrupts playback.
    });
  }

  function finish() {
    if (placeholder) return;
    setFinished(true);
    if (video.current && document.fullscreenElement === video.current) {
      void document.exitFullscreen().catch(() => {});
    }
  }

  return (
    <section className="scene-section" id="on-screen" tabIndex={-1} aria-labelledby="scene-title">
      <div className="scene-heading">
        <SceneHeading id="scene-title">{title}</SceneHeading>
        <p>“{scene.episode}” · {scene.season} · {scene.role}</p>
      </div>
      <div className="reel-stage" data-finished={finished && !failed}>
        <video ref={video} src={src} controls={started && !finished} playsInline preload="none"
          poster={poster || undefined} aria-label={placeholder ? "Headshot montage" : title} tabIndex={started && !finished ? 0 : -1}
          aria-hidden={!started || finished || failed} onEnded={finish} onPlay={() => setFinished(false)} onError={() => setFailed(true)}>
          {scene.captions && <track kind="captions" src={scene.captions} srcLang="en" label="English" default />}
        </video>
        {!started && !failed && (
          <button type="button" className="reel-cover" onClick={play}>
            <span className="reel-play">
              <span className="reel-play-icon" aria-hidden="true" />
              <span>{placeholder ? "Play headshot montage" : "Play scene"}</span>
            </span>
          </button>
        )}
        {finished && !failed && (
          <div className="reel-end-card" role="group" aria-labelledby="reel-end-title">
            <EndHeading id="reel-end-title" className="reel-end-title">
              {scene.endCard.invitation}
            </EndHeading>
            {note && <ReelEndNote note={note} />}
            <div className="reel-end-actions">
              <button ref={replay} type="button" className="text-link" onClick={play}
                aria-describedby="reel-end-title">Replay</button>
              <Link href={portfolio.contactLink.href} className="primary-button">{portfolio.contactLink.label}</Link>
            </div>
          </div>
        )}
        {failed && <div className="reel-error" role="status">
          <p>The video couldn’t load here.</p>
          <a href={src}>Open video file</a>
        </div>}
      </div>
      {placeholder && <p className="reel-note">SVU scene coming soon. The headshot montage is a placeholder.</p>}
    </section>
  );
}
