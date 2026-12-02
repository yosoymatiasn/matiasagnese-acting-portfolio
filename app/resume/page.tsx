import Image from "next/image";
import { portfolio, resume } from "../../data/portfolio";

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
            <a className="text-link" href={portfolio.heroImages[1].downloadSrc} download="Matias-Agnese-headshot.jpg">Download headshot</a>
            <a className="text-link" href={portfolio.resumeUrl} target="_blank" rel="noreferrer">
              View résumé PDF
            </a>
          </div>
        </div>

        <div className="resume-layout">
          <article className="resume-document" aria-label="Acting résumé">
            <div className="representation">
              <p>{portfolio.representation.company} · {portfolio.representation.contact}</p>
              <a className="text-link" href={`mailto:${portfolio.representation.email}`}>{portfolio.representation.email}</a>
            </div>

            <ResumeSection title="Film & TV" rows={resume.screenCredits} />
            <ResumeSection title="Workshops / Readings / Other" rows={resume.otherCredits} />

            <section className="resume-section">
              <h2>Training</h2>
              <div className="training-list">
                {resume.training.map(([program, teacher]) => (
                  <div key={program}><strong>{program}</strong><span>{teacher}</span></div>
                ))}
              </div>
            </section>

            <section className="resume-section">
              <h2>Special skills</h2>
              <p className="skills">{resume.skills.join(" · ")}</p>
            </section>
          </article>

          <figure className="resume-headshot">
            <Image unoptimized
              src={portfolio.heroImages[1].src}
              alt={portfolio.heroImages[1].alt}
              width={1200}
              height={1600}
              sizes="(min-width: 780px) 36vw, 100vw"
            />
          </figure>
        </div>
      </section>
    </>
  );
}

function ResumeSection({ title, rows }: { title: string; rows: readonly (readonly string[])[] }) {
  return (
    <section className="resume-section">
      <h2>{title}</h2>
      <div className="credit-list">
        {rows.map(([project, role, company]) => (
          <div className="credit-row" key={project}>
            <strong>{project}</strong><span>{role}</span><span>{company}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
