import { useEffect, useRef, useState } from 'react'
import { navigation } from '../../data/navigation.js'
import { profile } from '../../data/profile.js'

export default function Footer() {
  const text = useRef(null)
  const [viewBox, setViewBox] = useState('0 0 1000 200')

  // Fit the drawing to the lettering, whichever serif font the device has.
  useEffect(() => {
    const { x, y, width, height } = text.current.getBBox()
    setViewBox(`${x - 8} ${y} ${width + 16} ${height}`)
  }, [])

  return (
    <footer className="footer">
      <div className="container">
        {/* Outlined signature; SVG so it always fits the width. */}
        <svg className="signature" viewBox={viewBox} role="img" aria-label={profile.name}>
          <defs>
            <linearGradient id="signature-glow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" style={{ stopColor: 'var(--c1)' }} />
              <stop offset="0.5" style={{ stopColor: 'var(--c2)' }} />
              <stop offset="1" style={{ stopColor: 'var(--c3)' }} />
            </linearGradient>
          </defs>
          <text ref={text} x="500" y="145">{profile.name}</text>
        </svg>

        <div className="footer-bar">
          <p>© {new Date().getFullYear()} {profile.name}. {profile.role}.</p>
          <nav aria-label="Footer">
            <ul>
              {navigation.filter((item) => item.id !== 'contact').map((item) => (
                <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
              ))}
              <li><a href={`mailto:${profile.email}`}>Email</a></li>
              <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
