import type { Metadata } from "next";
import Image from "next/image";
import { PrintResumeButton } from "../components/print-resume-button";
import { castingDetails, portfolio, resume } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Film, television, and stage credits, training, and skills for actor Matias Agnese.",
};

export default function ResumePage() {
  return (
    <>
      <section className="page-shell resume-page">
        <div className="resume-intro">
          <div>
            <p className="eyebrow">{portfolio.name}</p>
            <h1>Résumé</h1>
          </div>
          <div className="resume-actions">
            <PrintResumeButton />
            <a
              className="text-link"
              href={portfolio.heroImages[1].downloadSrc}
              download="Matias-Agnese-headshot.jpg"
            >
              Download headshot
            </a>
            <a className="text-link" href={portfolio.actorsAccess.href}>
              Actors Access
            </a>
          </div>
        </div>

        <div className="resume-layout">
          <article className="resume-document" aria-label="Acting résumé">
            <dl className="resume-facts" aria-label="Casting details">
              {castingDetails.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <ResumeSection title="Film & TV" rows={resume.screenCredits} />

            <section className="resume-section">
              <h2>Training</h2>
              <div className="training-list">
                {resume.training.map(([program, teacher]) => (
                  <div key={program}>
                    <strong>{program}</strong>
                    <span>{teacher}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="resume-section">
              <h2>Special skills</h2>
              <p className="skills">{resume.skills.join(" · ")}</p>
            </section>

            <div className="representation">
              <p>
                {portfolio.representation.company} ·{" "}
                {portfolio.representation.contact}
              </p>
              <div className="representation-links">
                <a
                  className="text-link"
                  href={`mailto:${portfolio.representation.email}`}
                >
                  {portfolio.representation.email}
                </a>
                <a
                  className="text-link"
                  href={portfolio.representation.phones[0].href}
                >
                  {portfolio.representation.phones[0].number}
                </a>
              </div>
            </div>
          </article>

          <figure className="resume-headshot">
            <Image
              unoptimized
              src={portfolio.heroImages[1].src}
              alt={portfolio.heroImages[1].alt}
              width={1200}
              height={1600}
              sizes="(min-width: 980px) 235px, (min-width: 701px) 24vw, 224px"
            />
          </figure>
        </div>
      </section>
    </>
  );
}

function ResumeSection({
  title,
  rows,
}: {
  title: string;
  rows: readonly (readonly string[])[];
}) {
  return (
    <section className="resume-section">
      <h2>{title}</h2>
      <div className="credit-list">
        {rows.map(([project, role, company]) => (
          <div className="credit-row" key={project}>
            <strong>{project}</strong>
            <span>{role}</span>
            <span>{company}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
