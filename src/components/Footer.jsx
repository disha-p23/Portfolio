import { profile } from '../data/profile'
import './Footer.css'

export default function Footer() {
  // Computed when the page loads, so the year never goes stale
  const year = new Date().getFullYear()

  return (
    <footer className="footer container">
      <p>
        © {year} {profile.name} · {profile.location}
      </p>
      <p className="footer__made">
        Hand-built with React &amp; a lot of <span aria-label="coffee">☕</span>
      </p>
      <a href="#top" className="footer__top">
        Back to top ↑
      </a>
    </footer>
  )
}
