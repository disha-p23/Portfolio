import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import './Hero.css'

export default function Hero() {
  // ── STATE ────────────────────────────────────────────────
  // useState gives a component memory. `wordIndex` is the current
  // value; `setWordIndex` changes it. Each change makes React
  // re-render the component, so the screen updates.
  const [wordIndex, setWordIndex] = useState(0)

  // ── EFFECT ───────────────────────────────────────────────
  // useEffect runs code AFTER render. We use it to start a timer.
  // The function we return is "cleanup": it stops the timer
  // when the component leaves the page.
  useEffect(() => {
    const timer = setInterval(() => {
      // Pass a function to read the latest value. % wraps 3 → 0.
      setWordIndex((i) => (i + 1) % profile.rotatingWords.length)
    }, 2200)
    return () => clearInterval(timer)
  }, []) // [] = run once, when the component first appears

  const currentWord = profile.rotatingWords[wordIndex]

  return (
    <section className="hero container" id="top">
      <p className="hero__hello">
        <span className="hero__wave" aria-hidden="true">👋</span>
        Hi, I'm {profile.firstName}
      </p>

      <h1 className="hero__title">
        I build AI that{' '}
        {/* Changing `key` makes React treat this as a NEW element,
            so the CSS pop-in animation replays for every word. */}
        <span key={currentWord} className="hero__word">
          {currentWord}
        </span>
      </h1>

      <p className="hero__intro">{profile.intro}</p>

      <div className="hero__actions">
        <a href="#projects" className="btn btn--pink">
          See what I've built →
        </a>
        <a href={`mailto:${profile.links.email}`} className="btn btn--ghost">
          Say hello
        </a>
      </div>

      {/* Decorative stickers. aria-hidden hides them from screen readers. */}
      <ul className="hero__stickers" aria-hidden="true">
        {profile.stickers.map((label, i) => (
          // style={{}} sets inline CSS. Here it passes a number to the
          // CSS, so each sticker gets its own tilt and float delay.
          <li key={label} className="sticker" style={{ '--i': i }}>
            {label}
          </li>
        ))}
      </ul>
    </section>
  )
}
