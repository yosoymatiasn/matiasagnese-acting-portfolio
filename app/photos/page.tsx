import type { Metadata } from "next";
import { PhotoGallery } from "../../components/photo-gallery";
import { portfolio } from "../../data/portfolio";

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
        <PhotoGallery photos={[portfolio.heroImages[1], portfolio.heroImages[0], portfolio.heroImages[2]]} headshots />
      </section>
      <section className="media-section" aria-labelledby="stills-title">
        <div className="media-section-heading">
          <h2 id="stills-title">Production stills</h2>
          {portfolio.productionStills.length === 0 && <p>Coming soon.</p>}
        </div>
        {portfolio.productionStills.length > 0 ? (
          <PhotoGallery photos={portfolio.productionStills} />
        ) : (
          <div className="stills-placeholders" aria-hidden="true">
            <div className="still-placeholder" />
            <div className="still-placeholder" />
          </div>
        )}
      </section>
    </div>
  );
}
