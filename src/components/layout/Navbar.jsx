import { useState } from 'react'
import { navigation } from '../../data/navigation.js'
import { profile } from '../../data/profile.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <nav className="container">
        <a className="logo" href="#top">{profile.name}</a>
        <button className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <ul id="menu" className={open ? 'is-open' : ''}>
          {navigation.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={() => setOpen(false)}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
