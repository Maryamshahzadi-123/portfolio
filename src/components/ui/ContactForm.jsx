import { useState } from 'react'
import { profile } from '../../data/profile.js'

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

    setSending(true)
    setStatus('')
    try {
      const response = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!response.ok) throw new Error(response.statusText)
      form.reset()
      setStatus('Thank you. Your message has been sent.')
    } catch {
      setStatus(`The message could not be sent. Please email ${profile.email}.`)
    } finally {
      setSending(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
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
