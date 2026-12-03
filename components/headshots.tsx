"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { portfolio } from "../data/portfolio";

export function Headshots() {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [featured, setFeatured] = useState(1);
  const [selected, setSelected] = useState(1);
  const [open, setOpen] = useState(false);
  const photo = portfolio.heroImages[selected];

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  function show(index: number) {
    if (window.matchMedia("(max-width: 700px)").matches && index !== featured) {
      setFeatured(index);
      return;
    }
    setSelected(index);
    setOpen(true);
    dialog.current?.showModal();
  }
  function step(direction: number) {
    setSelected((index) => (index + direction + portfolio.heroImages.length) % portfolio.heroImages.length);
  }

  return (
    <>
      <div className="hero-photos" role="group" aria-label="Headshots">
        {portfolio.heroImages.map((image, index) => (
          <button type="button" className="portrait" key={image.src}
            data-featured={index === featured} onClick={() => show(index)}
            aria-label={`View ${image.label.toLowerCase()} headshot`}>
            <span className="portrait-crop">
              <Image unoptimized src={"heroSrc" in image ? image.heroSrc : image.src} alt="" fill priority
                sizes="(max-width: 700px) 75vw, 42vw" />
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="headshot-dialog"
        aria-label="Headshot viewer"
        onClose={() => {
          swipeStart.current = null;
          setOpen(false);
        }}
        onClick={(event) => {
          if (event.target instanceof Element && !event.target.closest("button, a, .viewer-image")) {
            dialog.current?.close();
          }
        }}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
        }}
      >
        {open && (
          <div className="viewer">
            <div className="viewer-toolbar">
              <a
                className="viewer-icon-button"
                href={photo.downloadSrc}
                download={`Matias-Agnese-headshot-${selected + 1}.jpg`}
                aria-label="Download original headshot"
              >
                <span className="viewer-download-mark" aria-hidden="true" />
              </a>
              <button
                className="viewer-icon-button"
                type="button"
                aria-label="Close viewer"
                onClick={() => dialog.current?.close()}
                autoFocus
              >
                <span className="viewer-close-mark" aria-hidden="true" />
              </button>
            </div>
            <div className="viewer-body">
              <button className="viewer-icon-button viewer-nav viewer-previous" type="button"
                aria-label="Previous photo" onClick={() => step(-1)}>
                <span className="viewer-chevron" aria-hidden="true" />
              </button>
              <div
                className="viewer-image"
                onPointerDown={(event) => {
                  if (!event.isPrimary || event.button !== 0) {
                    swipeStart.current = null;
                    return;
                  }
                  swipeStart.current = { x: event.clientX, y: event.clientY };
                  event.currentTarget.setPointerCapture(event.pointerId);
                }}
                onPointerUp={(event) => {
                  const start = swipeStart.current;
                  swipeStart.current = null;
                  if (!start) return;
                  const dx = event.clientX - start.x;
                  const dy = event.clientY - start.y;
                  if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
                }}
                onPointerCancel={() => { swipeStart.current = null; }}
              >
                <Image key={photo.src} className="viewer-photo" unoptimized src={photo.src} alt={photo.alt}
                  width={1200} height={1600} draggable={false} loading="eager" />
              </div>
              <button className="viewer-icon-button viewer-nav viewer-next" type="button"
                aria-label="Next photo" onClick={() => step(1)}>
                <span className="viewer-chevron" aria-hidden="true" />
              </button>
              <div className="viewer-thumbnails" role="group" aria-label="Choose a headshot">
                {portfolio.heroImages.map((image, index) => (
                  <button
                    type="button"
                    key={image.src}
                    onClick={() => setSelected(index)}
                    aria-label={`Photo ${index + 1} of ${portfolio.heroImages.length}`}
                    aria-pressed={index === selected}
                  >
                    <Image unoptimized src={image.src} alt="" width={44} height={56}
                      style={{ objectPosition: image.position }} />
                  </button>
                ))}
              </div>
            </div>
            <span className="sr-only" role="status">
              Photo {selected + 1} of {portfolio.heroImages.length}. {photo.alt}.
            </span>
          </div>
        )}
      </dialog>
    </>
  );
}
