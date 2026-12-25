import photo from '../assets/sanjay.jpg'
import { profile } from '../data/portfolio'

export default function Hero() {
  return (
    <header className="hero" id="home">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">Open to entry-level full stack roles</div>
            <h1 className="name">Sanjay&nbsp;S</h1>
            <div className="role-line">
              Full Stack Developer — <span className="accent">React · Node · Spring Boot · MySQL</span>
            </div>
            <p className="hero-summary">
              Final-year Computer Science &amp; Engineering student who builds responsive, REST-driven web
              applications end to end — from relational schema design to production-ready frontend interfaces.
              Shipped across three fast-paced internships using Agile methodology.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="#projects">View Projects</a>
              <a className="btn btn-ghost" href={`mailto:${profile.email}`}>Get in Touch</a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a className="btn btn-ghost" href={profile.resume} download="Sanjay_S_Resume.pdf">Download Resume ↓</a>
            </div>
          </div>
          <div className="hero-photo">
            <img src={photo} alt="Portrait of Sanjay S" width="720" height="932" />
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator">
        <span>Scroll</span>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </header>
  )
}
