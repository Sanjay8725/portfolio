import Reveal from './Reveal'
import { profile } from '../data/portfolio'

export default function Contact() {
  return (
    <footer id="contact">
      <div className="container">
        <Reveal className="contact-title">
          Let's build the <span className="accent">next layer</span>, together.
        </Reveal>
        <Reveal as="p" className="contact-sub">
          Looking for an entry-level Full Stack Developer? I'm actively interviewing and ready to
          contribute from day one.
        </Reveal>
        <Reveal className="contact-links">
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="btn btn-ghost" href={profile.phoneHref}>{profile.phone}</a>
          <a className="btn btn-ghost" href={profile.resume} download="Sanjay_S_Resume.pdf">Resume ↓</a>
          <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </Reveal>
        <div className="footer-bottom">
          <span>© 2026 Sanjay S</span>
          <span>Built layer by layer — UI / API / Data</span>
        </div>
      </div>
    </footer>
  )
}
