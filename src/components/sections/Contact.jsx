import { profile } from '../../data/profile.js'
import Section from '../ui/Section.jsx'
import ContactLinks from '../ui/ContactLinks.jsx'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="paragraph">
        You can reach me at <a href={`mailto:${profile.email}`}>{profile.email}</a> or connect with me on LinkedIn.
      </p>
      <ContactLinks />
    </Section>
  )
}
