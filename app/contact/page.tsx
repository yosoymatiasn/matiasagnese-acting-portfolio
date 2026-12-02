import { portfolio } from "../../data/portfolio";

export default function ContactPage() {
  return (
    <section className="page-shell contact-page" aria-labelledby="contact-title">
      <div className="contact-intro">
        <p className="eyebrow">Contact</p>
        <h1 id="contact-title">Get in touch.</h1>
        <p>For casting, collaborations, and other inquiries.</p>
      </div>
      <div className="contact-details">
        <section className="contact-block" aria-labelledby="representation-title">
          <h2 id="representation-title">Representation</h2>
          <p className="contact-name">{portfolio.representation.company}</p>
          <p>{portfolio.representation.contact}</p>
          <a className="text-link" href={`mailto:${portfolio.representation.email}`}>{portfolio.representation.email}</a>
        </section>
        <section className="contact-block" aria-labelledby="direct-title">
          <h2 id="direct-title">Direct</h2>
          <a className="text-link" href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
        </section>
      </div>
    </section>
  );
}
