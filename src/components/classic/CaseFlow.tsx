import type { CaseFlow as Flow } from '@/lib/case-studies'

/**
 * Hero for a case with no public screen: the real brand mark and a semantic diagram of the flow.
 * An ordered list in the HTML (reads in order with no CSS or JS); the layout is schematic, not a product UI.
 */
export default function CaseFlow({ flow, name, tab, vt }: { flow: Flow; name: string; tab?: [string, string]; vt?: string }) {
  return (
    <figure className="fig cs-fig cs-flow" style={vt ? { viewTransitionName: vt } : undefined}>
      {tab && <span className={`tab ${tab[0]}`}>{tab[1]}</span>}
      <div className="frame">
        <div className="flow">
          <div className="flow-top">
            <img className="flow-mark" src={flow.mark} alt={flow.markAlt} width={96} height={96} loading="eager" decoding="async" />
            <b className="wide">{name}</b>
            <span className="flow-stripes" aria-hidden="true">
              <i /><i /><i /><i /><i />
            </span>
          </div>
          <ol className="flow-steps" aria-label={flow.label}>
            {flow.steps.map((step, i) => (
              <li key={step.title}>
                <span className="flow-n wide" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="flow-host mono">{step.host}</span>
                <b>{step.title}</b>
                <span className="flow-text">{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
        <figcaption className="mono muted">
          <span>Fig. 1</span>
          <span>{flow.caption}</span>
        </figcaption>
      </div>
    </figure>
  )
}
