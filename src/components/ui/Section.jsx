import { useReveal } from '../../hooks/useReveal.js'

export default function Section({ id, title, subtitle, children }) {
  const [ref, visible] = useReveal()

  return (
    <section id={id} ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="container">
        <h2>{title}</h2>
        {subtitle && <p className="subtitle">{subtitle}</p>}
        <div className="section-body">{children}</div>
      </div>
    </section>
  )
}
