import { CONTACTS, PROFILE } from '@/content/profile'
import MobileMenu from './MobileMenu'

const NAV = [
  ['overview', '00', 'Overview', 'p.1'],
  ['work', '01', 'Selected work', 'p.2'],
  ['log', '02', 'Experience', 'p.3'],
  ['contact', '03', 'Contact', 'p.4'],
] as const

/** On the home page links are in-page anchors; elsewhere (case pages) they point back to `/`. */
export default function Sidebar({ home = true }: { home?: boolean }) {
  const base = home ? '' : '/'
  return (
    <aside className="side">
      <a className="brand" href={home ? '#overview' : '/'}>
        <b className="wide">
          Oleksandr{' '}
          <br />
          Zabolotnyi
        </b>
        <span className="mono muted">{PROFILE.role}</span>
      </a>
      <MobileMenu home={home} />

      <nav aria-label="Sections">
        <ol className="nav mono">
          {NAV.map(([id, no, label, page], i) => (
            <li key={id}>
              <a href={`${base}#${id}`} className={i === (home ? 0 : 1) ? 'on' : undefined}>
                <span>{no}</span>
                <span>{label}</span>
                <span className="muted">{page}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="side-body">
        <div className="panel status">
          <div className="panel-hd mono">
            <span className="lamp" aria-hidden="true" />
            <b>{PROFILE.status.label}</b>
          </div>
          <dl className="mono">
            <dt>Base</dt>
            <dd>{PROFILE.location}</dd>
            <dt>Mode</dt>
            <dd>{PROFILE.status.mode}</dd>
            <dt>Local time</dt>
            <dd>
              <time className="vt">--:--</time> <span className="vz" />
            </dd>
          </dl>
          <a className="panel-act mono" href={PROFILE.cv} download>
            <span>Download CV</span>
            <span>PDF ↓</span>
          </a>
        </div>

        <a className="panel qr" href={CONTACTS.linkedin.url} target="_blank" rel="noopener">
          <span className="panel-hd mono">
            <span>LinkedIn</span>
            <span>↗</span>
          </span>
          <span className="qr-body">
            <span className="qr-frame">
              <img src="/qr-linkedin.svg" alt="QR code to my LinkedIn profile" width={132} height={132} />
              <i className="qr-laser" aria-hidden="true" />
            </span>
            <span className="qr-txt">
              <span className="qr-k mono">Scan · or tap</span>
              <b className="wide">Say hi</b>
              <span className="qr-h mono">in/{CONTACTS.linkedin.handle}</span>
            </span>
          </span>
        </a>
      </div>

      <button className="device" type="button" data-term data-track="console">
        <span className="dev-screen" aria-hidden="true">
          <span className="dev-prompt mono">
            &gt;<i />
          </span>
        </span>
        <span className="dev-label mono">
          <b>Field console</b>
          <span className="muted">
            JD scanner · press <kbd>~</kbd>
          </span>
        </span>
      </button>
    </aside>
  )
}
