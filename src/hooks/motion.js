import { useEffect, useState } from 'react'

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const GLYPHS = '01<>/{}[]=+*#'
export const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]

// Reveals `text` letter by letter out of random glyphs.
export function useDecode(text, delay = 0) {
  const [output, setOutput] = useState(text)

  useEffect(() => {
    if (prefersStill()) return
    let step = 0
    let timer
    const tick = () => {
      step += 0.5
      setOutput([...text].map((c, i) => (i < step || c === ' ' ? c : randomGlyph())).join(''))
      if (step < text.length) timer = setTimeout(tick, 45)
    }
    setOutput([...text].map((c) => (c === ' ' ? c : randomGlyph())).join(''))
    timer = setTimeout(tick, delay)
    return () => clearTimeout(timer)
  }, [text, delay])

  return output
}

// Types and deletes each phrase in turn.
export function useTyping(phrases) {
  const [{ index, length, deleting }, setState] = useState({ index: 0, length: 0, deleting: false })

  useEffect(() => {
    if (prefersStill()) return
    const full = length === phrases[index].length
    const wait = !deleting && full ? 1600 : deleting ? 35 : 70
    const timer = setTimeout(() => {
      if (!deleting && full) setState({ index, length, deleting: true })
      else if (deleting && length === 0) setState({ index: (index + 1) % phrases.length, length: 0, deleting: false })
      else setState({ index, length: length + (deleting ? -1 : 1), deleting })
    }, wait)
    return () => clearTimeout(timer)
  }, [index, length, deleting, phrases])

  return prefersStill() ? phrases[0] : phrases[index].slice(0, length)
}
