import { useEffect, useState } from 'react'

// The colours for each theme are in global.css.
const THEMES = [
  { id: 'aurora', label: 'Aurora', swatch: 'linear-gradient(135deg, #8b2cf5, #ff7a45)' },
  { id: 'ocean', label: 'Ocean', swatch: 'linear-gradient(135deg, #2563eb, #0d9488)' },
  { id: 'emerald', label: 'Emerald', swatch: 'linear-gradient(135deg, #047857, #84cc16)' },
  { id: 'sunset', label: 'Sunset', swatch: 'linear-gradient(135deg, #be123c, #f59e0b)' },
  { id: 'light', label: 'Light', swatch: '#f7f5fc' },
]

export default function ThemePicker() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'aurora')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Storage can be blocked; the theme then lasts for this visit only.
    }
    window.dispatchEvent(new Event('resize')) // redraws the canvas in the new colour
  }, [theme])

  return (
    <div
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
    >
      <button type="button" className="theme-toggle" aria-label="Change theme" aria-expanded={open} title="Change theme" onClick={(event) => { event.currentTarget.focus(); setOpen(!open) }}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 2-2s-1-1.500 0-2.500 3 .5 5-1 2-3 2-4c0-5-4-8.500-9-8.500z" />
          <path d="M7.500 11h.01M10 7.500h.01M14.500 7.500h.01" />
        </svg>
      </button>
      {open && (
        <div className="theme-menu" role="group" aria-label="Theme">
          {THEMES.map((item) => (
            <button key={item.id} type="button" aria-pressed={theme === item.id} onClick={(event) => { event.currentTarget.focus(); setTheme(item.id); setOpen(false) }}>
              <i style={{ background: item.swatch }} />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
