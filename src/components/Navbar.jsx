import { navLinks, profile } from '../data/profile'
import './Navbar.css'

// A component is just a function that returns JSX (HTML-like markup).
// Its name must start with a capital letter.
export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="container navbar__inner" aria-label="Main">
        <a href="#top" className="navbar__logo">
          {/* Curly braces {} drop a JavaScript value into the markup */}
          {profile.firstName}
          <span className="navbar__dot">.</span>
        </a>

        <ul className="navbar__links">
          {/* .map() turns each item of an array into a piece of JSX.
              Each item needs a unique `key` so React can track it. */}
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
