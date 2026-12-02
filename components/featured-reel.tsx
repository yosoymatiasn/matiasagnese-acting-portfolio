"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { portfolio } from "../data/portfolio";

export function FeaturedReel() {
  const scene = portfolio.featuredScene;
  const placeholder = !scene.src;
  const src = scene.src || "/reel/headshots-placeholder.mp4";
  const poster = placeholder ? "/reel/headshots-poster.jpg" : scene.poster;
  const title = placeholder ? "Acting reel" : scene.title;
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  function play() {
    const player = video.current;
    if (!player) return;
    setStarted(true);
    player.controls = true;
    player.focus();
    void player.play().catch(() => {
      // Native controls remain available if the browser interrupts playback.
    });
  }

  return (
    <section className="scene-section" id="on-screen" aria-labelledby="scene-title">
      <div className="scene-heading">
        <h2 id="scene-title">{title}</h2>
        <p>{placeholder ? "Placeholder reel · Headshot montage" : scene.description}</p>
      </div>
      <div className="reel-stage">
        <video ref={video} src={src} controls={started} playsInline preload="none"
          poster={poster || undefined} aria-label={title} tabIndex={started ? 0 : -1}
          aria-hidden={!started} onError={() => setFailed(true)}>
          {scene.captions && <track kind="captions" src={scene.captions} srcLang="en" label="English" default />}
        </video>
        {!started && !failed && (
          <button type="button" className="reel-cover" onClick={play}>
            {poster && <Image unoptimized src={poster} alt="" fill sizes="(max-width: 700px) 100vw, 90vw" />}
            <span className="reel-play">
              <span className="reel-play-icon" aria-hidden="true" />
              <span>{placeholder ? "Play placeholder reel" : "Play scene"}</span>
            </span>
          </button>
        )}
        {failed && <div className="reel-error" role="status">
          <p>The video couldn’t load here.</p>
          <a href={src}>Open video file</a>
        </div>}
      </div>
    </section>
  );
}
