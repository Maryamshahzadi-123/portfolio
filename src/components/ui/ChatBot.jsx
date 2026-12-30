import { useEffect, useRef, useState } from 'react'
import { answer, greeting, suggestions } from '../../data/assistant.js'

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([{ from: 'bot', text: greeting }])
  const log = useRef(null)
  const input = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (open) input.current.focus({ preventScroll: true })
  }, [open])

  // Show a new reply from its first line, so long answers can be read downwards.
  useEffect(() => {
    const last = log.current?.lastElementChild
    if (last) log.current.scrollTop = last.offsetTop - 12
  }, [messages, open])

  const ask = (question) => {
    if (!question.trim()) return
    setMessages((all) => [...all, { from: 'user', text: question.trim() }, { from: 'bot', ...answer(question) }])
    setDraft('')
  }

  const close = () => {
    setOpen(false)
    toggle.current.focus({ preventScroll: true })
  }

  // On small screens the panel covers the page, so close it before jumping to a section.
  const follow = (href) => {
    if (href.startsWith('#') && window.innerWidth < 600) setOpen(false)
  }

  return (
    <div className="chat" onKeyDown={(event) => event.key === 'Escape' && open && close()}>
      {open && (
        <section className="chat-panel" id="chat-panel" aria-label="Portfolio assistant">
          <header className="chat-head">
            <strong>Portfolio assistant</strong>
            <span>Automated answers about Maryam</span>
            <button type="button" onClick={close} aria-label="Close chat">×</button>
          </header>

          <div className="chat-log" ref={log} aria-live="polite">
            {messages.map((message, index) => (
              <div key={index} className={`chat-msg is-${message.from}`}>
                <p>{message.text}</p>
                {message.links && (
                  <div className="chat-links">
                    {message.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        download={link.download ? '' : undefined}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        onClick={() => follow(link.href)}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="chat-chips">
            {suggestions.map((item) => <button key={item} type="button" onClick={() => ask(item)}>{item}</button>)}
          </div>

          <form className="chat-form" onSubmit={(event) => { event.preventDefault(); ask(draft) }}>
            <input ref={input} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask about Maryam…" aria-label="Your question" maxLength={200} />
            <button type="submit">Send</button>
          </form>
        </section>
      )}

      <button ref={toggle} type="button" className="chat-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="chat-panel" aria-label={open ? 'Close chat' : 'Ask about Maryam'}>
        {open ? (
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M16 16l16 16M32 16L16 32" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <g className="bot-orbit">
              <circle cx="24" cy="24" r="21" fill="none" stroke="#fff" strokeOpacity="0.35" strokeDasharray="3 6" />
              <circle cx="24" cy="3" r="2.6" fill="#fff" />
              <circle cx="42.200" cy="34.500" r="2" fill="#7ee8ff" />
              <circle cx="5.800" cy="34.500" r="2" fill="#ffd27a" />
            </g>
            <g className="bot-head">
              <path d="M24 16v-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
              <circle className="bot-signal" cx="24" cy="10.500" r="2.4" fill="#7ee8ff" />
              <path d="M12 23v6M36 23v6" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
              <rect x="14" y="16" width="20" height="19" rx="7" fill="#fff" />
              <rect x="17" y="20" width="14" height="8" rx="4" fill="#1b1030" />
              <g className="bot-eyes" fill="#7ee8ff">
                <circle cx="21" cy="24" r="2" />
                <circle cx="27" cy="24" r="2" />
              </g>
              <path d="M21 31.500q3 1.800 6 0" fill="none" stroke="#8b2cf5" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          </svg>
        )}
      </button>
    </div>
  )
}
