import { services } from '../../data/profile.js'
import Section from '../ui/Section.jsx'
import TechIcon from '../ui/TechIcon.jsx'

export default function Services() {
  return (
    <Section id="services" title="What I do">
      <ul className="services">
        {services.map((service) => (
          <li key={service.title} className="service">
            <span className="service-icon"><TechIcon name={service.icon} /></span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
