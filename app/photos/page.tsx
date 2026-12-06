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
        <PhotoGallery photos={headshotGallery} headshots />
      </section>
      <section className="media-section" aria-labelledby="stills-title">
        <div className="media-section-heading">
          <h2 id="stills-title">Production stills</h2>
        </div>
        <ProductionStills projects={portfolio.productionStills} />
      </section>
    </div>
  );
}
