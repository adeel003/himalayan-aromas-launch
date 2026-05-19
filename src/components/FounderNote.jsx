import './FounderNote.css'
import config from '../config'

function LeafMark() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="founder-leaf">
      <path
        d="M18 32 C18 32 4 22 4 12 C4 6 10 2 18 4 C26 2 32 6 32 12 C32 22 18 32 18 32Z"
        stroke="#c9a84c"
        strokeWidth="0.7"
        fill="none"
        opacity="0.45"
      />
      <path d="M18 32 L18 8" stroke="#c9a84c" strokeWidth="0.5" fill="none" opacity="0.3" />
      <path d="M18 16 C18 16 12 14 10 10" stroke="#c9a84c" strokeWidth="0.4" fill="none" opacity="0.3" />
      <path d="M18 22 C18 22 24 20 26 16" stroke="#c9a84c" strokeWidth="0.4" fill="none" opacity="0.3" />
    </svg>
  )
}

export default function FounderNote() {
  return (
    <section className="founder">
      <div className="founder-inner">
        <div className="founder-top-rule" aria-hidden="true" />
        <LeafMark />
        <blockquote className="founder-text">
          {config.brand.founderNote}
        </blockquote>
        <p className="founder-attribution">{config.brand.founderAttribution}</p>
      </div>
    </section>
  )
}
