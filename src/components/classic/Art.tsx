/** Ring-art placeholder for projects with no public screen. Never a fake UI. */
export default function Art({ name, label, tone }: { name: string; label: string; tone: number }) {
  return (
    <span className={`mono-ph s${tone % 4}`}>
      <b className="wide">{name.slice(0, 2)}</b>
      <span className="mono">{label}</span>
    </span>
  )
}
