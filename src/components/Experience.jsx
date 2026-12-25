import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <SectionHead tag="03 · Experience" tagClass="be" title="Where I've worked." />
        <div className="timeline">
          {experience.map((job) => (
            <Reveal className="exp-item" key={job.company}>
              <div className="exp-head">
                <span className="exp-role">{job.role}</span>
                <span className="exp-dates">{job.dates}</span>
              </div>
              <div className="exp-company">{job.company}</div>
              {job.tags.length > 0 && (
                <div className="exp-tags">
                  {job.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              )}
              <ul className="exp-bullets">
                {job.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
