"use client";

import { FormEvent, useState } from "react";

const profile = {
  name: "Matías",
  role: "Actor · New York / Los Angeles",
  intro: "Dramatic presence. Quiet intensity. A leading man built for the close-up.",
  bio: "Matías is a bilingual actor with a grounded, commanding screen presence. Equally at home in elevated drama, thrillers, and character-driven work, he brings warmth beneath restraint—and the sense that there is always more happening behind the eyes.",
  stats: ["6′2″", "Dark brown hair", "Brown eyes", "English · Spanish"],
  email: "hello@matiasactor.com",
};

const credits = [
  { title: "The Long Way Home", type: "Feature Film", role: "Lead", company: "Independent" },
  { title: "Glass Houses", type: "Television", role: "Guest Star", company: "Streaming Series" },
  { title: "The Tempest", type: "Theatre", role: "Ferdinand", company: "Repertory Theatre" },
];

const training = [
  "On-Camera Scene Study · Studio Name",
  "Meisner Technique · Teacher Name",
  "Voice & Speech · Coach Name",
  "Stage Combat · Unarmed",
];

export default function Home() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry from ${data.get("name")}`);
    const body = encodeURIComponent(
      `${data.get("message")}\n\nFrom: ${data.get("name")}\nEmail: ${data.get("email")}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Matías, home">
          MATÍAS<span>.</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#resume">Résumé</a>
          <a href="#reel">Reel</a>
          <a className="nav-contact" href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">{profile.role}</p>
          <h1>{profile.name}</h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button button-light" href="#reel">Watch reel <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#resume">View résumé <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="headshot" role="img" aria-label="Headshot placeholder for Matías">
          <div className="headshot-glow" />
          <div className="headshot-placeholder">
            <span>HEADSHOT</span>
            <small>Replace with portrait</small>
          </div>
          <p className="vertical-mark">ACTOR · NYC / LA</p>
        </div>
        <p className="scroll-cue">Scroll to discover <span aria-hidden="true">↓</span></p>
      </section>

      <section className="about section" id="about">
        <p className="section-index">01 / About</p>
        <div>
          <p className="pull-quote">“Strength without noise.<br />Presence without effort.”</p>
          <p className="bio">{profile.bio}</p>
          <div className="stats" aria-label="Actor details">
            {profile.stats.map((stat) => <span key={stat}>{stat}</span>)}
          </div>
        </div>
      </section>

      <section className="resume section" id="resume">
        <div className="section-heading">
          <div>
            <p className="section-index">02 / Selected work</p>
            <h2>Résumé</h2>
          </div>
          <a className="download-link" href="#contact">Request full résumé <span aria-hidden="true">↗</span></a>
        </div>
        <div className="credits" role="table" aria-label="Selected acting credits">
          {credits.map((credit) => (
            <div className="credit" role="row" key={credit.title}>
              <div role="cell"><strong>{credit.title}</strong><span>{credit.type}</span></div>
              <span role="cell">{credit.role}</span>
              <span role="cell">{credit.company}</span>
            </div>
          ))}
        </div>
        <div className="training">
          <h3>Training & skills</h3>
          <div>{training.map((item) => <p key={item}>{item}</p>)}</div>
        </div>
      </section>

      <section className="reel section" id="reel">
        <p className="section-index">03 / On screen</p>
        <div className="section-heading reel-heading">
          <h2>Demo reel</h2>
          <p>Selected dramatic and commercial work · 2:14</p>
        </div>
        <div className="video-placeholder">
          <div className="frame-corners" aria-hidden="true" />
          <button type="button" aria-label="Demo reel placeholder—replace with your video link">
            <span className="play-icon" aria-hidden="true">▶</span>
            <span>PLAY REEL</span>
          </button>
          <p>VIDEO EMBED PLACEHOLDER</p>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-copy">
          <p className="section-index">04 / Contact</p>
          <h2>Let’s make<br />something <em>memorable.</em></h2>
          <p>For auditions, representation, and production inquiries.</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <form onSubmit={handleSubmit}>
          <label>Name<input name="name" type="text" autoComplete="name" required placeholder="Your name" /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
          <label>Message<textarea name="message" required rows={4} placeholder="Tell me about the project..." /></label>
          <button className="button button-dark" type="submit">Send inquiry <span aria-hidden="true">↗</span></button>
          {sent && <p className="form-note" role="status">Your email app should open with the message ready to send.</p>}
        </form>
      </section>

      <footer>
        <a className="wordmark" href="#top">MATÍAS<span>.</span></a>
        <p>Actor · New York / Los Angeles</p>
        <p>© {new Date().getFullYear()} Matías</p>
      </footer>
    </main>
  );
}
