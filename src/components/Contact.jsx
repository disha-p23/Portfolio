import { useState } from 'react'
import { profile } from '../data/profile'
import Reveal from './Reveal'
import './Contact.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const { email, github, linkedin } = profile.links // object destructuring

  // `async` lets us `await` the clipboard, which the browser does in the background
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000) // reset the label after 2s
    } catch {
      // Clipboard can be blocked (e.g. on non-https pages); fall back to email app
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <section className="section container" id="contact">
      <Reveal className="contact">
        <p className="contact__label">04 · Contact</p>
        <h2 className="contact__title">
          Got an AI problem that needs <span className="contact__squiggle">shipping</span>?
        </h2>
        <p className="contact__text">
          I'm looking for roles where I can build and ship AI products. Whether
          you're hiring, building something, or want to compare notes on agents,
          my inbox is open.
        </p>

        <div className="contact__actions">
          <a href={`mailto:${email}`} className="btn btn--pink">
            ✉️ {email}
          </a>
          <button type="button" className="btn btn--ghost" onClick={copyEmail}>
            {copied ? '✅ Copied!' : '📋 Copy email'}
          </button>
        </div>

        {/* aria-live makes screen readers announce the "Copied" change */}
        <p className="sr-only" aria-live="polite">
          {copied ? 'Email copied to clipboard' : ''}
        </p>

        <ul className="contact__socials">
          <li>
            <a href={github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </li>
          {linkedin && (
            <li>
              <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </li>
          )}
        </ul>
      </Reveal>
    </section>
  )
}
