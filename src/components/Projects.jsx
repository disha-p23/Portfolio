import { achievement, projects } from '../data/profile'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import './Projects.css'

function ProjectCard({ project }) {
  // ── MOUSE EVENTS ──────────────────────────────────────────
  // As the mouse moves, work out where it is inside the card (from -0.5
  // to 0.5 on each axis) and hand that to CSS, which tilts the card.
  // We write CSS variables straight onto the element instead of using
  // state: re-rendering React 60 times a second would be wasteful.
  function handleMove(event) {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    card.style.setProperty('--tilt-x', `${(-y * 10).toFixed(2)}deg`)
    card.style.setProperty('--tilt-y', `${(x * 10).toFixed(2)}deg`)
  }

  function handleLeave(event) {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <article
      className="project"
      style={{ '--accent': `var(--${project.color})` }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="project__top">
        <span className="project__emoji" aria-hidden="true">{project.emoji}</span>
        {project.status && <span className="project__status">{project.status}</span>}
      </div>

      <h3 className="project__title">{project.title}</h3>
      <p className="project__blurb">{project.blurb}</p>

      <ul className="tag-list">
        {project.tags.map((tag) => (
          <li key={tag} className="tag">{tag}</li>
        ))}
      </ul>

      {project.link && (
        <a
          className="project__link"
          href={project.link}
          target="_blank" // open in a new tab
          rel="noreferrer" // security best practice for target="_blank"
        >
          View code ↗
        </a>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section className="section container" id="projects">
      <SectionHeading
        number="02"
        title="Projects"
        color="mint"
        kicker="Things I built because I wanted to know how they work."
      />

      <Reveal className="trophy">
        <div className="trophy__icon" aria-hidden="true">🏆</div>
        <div>
          <p className="trophy__label">Hackathon win</p>
          <h3 className="trophy__title">{achievement.title}</h3>
          <p className="trophy__blurb">{achievement.blurb}</p>
          <ul className="tag-list">
            {achievement.tags.map((tag) => (
              <li key={tag} className="tag">{tag}</li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div className="projects">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 120}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
