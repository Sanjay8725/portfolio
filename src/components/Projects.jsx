import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { projects } from '../data/portfolio'

function ProjectCard({ p }) {
  return (
    <Reveal className={`project-card ${p.variant}`}>
      <div className="project-strip">
        {Array.from({ length: p.strip }, (_, i) => <span key={i} />)}
      </div>
      <div className="project-body">
        <div className="project-title">{p.title}</div>
        <div className="project-role">{p.role}</div>
        <p className="project-desc">{p.desc}</p>
        {p.features.length > 0 && (
          <ul className="project-features">
            {p.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
        )}
        <div className="project-stack">
          {p.stack.map((s) => <span key={s}>{s}</span>)}
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <SectionHead tag="04 · Projects" tagClass="be" title="What I've built." />
        <div className="project-grid">
          {projects.map((p) => <ProjectCard p={p} key={p.title} />)}
        </div>
      </div>
    </section>
  )
}
