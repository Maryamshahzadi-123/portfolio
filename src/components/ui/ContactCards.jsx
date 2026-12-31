import { siGithub } from 'simple-icons'
import { profile } from '../../data/profile.js'

const handle = (url) => url.replace(/\/$/, '').split('/').pop()

const LINKS = [
  {
    label: 'Email',
    detail: profile.email,
    href: `mailto:${profile.email}`,
    icon: <path d="M3 6h18v12H3zM3 7l9 7 9-7" />,
  },
  {
    label: 'LinkedIn',
    detail: `in/${handle(profile.linkedin)}`,
    href: profile.linkedin,
    icon: <path d="M5 10v9M5 5.500v.01M11 19v-9M11 14c0-5 8-5 8 0v5" />,
  },
  {
    label: 'GitHub',
    detail: handle(profile.github),
    href: profile.github,
    icon: <path className="solid" d={siGithub.path} />,
  },
]

export default function ContactCards() {
  return (
    <div className="contact-cards">
      <a className="resume-button" href={profile.resume} download="Maryam_Shahzadi_CV.pdf">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16" /></svg>
        Resume
        <small>PDF</small>
      </a>
      <ul>
        {LINKS.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
            >
              <span className="contact-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">{link.icon}</svg>
              </span>
              <span className="contact-text">
                <strong>{link.label}</strong>
                <span>{link.detail}</span>
              </span>
              <span className="contact-arrow" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
