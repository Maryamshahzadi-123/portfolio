import { about } from '../../data/profile.js'
import Section from '../ui/Section.jsx'

export default function About() {
  return (
    <Section id="about" title="About">
      {about.map((text) => <p key={text} className="paragraph">{text}</p>)}
    </Section>
  )
}
