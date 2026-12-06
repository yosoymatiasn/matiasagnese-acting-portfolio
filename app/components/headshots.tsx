"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { portfolio } from "../data/portfolio";
import { PhotoViewer } from "./photo-viewer";

export function Headshots() {
  const [featured, setFeatured] = useState(1);
  const [selected, setSelected] = useState<number | null>(null);
  const [interactive, setInteractive] = useState(true);

  const photos = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = photos.current?.closest<HTMLElement>(".hero");
    const facts = hero?.querySelector(".hero-facts");
    if (!hero || !facts) return;

    const stacked = window.matchMedia("(max-width: 900px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const limit = (value: number) => Math.max(0, Math.min(1, value));
    const ease = (value: number) => value * value * (3 - 2 * value);
    let progress = 0;
    let detailsProgress = 0;
    let frame = 0;
    let previousTime = 0;

    function queueUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    const update = (time: number) => {
      frame = 0;
      if (reducedMotion.matches) {
        previousTime = 0;
        return;
      }

      const target = ease(limit((window.scrollY - 24) / (stacked.matches ? 360 : 480)));
      const detailsTarget = stacked.matches
        ? ease(limit((175 - facts.getBoundingClientRect().top) / 165))
        : target;
      const elapsed = previousTime ? Math.min(time - previousTime, 34) : 16;
      const blend = 1 - Math.exp(-elapsed / 115);
      progress += (target - progress) * blend;
      detailsProgress += (detailsTarget - detailsProgress) * blend;

      const settling = Math.abs(target - progress) > .001 ||
        Math.abs(detailsTarget - detailsProgress) > .001;
      hero.style.setProperty("--hero-scroll", String(settling ? progress : target));
      hero.style.setProperty("--hero-details-scroll", String(settling ? detailsProgress : detailsTarget));
      previousTime = settling ? time : 0;
      if (settling) queueUpdate();
    };

    queueUpdate();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    reducedMotion.addEventListener("change", queueUpdate);
    return () => {
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
      reducedMotion.removeEventListener("change", queueUpdate);
      window.cancelAnimationFrame(frame);
      hero.style.removeProperty("--hero-scroll");
      hero.style.removeProperty("--hero-details-scroll");
    };
  }, []);

  useEffect(() => {
    const gallery = photos.current;
    if (!gallery || !("IntersectionObserver" in window)) return;

    const visibleFraction = 0.4;
    const observer = new IntersectionObserver(([entry]) => {
      setInteractive(entry.intersectionRatio >= visibleFraction);
    }, { threshold: visibleFraction });
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  function show(index: number) {
    if (window.matchMedia("(max-width: 700px)").matches && index !== featured) {
      setFeatured(index);
      return;
    }
    setSelected(index);
  }

  return (
    <>
      <div ref={photos} className="hero-photos" role="group" aria-label="Headshots">
        {portfolio.heroImages.map((image, index) => (
          <button type="button" className="portrait" key={image.src}
            data-featured={index === featured} disabled={!interactive} onClick={() => show(index)}
            aria-label={`View headshot of ${image.alt}`}>
            <span className="portrait-crop">
              <Image unoptimized src={"heroSrc" in image ? image.heroSrc : image.src} alt="" fill priority
                sizes="(max-width: 700px) 75vw, 42vw" />
            </span>
          </button>
        ))}
      </div>
      <PhotoViewer photos={portfolio.heroImages} selected={selected} onSelect={setSelected} label="Headshot viewer" />
    </>
  );
}
