import { profile, facts } from '../../data/profile.js'
import RobotHand from '../ui/RobotHand.jsx'
import NeuralCanvas from '../ui/NeuralCanvas.jsx'
import { useDecode, useTyping } from '../../hooks/motion.js'
import ContactLinks from '../ui/ContactLinks.jsx'

export default function Hero() {
  const name = useDecode(profile.name, 1400)
  const typed = useTyping(profile.typing)

  return (
    <section id="top" className="hero">
      <div className="hero-fx" aria-hidden="true">
        <NeuralCanvas />
      </div>
      <div className="container">
        <div className="hero-layout">
          <div>
            <p className="hello">Hello! <span className="hand" aria-hidden="true">👋</span></p>
            <h1 aria-label={`I am ${profile.name}, ${profile.role}`}>
              <span className="iam">I am {name},</span>
              <span className="title">{profile.role}</span>
            </h1>
            <p className="intro">{profile.intro}</p>
            <p className="focus" aria-label={profile.focus}>
              I work on <span className="typed">{typed}</span><span className="caret" />
            </p>
            <ContactLinks download={false} />
          </div>
          <div className="hero-robot"><RobotHand /></div>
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
