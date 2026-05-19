import { useState, useEffect } from 'react'
import './Countdown.css'
import config from '../config'

function getTimeRemaining(target) {
  const total = Date.parse(target) - Date.now()
  if (total <= 0) return null
  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / 1000 / 60) % 60),
    seconds: Math.floor((total / 1000) % 60),
  }
}

function pad(n) {
  return String(n).padStart(2, '0')
}

function TimeUnit({ value, label, showSep }) {
  return (
    <>
      <div className="countdown-unit">
        <span className="countdown-number">{pad(value)}</span>
        <span className="countdown-label">{label}</span>
      </div>
      {showSep && <span className="countdown-sep" aria-hidden="true">·</span>}
    </>
  )
}

export default function Countdown() {
  const [time, setTime] = useState(() => getTimeRemaining(config.launchDate))

  useEffect(() => {
    const id = setInterval(() => {
      setTime(getTimeRemaining(config.launchDate))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="countdown">
      <p className="countdown-eyebrow">Time Remaining</p>

      {time ? (
        <div className="countdown-timer" role="timer" aria-live="off">
          <TimeUnit value={time.days} label="Days" showSep />
          <TimeUnit value={time.hours} label="Hours" showSep />
          <TimeUnit value={time.minutes} label="Minutes" showSep />
          <TimeUnit value={time.seconds} label="Seconds" showSep={false} />
        </div>
      ) : (
        <p className="countdown-begun">The ritual has begun.</p>
      )}

      <div className="countdown-rule" aria-hidden="true" />
    </section>
  )
}
