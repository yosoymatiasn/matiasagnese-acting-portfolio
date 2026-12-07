import Link from "next/link";
import { Headshots } from "./components/headshots";
import { FeaturedReel } from "./components/featured-reel";
import { castingDetails, portfolio } from "./data/portfolio";

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero" aria-labelledby="hero-name">
        <div className="hero-identity">
          <h1 id="hero-name">{portfolio.name}</h1>
        </div>
        <Headshots />
        <div className="hero-profile">
          <nav className="hero-links" aria-label="Casting materials">
            <a href="#on-screen" className="primary-button">Watch reel</a>
            <Link href="/photos" className="secondary-button">Headshots</Link>
            <Link href="/resume" className="secondary-button">Résumé</Link>
          </nav>
          <dl className="hero-facts" aria-label="Casting details">
            {castingDetails.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <FeaturedReel />
    </div>
  );
}
