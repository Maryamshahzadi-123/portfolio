import { about } from '../../data/profile.js'
import { LaptopRobot } from '../ui/RobotArt.jsx'
import Section from '../ui/Section.jsx'
import Education from './Education.jsx'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="about">
        <LaptopRobot />
        <div className="about-card">
          <h3 className="about-title">Here is a <span>little</span> background</h3>
          {about.map((text) => <p key={text} className="paragraph">{text}</p>)}
        </div>
      </div>
      <Education />
    </Section>
  )
}
