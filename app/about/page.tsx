import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { castingDetails, portfolio } from "../data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: "About Matias Agnese, a bilingual screen and stage actor based in Brooklyn, New York.",
};

export default function AboutPage() {
  const photo = portfolio.heroImages[2];

  return (
    <section className="page-shell about-page">
      <div className="page-heading">
        <p className="eyebrow">About</p>
        <h1>{portfolio.name}</h1>
      </div>
      <div className="about-layout">
        <p className="about-lead">{portfolio.about.lead}</p>
        <figure>
          <Image unoptimized src={photo.src} alt={photo.alt} width={1200} height={1600}
            sizes="(min-width: 1128px) 410px, (min-width: 701px) 38vw, calc(100vw - 48px)" />
        </figure>
        <div className="about-copy">
          {portfolio.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <dl aria-label="Casting details">
            {castingDetails.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className="interior-actions">
            <Link href="/contact" className="primary-button">Contact</Link>
            <Link href="/resume" className="secondary-button">View résumé</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
