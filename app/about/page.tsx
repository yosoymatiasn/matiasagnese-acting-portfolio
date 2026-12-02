import Image from "next/image";
import { castingDetails, portfolio } from "../../data/portfolio";

export default function AboutPage() {
  return (
    <>
      <section className="page-shell about-page">
        <div className="page-heading">
          <p className="eyebrow">About</p>
          <h1>{portfolio.name}</h1>
        </div>
        <div className="about-layout">
          <figure>
            <Image unoptimized
              src={portfolio.heroImages[2].src}
              alt={portfolio.heroImages[2].alt}
              width={1200}
              height={1600}
              sizes="(min-width: 780px) 40vw, 100vw"
            />
          </figure>
          <div className="about-copy">
            <p className="lead">{portfolio.about.lead}</p>
            <p>{portfolio.about.body}</p>
            <dl>
              {castingDetails.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
