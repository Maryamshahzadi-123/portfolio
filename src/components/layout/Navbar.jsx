import { useEffect, useState } from 'react'
import { navigation } from '../../data/navigation.js'
import { profile } from '../../data/profile.js'

// The id of the section currently under the upper part of the screen.
function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const passed = navigation.filter((item) => document.getElementById(item.id)?.getBoundingClientRect().top <= line)
      setActive((atEnd ? navigation.at(-1) : passed.at(-1))?.id ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return active
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const initials = profile.name.split(' ').map((word) => word[0]).join('')

  return (
    <header className="navbar">
      <nav className={open ? 'is-open' : ''}>
        <a className="logo" href="#top">
          <span className="logo-mark" aria-hidden="true">{initials}</span>
          {profile.name}
        </a>
        <button className="menu-button" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
        <ul id="menu">
          {navigation.filter((item) => item.id !== 'contact').map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={active === item.id ? 'true' : undefined} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a className="nav-cv" href={profile.resume} download="Maryam_Shahzadi_CV.pdf" onClick={() => setOpen(false)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16" /></svg>
              Download CV
            </a>
          </li>
          <li>
            <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let’s talk</a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
