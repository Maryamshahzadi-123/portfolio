import { useState } from 'react'
import { profile } from '../../data/profile.js'

let warmed = false

// Opens the connection to the form service early, to save time on send.
function warmUp() {
  if (warmed || !profile.formEndpoint) return
  warmed = true
  const link = document.createElement('link')
  link.rel = 'preconnect'
  link.href = new URL(profile.formEndpoint).origin
  link.crossOrigin = 'anonymous'
  document.head.append(link)
}

// Sends to profile.formEndpoint when one is set. Without it, the visitor's
// email app opens with the message filled in.
export default function ContactForm() {
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const { name, email, subject, message } = Object.fromEntries(new FormData(form))

    if (!profile.formEndpoint) {
      const body = `${message}\n\nFrom: ${name} (${email})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus(`Your email app should open with the message ready. Press send there, or write to ${profile.email}.`)
      return
    }

    const data = new FormData(form)
    data.set('_subject', `Portfolio message: ${subject}`)
    data.set('_template', 'table')

    // The service can take many seconds, so acknowledge at once and send in the
    // background. The text is put back if sending fails.
    setSending(true)
    setStatus('Got it! Your message is on its way. You can keep browsing.')
    form.reset()

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 30000)
    try {
      const response = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        keepalive: true,
        signal: controller.signal,
      })
      // The service can answer 200 and still report failure in the body.
      const result = await response.json().catch(() => ({}))
      if (!response.ok || String(result.success) === 'false') throw new Error(result.message)
      setStatus('Thank you. Your message has been sent.')
    } catch (error) {
      // Don't overwrite anything typed while waiting.
      for (const [field, value] of Object.entries({ name, email, subject, message })) {
        if (!form.elements[field].value) form.elements[field].value = value
      }
      setStatus(
        error.name === 'AbortError'
          ? `We couldn't confirm your message was sent. Please email ${profile.email}.`
          : `The message could not be sent. Please email ${profile.email}.`,
      )
    } finally {
      clearTimeout(timer)
      setSending(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} onFocus={warmUp}>
      {/* Hidden from people; bots that fill it are ignored by the service. */}
      <input className="honeypot" name="_honey" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <div className="field-row">
        <label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
      </div>
      <label>Subject<input name="subject" placeholder="What is it about?" required /></label>
      <label>Message<textarea name="message" rows="5" placeholder="Write your message" required /></label>
      <button className="button submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'} <span aria-hidden="true">→</span></button>
      <p className="form-status" role="status">{status}</p>
    </form>
  )
}
