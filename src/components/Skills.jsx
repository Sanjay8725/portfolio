import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { skillGroups } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <SectionHead tag="02 · Skills" tagClass="fe" title="Technical toolkit." />
        <div className="skill-groups">
          {skillGroups.map((g) => (
            <Reveal className={`skill-group ${g.key}`} key={g.title}>
              <div className="skill-group-title">{g.title}</div>
              <div className="chip-row">
                {g.items.map((item) => (
                  <span className="chip" key={item}>{item}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
