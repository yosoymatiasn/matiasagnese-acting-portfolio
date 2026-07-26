"use client";

import { FormEvent } from "react";

const actor = {
  name: "Matías",
  location: "New York / Los Angeles",
  email: "hello@matiasactor.com",
  bio: "A bilingual actor drawn to characters who carry more than they say. Matías brings a quiet physical authority to drama, thrillers, and character-led work.",
  details: ["6′2″", "English / Spanish", "Local hire: NYC + LA"],
};

const resumeGroups = [
  { label: "Film", note: "Selected credits available on request" },
  { label: "Television", note: "Selected credits available on request" },
  { label: "Theatre", note: "Selected credits available on request" },
  { label: "Training", note: "Full training history in résumé" },
];

export default function Home() {
  function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Inquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
    window.location.href = `mailto:${actor.email}?subject=${subject}&body=${body}`;
  }

  return (
    <main id="top">
      <header>
        <a href="#top" className="nameplate" aria-label="Matías, top of page">MATÍAS</a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="portrait" role="img" aria-label="Headshot of Matías—image to be supplied">
          <span>PORTRAIT / 01</span>
          <p>Your headshot goes here</p>
        </div>
        <div className="hero-type">
          <p className="kicker">ACTOR — {actor.location}</p>
          <h1 id="hero-title"><span>MA</span><span>TÍ</span><span>AS</span></h1>
          <a className="reel-link" href="#reel"><span>Watch reel</span><b aria-hidden="true">▶</b></a>
        </div>
        <p className="availability">AVAILABLE FOR FILM / TELEVISION / STAGE</p>
      </section>

      <section className="statement" id="about">
        <p className="folio">02</p>
        <p className="statement-copy">
          Dramatic weight.<br />
          <span>Human scale.</span>
        </p>
        <div className="bio-block">
          <p>{actor.bio}</p>
          <ul aria-label="Actor details">
            {actor.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </div>
      </section>

      <section className="work" id="work">
        <div className="work-heading">
          <p className="folio">03</p>
          <h2>Work</h2>
          <p>Résumé</p>
        </div>
        <div className="resume-list">
          {resumeGroups.map((group, index) => (
            <div className="resume-row" key={group.label}>
              <span>0{index + 1}</span>
              <h3>{group.label}</h3>
              <p>{group.note}</p>
            </div>
          ))}
        </div>
        <a className="plain-link" href={`mailto:${actor.email}?subject=${encodeURIComponent("Résumé request")}`}>
          Request full résumé <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section className="reel" id="reel">
        <div className="reel-screen">
          <p>REEL / 02:14</p>
          <button type="button" aria-label="Demo reel placeholder">
            <span aria-hidden="true">▶</span>
            PLAY
          </button>
          <small>Embed your reel here</small>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="folio">04</p>
        <div className="contact-intro">
          <h2>Let’s talk.</h2>
          <a href={`mailto:${actor.email}`}>{actor.email}</a>
        </div>
        <form onSubmit={sendInquiry}>
          <label>
            <span>Name</span>
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            <span>Email</span>
            <input name="email" required type="email" autoComplete="email" />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" required rows={3} />
          </label>
          <button type="submit">Send <span aria-hidden="true">↗</span></button>
        </form>
      </section>

      <footer>
        <p>MATÍAS — ACTOR</p>
        <p>{actor.location}</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
