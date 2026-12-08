import { useEffect, useRef, useState } from 'react'

// ── CUSTOM HOOK ──────────────────────────────────────────────
// A "hook" is a function whose name starts with `use` and that can use
// other hooks. This one reports whether an element has scrolled into view.
function useInView() {
  // useRef holds a reference to a real DOM element (set via ref={...})
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // IntersectionObserver is a browser API: it calls us back when the
    // element crosses into the viewport. Much cheaper than a scroll listener.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect() // animate once, then stop watching
        }
      },
      { threshold: 0.15 }, // fire when 15% of the element is visible
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}

// Wrap anything in <Reveal> and it slides up as you scroll to it.
// `children` is a special prop: whatever you put between the tags.
// `delay` (in ms) lets cards in a row appear one after another.
export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'reveal--visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
