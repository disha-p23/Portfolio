import { useState } from 'react'
import { experience } from '../data/profile'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import './Experience.css'

// One product inside a job. Splitting it into its own component means
// each product has its OWN state, so its details open independently.
function ProductBlock({ product }) {
  // Each product remembers by itself whether its details are open
  const [open, setOpen] = useState(false)

  return (
    <div className="product">
      <h4 className="job__product">{product.name}</h4>
      <p className="job__summary">{product.summary}</p>

      {/* Render the stats row only when this product has stats */}
      {product.stats.length > 0 && (
        <dl className="job__stats">
          {product.stats.map((stat) => (
            <div key={stat.label} className="job__stat">
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* Event handler: onClick runs a function when the button is clicked.
          aria-expanded tells screen readers whether the list is open. */}
      <button
        type="button"
        className="job__toggle"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? 'Hide the details −' : 'What I built +'}
      </button>

      {/* `open && (...)`: when `open` is false, nothing renders */}
      {open && (
        <ul className="job__highlights">
          {product.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}

      <ul className="tag-list">
        {product.stack.map((tech) => (
          <li key={tech} className="tag">{tech}</li>
        ))}
      </ul>
    </div>
  )
}

// One job card: company, role and dates, then one block per product.
// Components can be nested: JobCard renders ProductBlocks.
function JobCard({ job }) {
  return (
    <article className="job" style={{ '--accent': `var(--${job.color})` }}>
      <header className="job__header">
        <div>
          <p className="job__company">{job.company}</p>
          <h3 className="job__role">{job.role}</h3>
        </div>
        <span className="job__dates">{job.dates}</span>
      </header>

      {job.products.map((product) => (
        <ProductBlock key={product.name} product={product} />
      ))}
    </article>
  )
}

export default function Experience() {
  return (
    <section className="section container" id="work">
      <SectionHeading
        number="01"
        title="Work"
        color="pink"
        kicker="Where I've built things other people actually use."
      />

      <div className="jobs">
        {experience.map((job, i) => (
          // Passing data down as a prop: <JobCard job={job} />
          <Reveal key={job.company} delay={i * 120}>
            <JobCard job={job} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
