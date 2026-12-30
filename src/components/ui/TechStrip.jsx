import { skills } from '../../data/profile.js'

const items = skills.flatMap((skill) => skill.items)

// Scrolling band of technologies. The second copy makes the loop seamless.
export default function TechStrip() {
  return (
    <div className="strip">
      <div className="strip-track">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy}>
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        ))}
      </div>
    </div>
  )
}
