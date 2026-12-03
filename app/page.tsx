import Link from "next/link";
import { Headshots } from "../components/headshots";
import { FeaturedReel } from "../components/featured-reel";
import { castingDetails, portfolio } from "../data/portfolio";

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero" aria-labelledby="hero-name">
        <div className="hero-identity">
          <h1 id="hero-name">{portfolio.name}</h1>
        </div>
        <Headshots />
        <div className="hero-profile">
          <dl className="hero-facts" aria-label="Casting details">
            {castingDetails.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{label === "Representation" ? <Link href="/contact" className="text-link">{value}</Link> : value}</dd>
              </div>
            ))}
          </dl>
          <p className="hero-intro">{portfolio.introduction}</p>
          <div className="hero-links">
            <Link href={portfolio.contactLink.href} className="primary-button">{portfolio.contactLink.label}</Link>
            <Link href="/resume" className="text-link">View résumé</Link>
            <a href="#on-screen" className="text-link">Watch reel</a>
          </div>
          <div className="hero-social" aria-label="Social and casting profiles">
            {portfolio.socialLinks.map((link) => (
              <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label}</a>
            ))}
          </div>
        </div>
      </section>
      <FeaturedReel />
    </div>
  );
}
