import { experience } from '../../data/profile.js'
import Section from '../ui/Section.jsx'
import TechIcon from '../ui/TechIcon.jsx'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="jobs">
        {experience.map((job) => (
          <article key={job.title} className="job">
            <img className="company-logo" src={job.logo} alt={job.company} width="150" height="150" />
            <h3>{job.title}</h3>
            <ul className="icon-row">
              {job.tools.map((tool) => (
                <li key={tool} tabIndex="0" aria-label={tool}>
                  <TechIcon name={tool} />
                  <span className="tooltip" aria-hidden="true">{tool}</span>
                </li>
              ))}
            </ul>
            <p className="dates">{job.period}</p>
            <ul className="points">
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
