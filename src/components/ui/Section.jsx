import { useReveal } from '../../hooks/useReveal.js'

export default function Section({ id, title, children }) {
  const [ref, visible] = useReveal()

  return (
    <section id={id} ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="container section-layout">
        <h2>{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  )
}
