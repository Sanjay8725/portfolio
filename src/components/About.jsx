import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { facts } from '../data/portfolio'

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionHead tag="01 · About" title="Builds software, leads teams, ships on time." />
        <div className="about-grid">
          <Reveal className="about-text">
            <p>
              I'm a final-year CSE student focused on <strong>full stack web development</strong> —
              comfortable moving between a React frontend, an Express or Spring Boot API layer, and
              a MySQL or MongoDB data layer without losing sight of how the pieces fit together.
            </p>
            <p>
              Across three internships I've worked inside Agile teams, taken on a <strong>Team Leadership</strong>{' '}
              role on a live project, and consistently focused on the details that matter in production:
              query performance, secure database connectivity, and REST API integration.
            </p>
            <p>
              I care about <strong>critical thinking over copy-paste</strong> — optimizing a slow query,
              tightening a schema, or catching an edge case before it becomes a bug report.
            </p>
          </Reveal>
          <Reveal className="fact-card">
            {facts.map(([k, v]) => (
              <div className="fact-row" key={k}>
                <span className="k">{k}</span>
                <span className="v">{v}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
