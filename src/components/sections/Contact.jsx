import { useMemo, useState } from 'react'
import Reveal from '../Reveal'
import { CONTACT, SERVICE_OPTIONS } from '../../data/site'
import { useCurrency } from '../../hooks/useCurrency'

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  service: SERVICE_OPTIONS[0],
  budget: 'starter',
  msg: '',
}

export default function Contact() {
  const { currency, formatFromUsd } = useCurrency()
  const [form, setForm] = useState(EMPTY)
  const [note, setNote] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const budgetOptions = useMemo(
    () => [
      { value: 'starter', label: `${formatFromUsd(799)} – Starter Website` },
      { value: 'growth', label: `${formatFromUsd(1499)} – Growth Website + Local SEO` },
      { value: 'custom', label: `${formatFromUsd(2500)}+ – Custom Web / App / Retainer` },
      { value: 'unsure', label: 'Not sure yet — start with Free Audit' },
    ],
    [formatFromUsd],
  )

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !/\S+@\S+\.\S+/.test(form.email) || !form.phone.trim() || !form.msg.trim()) {
      setNote({ ok: false, text: 'Please fill in your name, valid email, phone number, and project details.' })
      return
    }
    setNote({ ok: true, text: 'Thanks! We received your request and will reply within 1 business day.' })
    setSubmitted(true)
    setForm(EMPTY)
  }

  return (
    <section className="section" id="contact">
      <div className="container grid2">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h2>Let's talk about your project</h2>
          <p>Fill in the form and our team will get back to you shortly.</p>
          <ul className="contact">
            <li>📧 <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li>📞 <a href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
            <li>📍 {CONTACT.address}</li>
          </ul>
        </Reveal>
        <Reveal as="form" className="form" onSubmit={onSubmit} noValidate>
          {submitted ? (
            <div style={{ padding: '16px 0' }}>
              <h3 style={{ marginBottom: 8 }}>Thank you — your inquiry is in!</h3>
              <p style={{ color: 'var(--mute)', marginBottom: 16 }}>
                Our team will review your project details and follow up within 1 business day (with US EST/CST overlap).
              </p>
              <button className="btn btn--ghost" type="button" onClick={() => { setSubmitted(false); setNote(null) }}>
                Send another message
              </button>
            </div>
          ) : (
            <>
              <div className="row">
                <label>Name
                  <input name="name" value={form.name} onChange={onChange} placeholder="Your full name" required />
                </label>
                <label>Email
                  <input type="email" name="email" value={form.email} onChange={onChange} placeholder="you@company.com" required />
                </label>
              </div>
              <div className="row">
                <label>Phone / WhatsApp
                  <input type="tel" name="phone" value={form.phone} onChange={onChange} placeholder="+1 (555) 123-4567" required />
                </label>
                <label>Estimated Budget ({currency})
                  <select name="budget" value={form.budget} onChange={onChange}>
                    {budgetOptions.map((b) => (
                      <option key={b.value} value={b.value}>{b.label}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>Service
                <select name="service" value={form.service} onChange={onChange}>
                  {SERVICE_OPTIONS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label>Project details
                <textarea name="msg" rows="4" value={form.msg} onChange={onChange} placeholder="Tell us about your business, website URL, and goals..." required />
              </label>
              <button className="btn" type="submit">Send Message</button>
              <p className="note" style={{ color: note?.ok ? '#4ade80' : '#f87171' }} role="status">{note?.text}</p>
            </>
          )}
        </Reveal>
      </div>
    </section>
  )
}
