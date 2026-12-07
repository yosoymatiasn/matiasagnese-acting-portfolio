"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { portfolio } from "../data/portfolio";
import { PhotoViewer } from "./photo-viewer";

export function Headshots() {
  const [selected, setSelected] = useState<number | null>(null);
  const photos = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = photos.current?.closest<HTMLElement>(".hero");
    if (!hero) return;

    const { style } = hero;
    const desktop = window.matchMedia("(width >= 960px)");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let progress = 0;
    let previousTime = 0;

    function queueUpdate() {
      if (motion.matches && !frame) frame = window.requestAnimationFrame(update);
    }

    function update(time: number) {
      frame = 0;
      const distance = desktop.matches ? 480 : 360;
      const scroll = Math.max(0, Math.min(1, (window.scrollY - 24) / distance));
      const target = scroll * scroll * (3 - 2 * scroll);
      if (progress === target) {
        previousTime = 0;
        return;
      }

      // Let the portrait settle a beat after the scroll without rendering React on each frame.
      const elapsed = previousTime ? Math.min(time - previousTime, 34) : 16;
      progress += (target - progress) * (1 - Math.exp(-elapsed / 115));
      const settling = Math.abs(target - progress) > .001;
      if (!settling) progress = target;
      style.setProperty("--hero-scroll", String(progress));
      previousTime = settling ? time : 0;
      if (settling) queueUpdate();
    }

    function resetMotion() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      progress = 0;
      previousTime = 0;
      style.removeProperty("--hero-scroll");
      queueUpdate();
    }

    queueUpdate();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    desktop.addEventListener("change", queueUpdate);
    motion.addEventListener("change", resetMotion);
    return () => {
      window.removeEventListener("scroll", queueUpdate);
      desktop.removeEventListener("change", queueUpdate);
      motion.removeEventListener("change", resetMotion);
      window.cancelAnimationFrame(frame);
      style.removeProperty("--hero-scroll");
    };
  }, []);

  return (
    <>
      <div ref={photos} className="hero-photos" role="group" aria-label="Headshots">
        {portfolio.heroImages.map((image, index) => (
          <button type="button" className="portrait" key={image.src}
            onClick={() => setSelected(index)}
            aria-label={`View headshot: ${image.alt}`}>
            <span className="portrait-crop">
              <Image unoptimized src={"heroSrc" in image ? image.heroSrc : image.src} alt="" fill sizes="(min-width: 960px) 52vw, (min-width: 640px) 46vw, min(92vw, 31rem)" priority={index === 1} />
            </span>
          </button>
        ))}
      </div>
      <PhotoViewer photos={portfolio.heroImages} selected={selected} onSelect={setSelected} label="Headshot viewer" />
    </>
  );
}
