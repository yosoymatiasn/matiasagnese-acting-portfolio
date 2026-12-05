import type { Metadata } from "next";
import Link from "next/link";
import { FeaturedReel } from "../../components/featured-reel";
import { portfolio } from "../../data/portfolio";

export const metadata: Metadata = {
  title: "Reel",
  description: "Screen work by Matias Agnese, including his appearance as Gino on Law & Order: SVU.",
};

export default function ReelPage() {
  const scene = portfolio.featuredScene;

  return (
    <div className="page-shell reel-page">
      <div className="page-heading"><h1>Reel</h1></div>
      <FeaturedReel />
      <div className="interior-actions">
        <a className="secondary-button" href={scene.episodeUrl}>View the episode on Apple TV</a>
        <Link className="text-link" href="/resume">See screen credits</Link>
      </div>
    </div>
  );
}
