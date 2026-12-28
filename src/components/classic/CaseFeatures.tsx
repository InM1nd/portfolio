import type { ReactNode } from 'react'
import type { CaseFeature, CaseFeatureArt } from '@/lib/case-studies'

/** Feature tiles with small schematic drawings. The drawings are decoration: label and text carry the facts. */

const Svg = ({ w = 300, h = 130, children }: { w?: number; h?: number; children: ReactNode }) => (
  <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">{children}</svg>
)

/** Monitor on a stand; `children` are drawn on its screen. */
const Monitor = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="ft-line" d={`M${w / 2} ${h} v12 M${w / 2 - 16} ${h + 12} h32`} />
    <rect className="ft-screen" width={w} height={h} rx="5" />
    {children}
    <rect className="ft-line" width={w} height={h} rx="5" />
  </g>
)

/** Laptop with a notch. */
const Laptop = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect className="ft-screen" width={w} height={h} rx="6" />
    {children}
    <rect className="ft-line" width={w} height={h} rx="6" />
    <path className="ft-solid" d={`M${w / 2 - w * 0.12} 0 h${w * 0.24} v3 q0 4 -4 4 h-${w * 0.24 - 8} q-4 0 -4 -4z`} />
    <path className="ft-line" d={`M-12 ${h + 7} h${w + 24}`} />
  </g>
)

