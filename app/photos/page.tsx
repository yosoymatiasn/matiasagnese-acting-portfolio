import type { Metadata } from "next";
import { PhotoGallery } from "../components/photo-gallery";
import { ProductionStills } from "../components/production-stills";
import { headshotGallery } from "../data/headshots";
import { portfolio } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Headshots & Stills",
  description: "Headshots and production stills for actor Matias Agnese.",
};

export default function PhotosPage() {
  return (
    <div className="page-shell photos-page">
      <section className="media-section" aria-labelledby="photos-title">
        <h1 id="photos-title" className="media-page-title">Headshots &amp; stills</h1>
        <div className="gallery-guide">
          <p>Open a headshot to view or download the full image.</p>
          <a className="text-link" href="#production-stills">Jump to production stills <span aria-hidden="true">↓</span></a>
        </div>
        <PhotoGallery photos={headshotGallery} headshots />
      </section>
      <section className="media-section" id="production-stills" tabIndex={-1} aria-labelledby="stills-title">
        <div className="media-section-heading">
          <h2 id="stills-title">Production stills</h2>
        </div>
        <ProductionStills projects={portfolio.productionStills} />
      </section>
    </div>
  );
}
