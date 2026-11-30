import { CONTACTS, PROFILE } from '@/content/profile'
import CopyButton from './CopyButton'

export default function Footer() {
  const rows = [
    ['Email', CONTACTS.email, `mailto:${CONTACTS.email}`, '→'],
    ['LinkedIn', CONTACTS.linkedin.handle, CONTACTS.linkedin.url, '↗'],
    ['GitHub', CONTACTS.github.handle, CONTACTS.github.url, '↗'],
    ['Telegram', CONTACTS.telegram.handle, CONTACTS.telegram.url, '↗'],
  ] as const
  return (
    <footer className="foot" id="contact">
      <div className="foot-grid">
        <div>
          <span className="kicker">03 — Contact</span>
          <h2 className="wide">Let&apos;s talk.</h2>
          <p>Open to full-stack and product engineering roles — Vienna hybrid or office first, remote second.</p>
          <p>
            <button type="button" className="foot-jd" data-term="scan">
              Have a job description? Run it through the scanner →
            </button>
          </p>
          <div className="cta">
            <a className="btn primary" href={`mailto:${CONTACTS.email}`}>
              Email me
            </a>
            <a className="btn" href={PROFILE.cv} download>
              Download CV
            </a>
            <a className="btn" href={PROFILE.caseStudiesPdf} download>
              Case studies PDF
            </a>
          </div>
        </div>
        <ul className="chan">
          {rows.map(([label, handle, href, arrow]) => (
            <li key={label} className={label === 'Email' ? 'has-copy' : undefined}>
              <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>
                <span className="mono muted">{label}</span>
                <span>{handle}</span>
                <span aria-hidden="true">{arrow}</span>
              </a>
              {label === 'Email' && <CopyButton text={CONTACTS.email} className="chip chan-copy" />}
            </li>
          ))}
        </ul>
      </div>
      <div className="foot-stripes" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        {/* the stripes run off into an ASCII fluid (made with ascii-ink.vercel.app) — hover to stir it */}
        <iframe className="foot-ink" src="/ink/footer.html" title="" tabIndex={-1} loading="lazy" />
      </div>
      <div className="foot-bar mono">
        <span>© {new Date().getFullYear()} {PROFILE.name} · Vienna</span>
        <span className="foot-bar-r">
          <button type="button" className="foot-jd" data-term>
            Field console ~
          </button>
          <a className="foot-jd" href="#main-content">
            Back to top ↑
          </a>
        </span>
      </div>
    </footer>
  )
}
