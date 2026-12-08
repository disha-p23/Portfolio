import './SectionHeading.css'

// ── PROPS ────────────────────────────────────────────────────
// Props are a component's inputs, like function arguments.
// Usage:  <SectionHeading number="01" title="Work" kicker="..." />
// We "destructure" them right in the parameter list: ({ number, title, kicker })
export default function SectionHeading({ number, title, kicker, color = 'yellow' }) {
  return (
    <div className="section-heading">
      {/* --accent is read by the CSS, so each heading can have its own color */}
      <span className="section-heading__number" style={{ '--accent': `var(--${color})` }}>
        {number}
      </span>
      <h2 className="section-heading__title">{title}</h2>
      {/* `kicker && (...)` renders the paragraph only if a kicker was passed */}
      {kicker && <p className="section-heading__kicker">{kicker}</p>}
    </div>
  )
}
