import { useState } from 'react'
import './WaitlistForm.css'
import config from '../config'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function SuccessIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true" className="waitlist-success-icon">
      <circle cx="24" cy="24" r="22" stroke="#c9a84c" strokeWidth="0.8" opacity="0.5" />
      <circle cx="24" cy="24" r="16" stroke="#c9a84c" strokeWidth="0.5" opacity="0.3" />
      <path d="M16 24 L22 30 L32 18" stroke="#c9a84c" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

export default function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <section className="waitlist">
      <div className="waitlist-inner">
        <h2 className="waitlist-heading">Be First to Enter</h2>
        <p className="waitlist-sub">Reserve your place before the doors open.</p>

        {submitted ? (
          <div className="waitlist-success">
            <SuccessIcon />
            <p className="waitlist-success-text">{config.cta.waitlistSuccess}</p>
          </div>
        ) : (
          <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
            <div className="waitlist-field">
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError('') }}
                placeholder={config.cta.waitlistPlaceholder}
                className="waitlist-input"
                aria-label="Email address"
                autoComplete="email"
              />
              {error && <p className="waitlist-error" role="alert">{error}</p>}
            </div>
            <button type="submit" className="waitlist-btn">
              {config.cta.waitlistButton}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
