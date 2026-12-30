import { work } from '../../data/profile.js'
import Section from '../ui/Section.jsx'

export default function Work() {
  return (
    <Section id="work" title="Selected work">
      {work.map((item) => (
        <article key={item.title} className="entry">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <p className="meta">{item.tags.join(' · ')}</p>
        </article>
      ))}
    </Section>
  )
}
