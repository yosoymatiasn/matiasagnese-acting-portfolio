"use client";

import { useState } from "react";
import type { PortfolioPhoto } from "../data/portfolio";
import { PhotoGallery } from "./photo-gallery";

export function ProductionStills({ projects }: {
  projects: readonly { project: string; photos: readonly PortfolioPhoto[] }[];
}) {
  const [selected, setSelected] = useState(0);
  const current = projects[selected];
  if (!current) return <p className="stills-empty">Coming soon.</p>;

  return (
    <>
      {projects.length > 1 ? (
        <label className="stills-project">
          Project
          <select value={selected} onChange={(event) => setSelected(Number(event.target.value))}>
            {projects.map(({ project }, index) => (
              <option key={project} value={index}>{project}</option>
            ))}
          </select>
        </label>
      ) : (
        <h3 className="stills-project-name">{current.project}</h3>
      )}
      <PhotoGallery key={current.project} photos={current.photos} />
    </>
  );
}
