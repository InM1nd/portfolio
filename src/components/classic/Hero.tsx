import { EXPERIENCE } from '@/content/experience'
import { CONTACTS, PROFILE } from "@/content/profile"
import { month } from './format'

/** Five parallel stripes along the top that bend down the right edge. Drawn on load (CSS). */
const SWOOSH = [0, 1, 2, 3, 4].map((i) => `M0 ${40 + 22 * i} H1220 A${140 - 22 * i} ${140 - 22 * i} 0 0 1 ${1360 - 22 * i} 180 V1400`)
/** Phones: the same five stripes as a corner bracket — across the top, bending down to the kicker. */
const SWOOSH_M = [0, 1, 2, 3, 4].map((i) => `M0 ${20 + 11 * i} H300 A${62 - 11 * i} ${62 - 11 * i} 0 0 1 ${362 - 11 * i} ${82} V${132 - 4 * i}`)

export default function Hero() {
  const latest = EXPERIENCE[0]
  return (
    <section className="sec hero" id="overview">
      <svg className="swoosh" aria-hidden="true" viewBox="0 28 1400 1400" preserveAspectRatio="xMaxYMin meet">
        {SWOOSH.map((d) => (
          <path key={d} pathLength={1} d={d} />
        ))}
      </svg>
      <svg className="swoosh-m" aria-hidden="true" viewBox="0 0 390 140" preserveAspectRatio="xMaxYMin meet">
        {SWOOSH_M.map((d) => (
          <path key={d} pathLength={1} d={d} />
        ))}
      </svg>
      <div className="hero-grid">
        <div>
          <span className="kicker">00 — Overview</span>
          <h1 className="wide ink2">
            <span className="hero-name mono">{PROFILE.name} · Vienna</span>
            Full&#8209;stack
            <br />
            product
            <br />
            engineer.
          </h1>
          <p className="lede">{PROFILE.pitch}</p>
          <div className="cta">
            <a className="btn primary" href={PROFILE.cv} download>
              <span className="led" aria-hidden="true" />
              Download CV
            </a>
            <a className="btn" href={`mailto:${CONTACTS.email}`}>
              Email me
            </a>
            <a className="btn" href={PROFILE.caseStudiesPdf} download>
              Case studies<span className="hide-m"> · PDF</span>
            </a>
          </div>
        </div>

        <div className="hero-side">
        <div className="glance">
          <div className="glance-hd mono">
            <span>At a glance</span>
            <span>Spec 0.1</span>
          </div>
          <div className="gt">
            <div>
              <span className="mono">Building since</span>
              <b className="wide big">{PROFILE.since}</b>
            </div>
            <div>
              <span className="mono">Based in</span>
              <b className="wide big">Vienna</b>
            </div>
            <div className="w2">
              <span className="mono">Latest</span>
              <b>
                {latest.company} · since {month(latest.start)}
              </b>
            </div>
            <div className="w2">
              <span className="mono">Core stack</span>
              <b>
                <a className="hero-skills-link" href="#skills">
                  {PROFILE.core} <span aria-hidden="true">↓</span>
                </a>
              </b>
            </div>
          </div>
        </div>
        <button type="button" className="jd" data-term="scan" data-track="scan-a-jd">
          <span className="jd-ico" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="jd-txt">
            <span className="mono">Hiring? Try this first</span>
            <b>Paste your job description — see how I match, with proof</b>
          </span>
          <span className="jd-go mono">Scan a JD ▸</span>
        </button>
        </div>
      </div>
    </section>
  )
}
