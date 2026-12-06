import type { Metadata } from "next";
import Image from "next/image";
import { portfolio } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Matias Agnese or his manager, Robert R. Blume at Step Forward Entertainment.",
};

export default function ContactPage() {
  const manager = portfolio.representation;

  return (
    <section
      className="page-shell contact-page"
      aria-labelledby="contact-title"
    >
      <div className="page-heading contact-intro">
        <h1 id="contact-title">Contact</h1>
      </div>

      <div className="contact-details">
        <section
          className="contact-block"
          aria-labelledby="representation-title"
        >
          <h2 id="representation-title">Casting &amp; bookings</h2>
          <a className="primary-button" href={`mailto:${manager.email}`}>
            Email management
          </a>
          <div className="contact-representative">
            <p className="contact-name">{manager.contact}</p>
            <p>
              <a
                className="text-link contact-company"
                href={manager.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/step-forward-mark.png"
                  alt=""
                  width={24}
                  height={24}
                  unoptimized
                />
                <span>
                  {manager.company}
                  <span aria-hidden="true">&nbsp;↗</span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
            <dl className="contact-phones">
              {manager.phones.map((phone) => (
                <div key={phone.href}>
                  <dt>{phone.label}</dt>
                  <dd>
                    <a className="text-link" href={phone.href}>
                      {phone.number}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
    </section>
  );
}
