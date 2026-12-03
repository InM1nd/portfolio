import { CV_SKILLS } from '@/content/profile'

export default function Skills() {
  return (
    <section className="sec skills" id="skills" aria-labelledby="skills-title">
      <h2 className="wide sec-title" id="skills-title">Skills</h2>
      <dl className="skills-index">
        {CV_SKILLS.map(({ title, items }) => (
          <div key={title}>
            <dt className="mono">{title}</dt>
            <dd>{items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
