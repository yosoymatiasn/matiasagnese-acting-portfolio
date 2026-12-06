"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { portfolio } from "../data/portfolio";

export function FeaturedReel() {
  const scene = portfolio.featuredScene;
  const placeholder = !scene.src;
  const src = scene.src || "/reel/headshots-placeholder.mp4";
  const poster = placeholder ? "/reel/headshots-poster.jpg" : scene.poster;
  const title = scene.title;
  const video = useRef<HTMLVideoElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [failed, setFailed] = useState(false);

  useLayoutEffect(() => {
    if (finished && document.activeElement === video.current) {
      replay.current?.focus({ preventScroll: true });
    }
  }, [finished]);

  function play() {
    const player = video.current;
    if (!player) return;
    if (player.ended) player.currentTime = 0;
    setStarted(true);
    setFinished(false);
    player.controls = true;
    player.focus();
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
    <section className="scene-section" id="on-screen" aria-labelledby="scene-title">
      <div className="scene-heading">
        <h2 id="scene-title">{title}</h2>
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
            <div className="reel-end-note">
              <div><p id="reel-end-note">{scene.endCard.note}</p></div>
            </div>
            <h3 id="reel-end-title">{scene.endCard.invitation}</h3>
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
