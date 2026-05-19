import './SocialLinks.css'
import config from '../config'

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="11" cy="11" r="4.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="16.5" cy="5.5" r="1" fill="currentColor" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M15 2 C15 2 15.5 5.5 19 6.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M15 2 L15 14.5 C15 17.5 12.5 20 9.5 20 C6.5 20 4 17.5 4 14.5 C4 11.5 6.5 9 9.5 9 C10.2 9 10.9 9.1 11.5 9.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PinterestIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M8 9 C8 6.8 9.8 5 12 5 C14.2 5 16 6.8 16 9 C16 11.8 14.4 14 12.4 14 C11.5 14 10.7 13.5 10.4 12.8 L9.5 16.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

const links = [
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'tiktok', label: 'TikTok', Icon: TikTokIcon },
  { key: 'pinterest', label: 'Pinterest', Icon: PinterestIcon },
]

export default function SocialLinks() {
  return (
    <footer className="social-footer">
      <p className="social-eyebrow">Follow the Journey</p>

      <nav className="social-links" aria-label="Social media links">
        {links.map(({ key, label, Icon }) => (
          <a
            key={key}
            href={config.social[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="social-link"
          >
            <Icon />
          </a>
        ))}
      </nav>

      <div className="social-bottom-rule" aria-hidden="true" />

      <p className="social-copyright">
        © {new Date().getFullYear()} Himalayan Aromas. All rights reserved.
      </p>
    </footer>
  )
}
