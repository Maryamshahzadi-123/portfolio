import { experience } from '../../data/profile.js'
import Section from '../ui/Section.jsx'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((job) => (
        <article key={job.title} className="entry">
          <header>
            <h3>{job.title}</h3>
            <span className="period">{job.period}</span>
          </header>
          <p className="muted">{job.company}</p>
          <ul className="points">
            {job.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </article>
      ))}
    </Section>
  )
}
