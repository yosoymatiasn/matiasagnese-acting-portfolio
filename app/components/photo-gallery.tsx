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
  const [page, setPage] = useState(0);
  const pageSize = headshots ? 12 : 8;
  const pageCount = Math.ceil(photos.length / pageSize);
  const start = page * pageSize;
  const visiblePhotos = photos.slice(start, start + pageSize);

  return (
    <>
      <ul className={headshots ? "photo-grid" : "photo-grid stills-grid"}>
        {visiblePhotos.map((photo, index) => (
          <li key={photo.src}>
            <button type="button" className="photo-tile" onClick={() => setSelected(start + index)}
              aria-label={`View full photo of ${photo.alt}`}>
              <Image unoptimized src={photo.src} alt="" width={photo.width ?? 1200}
                height={photo.height ?? 1600}
                style={{ objectPosition: photo.position }}
                sizes={headshots
                  ? "(min-width: 784px) 235px, 33vw"
                  : "(max-width: 560px) 50vw, (min-width: 784px) 235px, 33vw"} />
            </button>
          </li>
        ))}
      </ul>
      {pageCount > 1 && (
        <div className="gallery-pagination" role="group" aria-label={headshots ? "Headshot pages" : "Stills pages"}>
          <button type="button" className="text-link" aria-disabled={page === 0}
            onClick={() => setPage(Math.max(0, page - 1))}>Previous</button>
          <span role="status">{start + 1}–{start + visiblePhotos.length} of {photos.length}</span>
          <button type="button" className="text-link" aria-disabled={page + 1 === pageCount}
            onClick={() => setPage(Math.min(pageCount - 1, page + 1))}>Next</button>
        </div>
      )}
      <PhotoViewer photos={photos} selected={selected} onSelect={setSelected}
        label={headshots ? "Headshot viewer" : "Production stills viewer"} />
    </>
  );
}
