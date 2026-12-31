import { experience } from '../../data/profile.js'
import Section from '../ui/Section.jsx'
import TechIcon from '../ui/TechIcon.jsx'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="jobs">
        {experience.map((job) => (
          <article key={job.title} className="job">
            <img className="company-logo" src={job.logo} alt={job.company} width="84" height="84" />
            <div>
              <div className="job-head">
                <h3>{job.title}</h3>
              </div>
              <p className="dates">{job.company} · {job.period}</p>
              {job.note && <p className="job-note">{job.note}</p>}
              <ul className="points">
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <ul className="tech" aria-label="Technologies">
                {job.tools.map((tool) => (
                  <li key={tool}>
                    <TechIcon name={tool} />
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
