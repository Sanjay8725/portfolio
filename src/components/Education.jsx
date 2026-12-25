import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { education } from '../data/portfolio'

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <SectionHead tag="05 · Education" tagClass="da" title="Academic background." />
        <Reveal className="edu-card">
          <div>
            <div className="edu-degree">{education.degree}</div>
            <div className="edu-school">{education.school}</div>
          </div>
          <div className="edu-meta">
            <div><span className="k">Duration</span><span className="v">{education.duration}</span></div>
            <div><span className="k">CGPA</span><span className="v">{education.cgpa}</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
