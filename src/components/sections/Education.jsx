import { education, certifications, languages } from '../../data/profile.js'
import Section from '../ui/Section.jsx'

function CardIcon({ path }) {
  return (
    <span className="card-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d={path} /></svg>
    </span>
  )
}

const CAP = 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6'
const AWARD = 'M12 3a6 6 0 1 0 .01 0M8.5 14L7 21l5-3 5 3-1.500-7'

const GLOBE = 'M12 3a9 9 0 1 0 .01 0M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="education">
        <div className="edu-grid">
          {education.map((item) => (
            <article key={item.title} className="edu-card">
              <CardIcon path={CAP} />
              <span className="edu-period">{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.school}</p>
            </article>
          ))}
        </div>

        <h3 className="cert-heading">Certifications</h3>
        <ul className="cert-grid">
          {certifications.map((name) => (
            <li key={name} className="cert-card">
              <CardIcon path={AWARD} />
              <span>{name}</span>
            </li>
          ))}
        </ul>

        <h3 className="cert-heading">Languages</h3>
        <ul className="cert-grid">
          {languages.map((language) => (
            <li key={language.name} className="cert-card">
              <CardIcon path={GLOBE} />
              <span>{language.name} <small>{language.level}</small></span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
