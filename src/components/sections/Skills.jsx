import { skills } from '../../data/profile.js'
import Section from '../ui/Section.jsx'
import TechIcon from '../ui/TechIcon.jsx'

export default function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Hover over an icon to see its name">
      <div className="skill-groups">
        {skills.map(({ group, items, also }) => (
          <div key={group} className="skill-group">
            <h3>{group}</h3>
            {items.length > 0 && (
              <ul className="skill-circles">
                {items.map((name) => (
                  <li key={name} tabIndex="0" aria-label={name}>
                    <TechIcon name={name} />
                    <span className="tooltip" aria-hidden="true">{name}</span>
                  </li>
                ))}
              </ul>
            )}
            {also && (
              <ul className="chips">
                {also.map((name) => <li key={name}>{name}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
    </Section>
  )
}
