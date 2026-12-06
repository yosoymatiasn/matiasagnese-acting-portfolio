import type { Metadata } from "next";
import { PhotoGallery } from "../components/photo-gallery";
import { ProductionStills } from "../components/production-stills";
import { headshotGallery } from "../data/headshots";
import { portfolio } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Photos",
  description: "Headshots and production stills for actor Matias Agnese.",
};

export default function PhotosPage() {
  return (
    <div className="page-shell photos-page">
      <div className="page-heading">
        <h1>Photos</h1>
      </div>
      <section className="media-section" aria-labelledby="headshots-title">
        <div className="media-section-heading">
          <h2 id="headshots-title">Headshots</h2>
          <p>Open any photo to view it full size or download the original.</p>
        </div>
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