const ART: Record<CaseFeatureArt, ReactNode> = {
  // four streams to the PC, two to the TV: exactly what each of them gets
  map: (
    <>
      <Svg w={680} h={330}>
        <g className="ft-wires">
          <path stroke="var(--red)" d="M246 128 H320 Q352 128 352 104 V96 Q352 62 386 62 H452" />
          <path stroke="var(--orange)" d="M246 144 H326 Q368 144 368 110 V100 Q368 78 390 78 H452" />
          <path stroke="var(--yellow)" d="M246 160 H332 Q384 160 384 118 V108 Q384 94 398 94 H452" />
          <path stroke="#2EDBB8" d="M246 176 H338 Q400 176 400 126 V120 Q400 110 410 110 H452" />
          <path stroke="var(--red)" d="M246 200 H338 Q368 200 368 230 V238 Q368 262 392 262 H440" />
          <path stroke="var(--orange)" d="M246 216 H326 Q352 216 352 240 V248 Q352 278 382 278 H440" />
        </g>
        <Laptop x={36} y={96} w={210} h={136}>
          <rect x="34" y="0" width="142" height="44" rx="8" fill="#000" />
          <circle cx="52" cy="24" r="4" fill="#2EDBB8" />
          <rect x="64" y="21" width="44" height="6" rx="3" fill="#6b6b6b" />
          <rect x="122" y="17" width="40" height="14" rx="5" fill="#2EDBB8" />
          <circle cx="105" cy="92" r="24" fill="var(--orange)" />
        </Laptop>
        <Monitor x={452} y={22} w={176} h={104}><circle cx="88" cy="52" r="24" fill="var(--orange)" /></Monitor>
        <Monitor x={440} y={196} w={200} h={104}><circle cx="100" cy="52" r="24" fill="var(--orange)" /></Monitor>
        <g className="ft-tag">
          <text x="141" y="278" textAnchor="middle">Mac + Cyclop</text>
          <text x="462" y="118">PC</text>
          <text x="450" y="292">TV</text>
        </g>
      </Svg>
      <ul className="ft-key mono" aria-label="What is sent">
        <li><i style={{ background: 'var(--red)' }} />Picture</li>
        <li><i style={{ background: 'var(--orange)' }} />Sound</li>
        <li><i style={{ background: 'var(--yellow)' }} />Mouse + keys</li>
        <li><i style={{ background: '#2EDBB8' }} />Clipboard</li>
      </ul>
    </>
  ),
  hz: (
    <div className="ft-hz wide" aria-hidden="true">
      <span>60<i className="ft-ticks" /></span>
      <span>120<i className="ft-ticks fast" /></span>
    </div>
  ),
  match: (
    <Svg>
      <Monitor x={14} y={24} w={112} h={64}>
        <rect width="112" height="64" rx="5" fill="var(--ink)" />
        <rect x="16" width="80" height="64" fill="var(--yellow)" />
        <circle cx="56" cy="32" r="14" fill="var(--red)" />
      </Monitor>
      <path className="ft-line" d="M138 56 h20 m-7 -7 l7 7 l-7 7" />
      <Monitor x={172} y={24} w={112} h={64}>
        <rect width="112" height="64" rx="5" fill="var(--yellow)" />
        <circle cx="56" cy="32" r="14" fill="var(--red)" />
      </Monitor>
    </Svg>
  ),
  extend: (
    <Svg>
      <Laptop x={26} y={42} w={94} h={58} />
      <Monitor x={138} y={18} w={140} h={82} />
      <g className="ft-drag">
        <rect x="84" y="54" width="92" height="38" rx="4" fill="var(--orange)" stroke="var(--ink)" strokeWidth="2.5" />
        <path d="M84 63 h92" stroke="var(--ink)" strokeWidth="2.5" />
        <path d="M150 74 l0 17 l4.5 -4 l3 7 l3.5 -1.500 l-3 -6.500 l6 -.5z" fill="#fff" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" />
      </g>
    </Svg>
  ),
  openpc: (
    <Svg>
      <Laptop x={76} y={14} w={148} h={92}>
        <rect x="24" y="18" width="100" height="62" rx="4" fill="var(--teal)" stroke="var(--ink)" strokeWidth="2.5" />
        <path d="M24 28 h100" stroke="var(--ink)" strokeWidth="2.5" />
        <g fill="var(--card)">
          <rect x="60" y="38" width="13" height="13" /><rect x="76" y="38" width="13" height="13" />
          <rect x="60" y="54" width="13" height="13" /><rect x="76" y="54" width="13" height="13" />
        </g>
      </Laptop>
    </Svg>
  ),
  control: (
    <Svg>
      <g className="ft-cap">
        <rect x="34" y="34" width="86" height="62" rx="10" /><rect className="top" x="40" y="34" width="74" height="50" rx="8" />
        <text x="77" y="66" textAnchor="middle">Ctrl</text>
        <rect x="180" y="34" width="86" height="62" rx="10" /><rect className="top hot" x="186" y="34" width="74" height="50" rx="8" />
        <text x="223" y="66" textAnchor="middle">Cmd</text>
      </g>
      <path className="ft-line" d="M136 62 h28 m-7 -7 l7 7 l-7 7" />
    </Svg>
  ),
  sound: (
    <Svg>
      <g className="ft-eq">
        {[18, 34, 58, 82, 46, 70, 96, 62, 38, 76, 52, 28, 60, 40, 20].map((bar, i) => (
          <rect key={i} x={24 + i * 17} y={65 - bar / 2} width="9" height={bar} rx="4.5"
            fill={['var(--red)', 'var(--orange)', 'var(--yellow)', 'var(--teal)', 'var(--ink)'][Math.floor(i / 3)]} style={{ animationDelay: `${(i * 137) % 900}ms` }} />
        ))}
      </g>
    </Svg>
  ),
  clipboard: (
    <Svg>
      {[40, 192].map((x, i) => (
        <g key={x} transform={`translate(${x} 20)`}>
          <rect className="ft-screen" width="68" height="88" rx="7" />
          <rect x="12" y="24" width="44" height="22" rx="3" fill={i ? 'var(--yellow)' : 'var(--orange)'} />
          <path className="ft-thin" d="M12 58 h44 M12 70 h30" />
          <rect className="ft-line" width="68" height="88" rx="7" />
          <rect x="20" y="-7" width="28" height="14" rx="4" fill="var(--ink)" />
        </g>
      ))}
      <path className="ft-line" d="M124 52 h52 m-7 -7 l7 7 l-7 7 M176 78 h-52 m7 -7 l-7 7 l7 7" />
    </Svg>
  ),
  stats: (
    <div className="ft-hud" aria-hidden="true">
      <span>2560×1440</span><span>60 fps</span><span>HEVC 10-bit</span>
    </div>
  ),
}

export default function CaseFeatures({ features }: { features: CaseFeature[] }) {
  return (
    <section className="sec cs-features">
      <h2 className="kicker">What it does</h2>
      <ul className="ft">
        {features.map((f) => (
          <li key={f.art} className={`ft-${f.art}-tile`}>
            <div className="ft-art">{ART[f.art]}</div>
            <div className="ft-copy">
              <h3 className="wide">{f.label}</h3>
              <p>{f.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
