import './Hero.css'
import config from '../config'

function BotanicalCorner({ position }) {
  const transforms = {
    topLeft: 'translate(20, 20)',
    topRight: 'translate(180, 20) scale(-1, 1)',
    bottomLeft: 'translate(20, 180) scale(1, -1)',
    bottomRight: 'translate(180, 180) scale(-1, -1)',
  }
  return (
    <g transform={transforms[position]} opacity="0.18">
      <path d="M0,0 C20,10 35,30 30,60" stroke="#c9a84c" strokeWidth="0.6" fill="none" />
      <path d="M0,0 C10,20 5,45 -10,65" stroke="#c9a84c" strokeWidth="0.5" fill="none" />
      <path d="M5,15 C18,12 28,5 35,0" stroke="#c9a84c" strokeWidth="0.5" fill="none" />
      <path d="M8,28 C22,22 34,18 42,12" stroke="#c9a84c" strokeWidth="0.4" fill="none" />
      <path d="M10,42 C20,38 30,35 38,28" stroke="#c9a84c" strokeWidth="0.4" fill="none" />
      <ellipse cx="12" cy="48" rx="7" ry="3.5" transform="rotate(-30 12 48)" stroke="#c9a84c" strokeWidth="0.4" fill="none" />
      <ellipse cx="20" cy="22" rx="6" ry="3" transform="rotate(20 20 22)" stroke="#c9a84c" strokeWidth="0.4" fill="none" />
      <ellipse cx="28" cy="8" rx="5" ry="2.5" transform="rotate(60 28 8)" stroke="#c9a84c" strokeWidth="0.4" fill="none" />
    </g>
  )
}

function SmokeDivider() {
  return (
    <svg width="120" height="20" viewBox="0 0 120 20" fill="none" aria-hidden="true" style={{ margin: '0 auto' }}>
      <path d="M0,10 Q15,5 30,10 Q45,15 60,10 Q75,5 90,10 Q105,15 120,10" stroke="#c9a84c" strokeWidth="0.8" fill="none" opacity="0.5" />
      <circle cx="60" cy="10" r="2" fill="#c9a84c" opacity="0.6" />
      <circle cx="30" cy="10" r="1" fill="#c9a84c" opacity="0.3" />
      <circle cx="90" cy="10" r="1" fill="#c9a84c" opacity="0.3" />
    </svg>
  )
}

function ScrollIndicator() {
  return (
    <div className="hero-scroll-indicator" aria-hidden="true">
      <div className="hero-scroll-dot" />
      <div className="hero-scroll-line" />
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero">
      {/* Botanical corner decorations */}
      <svg
        className="hero-botanicals"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <BotanicalCorner position="topLeft" />
        <BotanicalCorner position="topRight" />
        <BotanicalCorner position="bottomLeft" />
        <BotanicalCorner position="bottomRight" />
      </svg>

      {/* Atmospheric glow overlay */}
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-content">
        <p className="hero-eyebrow">Est. MMXXV</p>

        <div className="hero-rule" aria-hidden="true" />

        <h1 className="hero-brand">{config.brand.name}</h1>

        <div className="hero-rule" aria-hidden="true" />

        <SmokeDivider />

        <h2 className="hero-tagline">{config.brand.tagline}</h2>

        <p className="hero-sub">{config.brand.subTagline}</p>
      </div>

      <ScrollIndicator />
    </section>
  )
}
