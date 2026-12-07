"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import type { PortfolioPhoto } from "../data/portfolio";

type PhotoViewerProps = {
  photos: readonly PortfolioPhoto[];
  selected: number | null;
  onSelect: (index: number | null) => void;
  label: string;
};

export function PhotoViewer({ photos, selected, onSelect, label }: PhotoViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const selectedThumbnail = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const photo = selected === null ? undefined : photos[selected];
  const open = Boolean(photo);
  const multiple = photos.length > 1;
  const width = photo?.width ?? 1200;
  const height = photo?.height ?? 1600;

  useEffect(() => {
    const viewer = dialog.current;
    if (!viewer || !open) return;
    viewer.showModal();
    closeButton.current?.focus({ preventScroll: true });
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  useEffect(() => {
    const thumbnail = selectedThumbnail.current;
    const strip = thumbnail?.parentElement;
    if (!thumbnail || !strip) return;

    const thumbnailBounds = thumbnail.getBoundingClientRect();
    const stripBounds = strip.getBoundingClientRect();
    const hiddenLeft = Math.min(0, thumbnailBounds.left - stripBounds.left);
    const hiddenRight = Math.max(0, thumbnailBounds.right - stripBounds.right);
    strip.scrollLeft += hiddenLeft + hiddenRight;
  }, [selected]);

  function step(direction: number) {
    if (selected === null || !multiple) return;
    onSelect((selected + direction + photos.length) % photos.length);
  }

  return (
    <dialog
      ref={dialog}
      className="headshot-dialog"
      aria-label={label}
      onClose={() => {
        swipeStart.current = null;
        onSelect(null);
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
      {photo && selected !== null && (
        <div className={multiple ? "viewer" : "viewer viewer-single"}
          style={{ "--viewer-photo-ratio": width / height } as CSSProperties}>
          <div className="viewer-header">
            <span className="viewer-count" aria-hidden="true">{selected + 1} / {photos.length}</span>
            <div className="viewer-toolbar">
              {photo.downloadSrc && <a
                className="viewer-download"
                href={photo.downloadSrc}
                download
                aria-label="Download original photo"
              >
                <span className="viewer-download-mark" aria-hidden="true" />
                Download
              </a>}
              <button
                className="viewer-icon-button"
                type="button"
                aria-label="Close viewer"
                onClick={() => dialog.current?.close()}
                ref={closeButton}
              >
                <span className="viewer-close-mark" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="viewer-body">
            {multiple && <button className="viewer-icon-button viewer-nav viewer-previous" type="button"
              aria-label="Previous photo" onClick={() => step(-1)}>
              <span className="viewer-chevron" aria-hidden="true" />
            </button>}
            <div
              className="viewer-image"
              onPointerDown={(event) => {
                if (!multiple || !event.isPrimary || event.button !== 0) return;
                swipeStart.current = { x: event.clientX, y: event.clientY };
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerUp={(event) => {
                if (!event.isPrimary) return;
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
                width={width} height={height} draggable={false} loading="eager" />
            </div>
            {multiple && <button className="viewer-icon-button viewer-nav viewer-next" type="button"
              aria-label="Next photo" onClick={() => step(1)}>
              <span className="viewer-chevron" aria-hidden="true" />
            </button>}
            {multiple && <div className="viewer-thumbnails" role="group" aria-label="Choose a photo">
              {photos.map((image, index) => (
                <button
                  type="button"
                  key={image.src}
                  onClick={() => onSelect(index)}
                  aria-label={`Photo ${index + 1} of ${photos.length}`}
                  aria-pressed={index === selected}
                  ref={index === selected ? selectedThumbnail : undefined}
                >
                  <Image unoptimized src={image.src} alt="" width={44} height={56}
                    style={{ objectPosition: image.position }} />
                </button>
              ))}
            </div>}
          </div>
          <span className="sr-only" role="status">
            Photo {selected + 1} of {photos.length}. {photo.alt}.
          </span>
        </div>
      )}
    </dialog>
  );
}
