/** Shared 404 — plain on purpose, it renders outside both versions' chrome. Restyled with the classic site. */
export default function NotFound() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '15vh 8vw', lineHeight: 1.6 }}>
      <h1 style={{ fontSize: 64, margin: 0 }}>404</h1>
      <p>This page does not exist.</p>
      <p>
        <a href="/">Back to the portfolio →</a>
      </p>
    </main>
  )
}
