import { skills } from '../../data/profile.js'
import Section from '../ui/Section.jsx'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="skill-list">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
