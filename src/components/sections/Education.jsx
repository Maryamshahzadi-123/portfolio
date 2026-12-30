import { education, certifications } from '../../data/profile.js'
import Section from '../ui/Section.jsx'

export default function Education() {
  return (
    <Section id="education" title="Education">
      {education.map((item) => (
        <article key={item.title} className="entry">
          <header>
            <h3>{item.title}</h3>
            <span className="period">{item.period}</span>
          </header>
          <p className="muted">{item.school}</p>
        </article>
      ))}
      <h3 className="subheading">Certifications</h3>
      <ul className="points">
        {certifications.map((name) => <li key={name}>{name}</li>)}
      </ul>
    </Section>
  )
}
