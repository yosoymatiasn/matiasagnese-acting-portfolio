"use client";

import Image from "next/image";
import { useState } from "react";
import { portfolio } from "../data/portfolio";
import { PhotoViewer } from "./photo-viewer";

export function Headshots() {
  const [featured, setFeatured] = useState(1);
  const [selected, setSelected] = useState<number | null>(null);

  function show(index: number) {
    if (window.matchMedia("(max-width: 700px)").matches && index !== featured) {
      setFeatured(index);
      return;
    }
    setSelected(index);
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
      <PhotoViewer photos={portfolio.heroImages} selected={selected} onSelect={setSelected} label="Headshot viewer" />
    </>
  );
}
