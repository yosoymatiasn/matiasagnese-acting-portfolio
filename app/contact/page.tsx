import type { Metadata } from "next";
import { portfolio } from "../../data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Matias Agnese or his manager, Robert R. Blume at Step Forward Entertainment.",
};

export default function ContactPage() {
  const manager = portfolio.representation;

  return (
    <section className="page-shell contact-page" aria-labelledby="contact-title">
      <div className="contact-intro">
        <h1 id="contact-title">Contact</h1>
        <p>For casting and bookings, contact Step Forward Entertainment. For other inquiries, email Matias directly.</p>
      </div>
      <div className="contact-details">
        <section className="contact-block" aria-labelledby="representation-title">
          <h2 id="representation-title">Management</h2>
          <p className="contact-name">{manager.contact}</p>
          <p>{manager.company}</p>
          <a className="text-link" href={`mailto:${manager.email}`}>{manager.email}</a>
          <dl className="contact-phones">
            {manager.phones.map((phone) => (
              <div key={phone.href}>
                <dt>{phone.label}</dt>
                <dd><a className="text-link" href={phone.href}>{phone.number}</a></dd>
              </div>
            ))}
          </dl>
          <a className="text-link" href={manager.website}>Step Forward Entertainment website</a>
        </section>
        <section className="contact-block" aria-labelledby="direct-title">
          <h2 id="direct-title">Direct</h2>
          <p className="contact-name">{portfolio.name}</p>
          <a className="text-link" href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
        </section>
      </div>
    </section>
  );
}
