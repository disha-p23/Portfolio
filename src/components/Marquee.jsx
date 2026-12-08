import { marquee } from '../data/profile'
import './Marquee.css'

// An endlessly scrolling ribbon of words.
// The trick: render the list TWICE in a row, then slide the whole track left
// by exactly 50%. At that moment copy #2 sits where copy #1 started, so the
// animation can jump back to 0 without any visible seam.
export default function Marquee() {
  const doubled = [...marquee, ...marquee] // "..." spreads an array's items

  return (
    <div className="marquee" aria-label={marquee.join(', ')}>
      <ul className="marquee__track" aria-hidden="true">
        {doubled.map((word, i) => (
          // The same word appears twice, so the index makes the key unique
          <li key={`${word}-${i}`}>
            {word} <span className="marquee__star">✦</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
