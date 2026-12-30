import { profile, facts } from '../../data/profile.js'
import AgentDiagram from '../ui/AgentDiagram.jsx'
import NeuralCanvas from '../ui/NeuralCanvas.jsx'
import ContactLinks from '../ui/ContactLinks.jsx'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <NeuralCanvas />
      <div className="container">
        <div className="hero-layout">
          <div>
            <p className="role">{profile.role} · {profile.location}</p>
            <h1>{profile.name}</h1>
            <p className="intro">{profile.intro}</p>
            <p className="focus">{profile.focus}</p>
            <ContactLinks />
          </div>
          <AgentDiagram />
        </div>
        <dl className="facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
