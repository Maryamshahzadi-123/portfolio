import { useEffect, useState } from 'react'
import { prefersStill, randomGlyph } from '../../hooks/motion.js'

const noise = () => Array.from({ length: 4000 }, randomGlyph).join(' ')

// Short opening screen of shifting glyphs.
export default function Loader() {
  const [show, setShow] = useState(() => !prefersStill())
  const [text, setText] = useState(noise)

  useEffect(() => {
    if (!show) return
    const shuffle = setInterval(() => setText(noise()), 90)
    const done = setTimeout(() => setShow(false), 1400)
    return () => {
      clearInterval(shuffle)
      clearTimeout(done)
    }
  }, [show])

  if (!show) return null

  return (
    <div className="loader" aria-hidden="true">
      <p>{text}</p>
      <span>Loading</span>
    </div>
  )
}
