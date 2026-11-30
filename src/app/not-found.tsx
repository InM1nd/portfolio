/**
 * Shared 404. It renders outside both versions' layouts, so it must not import either stylesheet —
 * a root-level CSS import would be bundled into every page, /terminal included. Self-contained styles.
 */
const CSS = `
body{margin:0;background:#EAE6DF;color:#1A1A1A;font:16px/1.6 system-ui,-apple-system,sans-serif}
.nf{max-width:880px;padding:18vh 6vw 10vh}
.nf small{font:700 12.5px/1 ui-monospace,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;color:#B5371F}
.nf h1{font-size:clamp(96px,16vw,220px);line-height:.9;margin:12px 0 18px;font-weight:900;letter-spacing:-.04em;text-shadow:-3px 0 rgba(215,69,46,.42),3px 1px rgba(46,111,115,.38)}
.nf p{font-size:19px;max-width:560px;color:#2B2925;margin:0 0 30px}
.nf a{display:inline-block;margin:0 10px 10px 0;padding:13px 22px;border:2px solid #1A1A1A;border-radius:999px;background:#F7F5F0;color:#1A1A1A;text-decoration:none;font:700 12.5px/1 ui-monospace,Menlo,monospace;letter-spacing:.07em;text-transform:uppercase;box-shadow:0 3px 0 #1A1A1A}
.nf a:first-of-type{background:#F07C28}
.nf a:focus-visible{outline:2px solid #F07C28;outline-offset:3px}
.nf i{display:block;height:7px;margin-top:4px}
.nf .s{margin-top:64px}
`

export default function NotFound() {
  return (
    <main className="nf">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <small>Error · page not found</small>
      <h1>404</h1>
      <p>This page isn’t in the manual. It may have moved when the portfolio was rebuilt.</p>
      <a href="/">Back to the portfolio</a>
      <a href="/#work">Selected work</a>
      <div className="s" aria-hidden="true">
        {['#D7452E', '#F07C28', '#F2B33D', '#2E6F73'].map((c) => (
          <i key={c} style={{ background: c }} />
        ))}
      </div>
    </main>
  )
}
