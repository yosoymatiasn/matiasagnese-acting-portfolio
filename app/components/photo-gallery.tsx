"use client";

import Image from "next/image";
import { useState } from "react";
import type { PortfolioPhoto } from "../data/portfolio";
import { PhotoViewer } from "./photo-viewer";

export function PhotoGallery({ photos, headshots = false }: {
  photos: readonly PortfolioPhoto[];
  headshots?: boolean;
}) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <>
      <ul className={headshots ? "photo-grid" : "photo-grid stills-grid"}>
        {photos.map((photo, index) => (
          <li key={photo.src}>
            <button type="button" className="photo-tile" onClick={() => setSelected(index)}
              aria-label={`View full photo of ${photo.alt}`}>
              <Image unoptimized src={photo.src} alt="" width={photo.width ?? 1200}
                height={photo.height ?? 1600}
                sizes="(max-width: 520px) 100vw, (max-width: 700px) 50vw, 33vw" />
            </button>
          </li>
        ))}
      </ul>
      <PhotoViewer photos={photos} selected={selected} onSelect={setSelected}
        label={headshots ? "Headshot viewer" : "Production stills viewer"} />
    </>
  );
}
