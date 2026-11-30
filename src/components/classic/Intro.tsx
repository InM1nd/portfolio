/**
 * First-visit intro (once per session). Pure CSS: it plays over the already-rendered page and ends on
 * its own, so content is never gated — no-JS visitors see it end too. The inline script in the layout
 * skips it on repeat visits and for prefers-reduced-motion; a tap or key skips it early.
 */
export default function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-in">
        <span className="intro-k mono">OZ-21 · Field manual · Vienna</span>
        <div className="intro-stripes">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <b className="intro-name wide">Oleksandr Zabolotnyi</b>
        <span className="intro-r mono">Full-stack product engineer</span>
      </div>
    </div>
  )
}
