import { profile } from '../../data/profile.js'

export default function ContactLinks() {
  return (
    <div className="buttons">
      <a className="button" href={`mailto:${profile.email}`}>Email me</a>
      <a className="button button-outline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
    </div>
  )
}
