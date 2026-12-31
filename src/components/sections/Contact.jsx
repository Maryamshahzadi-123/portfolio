import ContactForm from '../ui/ContactForm.jsx'
import ContactCards from '../ui/ContactCards.jsx'
import { HelloRobot } from '../ui/RobotArt.jsx'
import Section from '../ui/Section.jsx'

export default function Contact() {
  return (
    <Section id="contact" title="Contact" subtitle="Send me a message">
      <div className="contact-layout">
        <ContactCards />
        <div className="contact-aside">
          <div className="contact-robot"><HelloRobot /></div>
        </div>
        <ContactForm />
      </div>
    </Section>
  )
}
