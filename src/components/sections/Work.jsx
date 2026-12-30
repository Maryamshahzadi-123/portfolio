import { useEffect, useRef, useState } from 'react'
import { moreWork, work } from '../../data/profile.js'
import Section from '../ui/Section.jsx'
import TechIcon from '../ui/TechIcon.jsx'

// Places the card's light where the pointer is.
const spotlight = (event) => {
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`)
  event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`)
}

// Horizontal slider. The card nearest the middle is "in focus".
export default function Work() {
  const track = useRef(null)
  const [active, setActive] = useState(0)

  const centreOf = (card) => card.offsetLeft + card.clientWidth / 2

  const goTo = (index) => {
    const card = track.current.children[index]
    if (card) track.current.scrollTo({ left: centreOf(card) - track.current.clientWidth / 2 })
  }

  useEffect(() => {
    const element = track.current
    const update = () => {
      const middle = element.scrollLeft + element.clientWidth / 2
      const distances = [...element.children].map((card) => Math.abs(centreOf(card) - middle))
      setActive(distances.indexOf(Math.min(...distances)))
    }
    update()
    element.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      element.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <Section id="work" title="Projects" subtitle="Scroll sideways to explore">
      <div className="slider" ref={track} tabIndex="0" role="group" aria-label="Projects">
        {work.map((item, i) => (
          <article key={item.title} className={`project ${i === active ? 'is-active' : ''}`}
            onClick={() => goTo(i)} onPointerMove={spotlight}>
            <header className="project-head">
              <span className="project-icon"><TechIcon name={item.icon} /></span>
              <span className="project-number">{String(i + 1).padStart(2, '0')}</span>
            </header>
            <h3>{item.title}</h3>
            <ul className="points">
              {item.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <ol className="pipeline">
              {item.flow.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <ul className="chips">
              {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <div className="slider-controls">
        <button onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous project">←</button>
        <div className="dots">
          {work.map((item, i) => (
            <button key={item.title} className={i === active ? 'is-active' : ''} onClick={() => goTo(i)}
              aria-label={`Show ${item.title}`} aria-current={i === active ? 'true' : undefined} />
          ))}
        </div>
        <button onClick={() => goTo(active + 1)} disabled={active === work.length - 1} aria-label="Next project">→</button>
      </div>

      <h3 className="cert-heading">Additional projects</h3>
      <ul className="services more-work">
        {moreWork.map((item) => (
          <li key={item.title} className="service">
            <span className="service-icon"><TechIcon name={item.icon} /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
