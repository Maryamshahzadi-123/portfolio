import { siGithub } from 'simple-icons'
import { profile } from '../../data/profile.js'

export default function ContactLinks({ download = true }) {
  return (
    <div className="buttons">
      <a className="button" href={`mailto:${profile.email}`}>
        <svg className="button-icon icon-mail" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
        </svg>
        Email me
      </a>
      <a className="button button-outline" href={profile.linkedin} target="_blank" rel="noreferrer">
        <span className="button-icon icon-in" aria-hidden="true">in</span>
        LinkedIn
      </a>
      <a className="button button-outline" href={profile.github} target="_blank" rel="noreferrer">
        <svg className="button-icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={siGithub.path} /></svg>
        GitHub
      </a>
      {download && (
        <a className="button button-download" href={profile.resume} download="Maryam_Shahzadi_CV.pdf">
          <svg className="button-icon icon-mail" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
          </svg>
          Download CV
        </a>
      )}
    </div>
  )
}
