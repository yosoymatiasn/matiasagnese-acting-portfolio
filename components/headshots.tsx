"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { portfolio } from "../data/portfolio";

export function Headshots() {
  const dialog = useRef<HTMLDialogElement>(null);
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
      <dialog ref={dialog} className="headshot-dialog" aria-label="Headshot viewer" onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
        }}>
        {open && <div className="viewer">
          <div className="viewer-bar">
            <span className="viewer-title" aria-live="polite">{photo.label} headshot</span>
            <button type="button" onClick={() => dialog.current?.close()} autoFocus>Close</button>
          </div>
          <div className="viewer-image">
            <Image unoptimized src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 90vw, 70vw"
              style={{ objectFit: "contain" }} />
          </div>
          <div className="viewer-thumbnails" role="group" aria-label="Choose a headshot">
            {portfolio.heroImages.map((image, index) => (
              <button type="button" key={image.src} onClick={() => setSelected(index)}
                aria-label={image.label} aria-pressed={index === selected}>
                <Image unoptimized src={image.src} alt="" fill sizes="56px"
                  style={{ objectPosition: image.position }} />
              </button>
            ))}
          </div>
          <div className="viewer-bar viewer-actions">
            <button type="button" onClick={() => step(-1)}>Previous</button>
            <a className="text-link" href={photo.downloadSrc} download={`Matias-Agnese-headshot-${selected + 1}.jpg`}>Download</a>
            <button type="button" onClick={() => step(1)}>Next</button>
          </div>
        </div>}
      </dialog>
    </>
  );
}
