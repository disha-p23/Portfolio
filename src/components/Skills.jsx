import { education, skills } from '../data/profile'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import './Skills.css'

export default function Skills() {
  return (
    <section className="section container" id="skills">
      <SectionHeading
        number="03"
        title="Toolbox"
        color="blue"
        kicker="What I reach for, grouped by what it's for."
      />

      {/* A "bento" grid: tiles of different sizes packed together */}
      <div className="bento">
        {skills.map((group, i) => (
          <Reveal
            key={group.group}
            delay={i * 80}
            // Template literal builds a class like "bento__tile bento__tile--1"
            className={`bento__tile bento__tile--${i}`}
          >
            <div className="skill-card" style={{ '--accent': `var(--${group.color})` }}>
              <h3 className="skill-card__title">{group.group}</h3>
              <ul className="skill-card__list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}

        <Reveal className="bento__tile bento__tile--edu" delay={skills.length * 80}>
          <div className="edu-card">
            <p className="edu-card__label">🎓 Education</p>
            <h3 className="edu-card__school">{education.school}</h3>
            <p>{education.degree}</p>
            <p className="edu-card__dates">{education.dates}</p>
            <div className="edu-card__score">
              <strong>{education.score}</strong>
              <span>{education.scoreLabel}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
