import { useEffect, useState } from 'react'
import { profile } from '../../data/profile.js'
import { prefersStill } from '../../hooks/motion.js'
import BotIcon from './BotIcon.jsx'

const DURATION = 1300

// Short opening screen, shown once per browser tab session.
export default function Loader() {
  const [show, setShow] = useState(() => !prefersStill() && !sessionStorage.getItem('intro-seen'))

  useEffect(() => {
    if (!show) return
    // Holds the hero entrance until the screen starts to fade.
    document.documentElement.classList.add('is-loading')
    const reveal = setTimeout(() => document.documentElement.classList.remove('is-loading'), DURATION - 300)
    const done = setTimeout(() => {
      sessionStorage.setItem('intro-seen', '1')
      setShow(false)
    }, DURATION)
    return () => {
      clearTimeout(reveal)
      clearTimeout(done)
      document.documentElement.classList.remove('is-loading')
    }
  }, [show])

  if (!show) return null

  return (
    <div className="loader" style={{ '--duration': `${DURATION}ms` }} aria-hidden="true">
      <div className="loader-core">
        <BotIcon />
      </div>
      <p className="loader-name">{profile.name}</p>
      <p className="loader-role">Artificial Intelligence &amp; Backend</p>
      <span className="loader-bar" />
    </div>
  )
}
