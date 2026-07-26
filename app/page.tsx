"use client";

import { FormEvent, useState } from "react";

const actor = {
  name: "Matías Agnese",
  title: "Actor",
  location: "New York · Los Angeles",
  email: "hello@matiasactor.com",
  bio: "Matías is a bilingual actor with a grounded screen presence and an instinct for emotionally precise work. He is drawn to drama, thrillers, and characters whose inner lives speak louder than they do.",
  details: ["Height: 6′2″", "Hair: Dark brown", "Eyes: Brown", "Languages: English & Spanish"],
};

const resumeSections = [
  { title: "Film & Television", content: "Add selected screen credits, roles, directors, and production companies." },
  { title: "Theatre", content: "Add selected stage credits, roles, directors, and theatres." },
  { title: "Training", content: "Add studios, coaches, techniques, and ongoing training." },
  { title: "Special Skills", content: "Add dialects, movement, stage combat, sports, and other relevant skills." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
    window.location.href = `mailto:${actor.email}?subject=${subject}&body=${body}`;
  }

  return (
    <main>
      <header className="site-header">
        <a className="logo" href="#home" onClick={closeMenu}>{actor.name}</a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={menuOpen ? "is-open" : ""} aria-label="Primary navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#resume" onClick={closeMenu}>Résumé</a>
          <a href="#reel" onClick={closeMenu}>Reel</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-photo" role="img" aria-label="Headshot placeholder for Matías">
          <p>Add headshot</p>
        </div>
        <div className="hero-title">
          <p>{actor.title}</p>
          <h1>{actor.name}</h1>
          <span>{actor.location}</span>
        </div>
        <a className="scroll-link" href="#about">Scroll to explore ↓</a>
      </section>

      <section className="about section" id="about">
        <p className="section-label">About</p>
        <div className="about-content">
          <h2>Quiet intensity.<br />Clear presence.</h2>
          <p className="bio">{actor.bio}</p>
          <ul className="details" aria-label="Actor details">
            {actor.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </div>
      </section>

      <section className="resume section" id="resume">
        <div className="section-top">
          <p className="section-label">Résumé</p>
          <a href={`mailto:${actor.email}?subject=${encodeURIComponent("Full résumé request")}`}>Request PDF ↗</a>
        </div>
        <h2>Selected experience</h2>
        <div className="resume-grid">
          {resumeSections.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.content}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="reel section" id="reel">
        <p className="section-label">Demo reel</p>
        <div className="reel-frame">
          <button type="button" aria-label="Demo reel placeholder">
            <span aria-hidden="true">▶</span>
          </button>
          <p>Replace with Vimeo or YouTube embed</p>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-copy">
          <p className="section-label">Contact</p>
          <h2>Let’s work<br />together.</h2>
          <p>For auditions, representation, and production inquiries.</p>
          <a href={`mailto:${actor.email}`}>{actor.email}</a>
        </div>
        <form onSubmit={sendInquiry}>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" required type="email" autoComplete="email" /></label>
          <label>Message<textarea name="message" required rows={4} /></label>
          <button type="submit">Send inquiry <span aria-hidden="true">↗</span></button>
        </form>
      </section>

      <footer>
        <p>{actor.name} · {actor.title}</p>
        <p>{actor.location}</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
