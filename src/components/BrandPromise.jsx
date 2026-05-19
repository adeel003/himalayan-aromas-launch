import './BrandPromise.css'

const offerings = [
  {
    id: 'fragrances',
    title: 'Botanical Fragrances',
    description: 'Rare botanical extracts distilled into perfumes that tell the story of ancient forests and mountain bloom.',
    Icon: () => (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="28" r="7" stroke="#c9a84c" strokeWidth="0.8" />
        <path d="M20 21 C20 21 14 16 14 10 C14 6.5 16.5 4 20 4 C23.5 4 26 6.5 26 10 C26 16 20 21 20 21Z" stroke="#c9a84c" strokeWidth="0.8" fill="none" />
        <path d="M14 10 C11 8 8 10 8 13 C8 17 14 18 20 21" stroke="#c9a84c" strokeWidth="0.6" fill="none" />
        <path d="M26 10 C29 8 32 10 32 13 C32 17 26 18 20 21" stroke="#c9a84c" strokeWidth="0.6" fill="none" />
        <circle cx="20" cy="28" r="2" stroke="#c9a84c" strokeWidth="0.6" />
      </svg>
    ),
  },
  {
    id: 'oils',
    title: 'Essential Oils',
    description: 'Single-origin essential oils sourced from Himalayan botanicals — pure, potent, and ceremonially crafted.',
    Icon: () => (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M20 6 C20 6 12 18 12 25 C12 30.5 15.6 35 20 35 C24.4 35 28 30.5 28 25 C28 18 20 6 20 6Z" stroke="#c9a84c" strokeWidth="0.8" fill="none" />
        <path d="M14 27 C15 24 18 22 20 22" stroke="#c9a84c" strokeWidth="0.6" strokeLinecap="round" />
        <path d="M20 10 L20 14" stroke="#c9a84c" strokeWidth="0.5" strokeLinecap="round" />
        <path d="M16 14 L18 17" stroke="#c9a84c" strokeWidth="0.5" strokeLinecap="round" />
        <path d="M24 14 L22 17" stroke="#c9a84c" strokeWidth="0.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'diffusers',
    title: 'Diffusers',
    description: 'Sculptural diffusers that transform fragrance into atmosphere — ritual objects as much as functional pieces.',
    Icon: () => (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M13 34 L27 34 L25 24 L15 24 Z" stroke="#c9a84c" strokeWidth="0.8" fill="none" />
        <rect x="15" y="20" width="10" height="4" rx="1" stroke="#c9a84c" strokeWidth="0.7" fill="none" />
        <path d="M20 20 L20 16" stroke="#c9a84c" strokeWidth="0.7" strokeLinecap="round" />
        <path d="M17 13 C17 13 15 10 17 7 C19 4 17 2 17 2" stroke="#c9a84c" strokeWidth="0.7" strokeLinecap="round" fill="none" />
        <path d="M20 14 C20 14 18 11 20 8 C22 5 20 3 20 3" stroke="#c9a84c" strokeWidth="0.7" strokeLinecap="round" fill="none" />
        <path d="M23 13 C23 13 21 10 23 7 C25 4 23 2 23 2" stroke="#c9a84c" strokeWidth="0.7" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  {
    id: 'rituals',
    title: 'Personalized Rituals',
    description: 'Bespoke fragrance consultations and ritual curation — a deeply personal sensory experience designed for you.',
    Icon: () => (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="15" stroke="#c9a84c" strokeWidth="0.6" />
        <circle cx="20" cy="20" r="10" stroke="#c9a84c" strokeWidth="0.5" />
        <circle cx="20" cy="20" r="5" stroke="#c9a84c" strokeWidth="0.6" />
        <circle cx="20" cy="20" r="1.5" stroke="#c9a84c" strokeWidth="0.8" />
        <line x1="20" y1="5" x2="20" y2="9" stroke="#c9a84c" strokeWidth="0.5" />
        <line x1="20" y1="31" x2="20" y2="35" stroke="#c9a84c" strokeWidth="0.5" />
        <line x1="5" y1="20" x2="9" y2="20" stroke="#c9a84c" strokeWidth="0.5" />
        <line x1="31" y1="20" x2="35" y2="20" stroke="#c9a84c" strokeWidth="0.5" />
        <line x1="9.7" y1="9.7" x2="12.5" y2="12.5" stroke="#c9a84c" strokeWidth="0.4" />
        <line x1="27.5" y1="27.5" x2="30.3" y2="30.3" stroke="#c9a84c" strokeWidth="0.4" />
        <line x1="30.3" y1="9.7" x2="27.5" y2="12.5" stroke="#c9a84c" strokeWidth="0.4" />
        <line x1="12.5" y1="27.5" x2="9.7" y2="30.3" stroke="#c9a84c" strokeWidth="0.4" />
      </svg>
    ),
  },
]

export default function BrandPromise() {
  return (
    <section className="brand-promise">
      <div className="brand-promise-header">
        <div className="brand-promise-rule" aria-hidden="true" />
        <h2 className="brand-promise-heading">The Ritual Collection</h2>
        <p className="brand-promise-sub">Four pillars of botanical luxury</p>
      </div>

      <div className="brand-promise-grid">
        {offerings.map(({ id, title, description, Icon }) => (
          <article key={id} className="brand-card">
            <div className="brand-card-icon">
              <Icon />
            </div>
            <h3 className="brand-card-title">{title}</h3>
            <p className="brand-card-desc">{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
