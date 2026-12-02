import { CV_SKILLS } from '@/content/profile'

export default function Skills() {
  return (
    <section className="sec skills" id="skills" aria-labelledby="skills-title">
      <h2 className="wide sec-title" id="skills-title">Skills</h2>
      <div className="skills-grid">
        {CV_SKILLS.map(({ title, items }) => (
          <div className="skills-group" key={title}>
            <h3 className="mono">{title}</h3>
            <ul className="skills-tags" role="list">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
