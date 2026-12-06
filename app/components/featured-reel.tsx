"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { portfolio } from "../data/portfolio";

const noteHoldMs = 2250;
const backspaceBeats = [
  { until: 2, characters: 1, intervalMs: 95 },
  { until: 12, characters: 1, intervalMs: 56 },
  { until: 54, characters: 3, intervalMs: 33 },
  { until: Infinity, characters: 7, intervalMs: 24 },
];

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
  const [erasedCharacters, setErasedCharacters] = useState(0);
  const visibleNoteLength = note.length - erasedCharacters;

  useEffect(() => {
    if (!finished || failed || !note) return;

    let erased = 0;
    let timer: number;

    function backspace() {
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

    timer = window.setTimeout(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setErasedCharacters(note.length);
      } else {
        backspace();
      }
    }, noteHoldMs);

    return () => window.clearTimeout(timer);
  }, [finished, failed, note]);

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
    setErasedCharacters(0);
    setFinished(true);
    if (video.current && document.fullscreenElement === video.current) {
      void document.exitFullscreen().catch(() => {});
    }
  }

  return (
    <section className="scene-section" id="on-screen" aria-labelledby="scene-title">
      <div className="scene-heading">
        <SceneHeading id="scene-title">{title}</SceneHeading>
        <p>“{scene.episode}” · {scene.season} · {scene.role}</p>
      </div>
      <div className="reel-stage" data-finished={finished && !failed}>
        <video ref={video} src={src} controls={started && !finished} playsInline preload="none"
          poster={poster || undefined} aria-label={placeholder ? "Headshot montage" : title} tabIndex={started && !finished ? 0 : -1}
          aria-hidden={!started} onEnded={finish} onPlay={() => setFinished(false)} onError={() => setFailed(true)}>
          {scene.captions && <track kind="captions" src={scene.captions} srcLang="en" label="English" default />}
        </video>
        {!started && !failed && (
          <button type="button" className="reel-cover" onClick={play}>
            {poster && <Image unoptimized src={poster} alt="" fill sizes="(max-width: 700px) 100vw, 90vw" />}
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
            <div className="reel-end-note" data-erased={visibleNoteLength === 0}>
              <div>
                <p id="reel-end-note">
                  <span className="sr-only">{note}</span>
                  <span aria-hidden="true">
                    {note.slice(0, visibleNoteLength)}
                    {erasedCharacters > 0 && (
                      <span className="reel-end-backspace">{note.slice(visibleNoteLength)}</span>
                    )}
                  </span>
                </p>
              </div>
            </div>
            <div className="reel-end-actions">
              <Link href={portfolio.contactLink.href} className="primary-button">{portfolio.contactLink.label}</Link>
              <button ref={replay} type="button" className="text-link" onClick={play}
                aria-describedby="reel-end-note reel-end-title">Replay</button>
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
