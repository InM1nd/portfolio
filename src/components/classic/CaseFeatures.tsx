import type { CaseFeature } from '@/lib/case-studies'
import { TILES } from './tiles'
import type { Tile } from './tiles/kit'

/** Feature tiles with small schematic drawings. The drawings are decoration: label and text carry the facts. The first tile is the big one. */
export default function CaseFeatures({ features }: { features: CaseFeature[] }) {
  return (
    <section className="sec cs-features">
      <div className="ft-hd">
        <h2 className="kicker">What it does</h2>
        <label className="ft-pause mono"><input type="checkbox" />Pause motion</label>
      </div>
      <ul className="ft">
        {features.map((f, i) => {
          const { tone, art }: Tile = TILES[f.art]
          return (
            <li key={f.art} className={i === 0 ? 'ft-big' : tone && `ft-${tone}`}>
              <div className="ft-art">{art}</div>
              <div className="ft-copy">
                <h3 className="wide">{f.label}</h3>
                <p>{f.text}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
