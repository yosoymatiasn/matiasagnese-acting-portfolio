import type { Metadata } from "next";
import { FeaturedReel } from "../components/featured-reel";

export const metadata: Metadata = {
  title: "Reel",
  description: "Screen work by Matias Agnese, including his appearance as Gino on Law & Order: SVU.",
};

export default function ReelPage() {
  return (
    <div className="page-shell reel-page">
      <FeaturedReel headingLevel={1} />
    </div>
  );
}
