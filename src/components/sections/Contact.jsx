import { profile } from '../../data/profile.js'
import ContactForm from '../ui/ContactForm.jsx'
import ContactLinks from '../ui/ContactLinks.jsx'
import { HelloRobot } from '../ui/RobotArt.jsx'
import Section from '../ui/Section.jsx'

export default function Contact() {
  return (
    <Section id="contact" title="Contact" subtitle="Send me a message">
      <div className="contact-layout">
        <div className="contact-aside">
          <div className="contact-robot"><HelloRobot /></div>
          <p className="paragraph">
            You can also reach me at <a href={`mailto:${profile.email}`}>{profile.email}</a> or call <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>.
          </p>
          <ContactLinks />
        </div>
        <ContactForm />
      </div>
    </Section>
  )
}
