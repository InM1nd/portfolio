import { At, Big, Box, Dot, Draw, INK, Line, M, MINT, O, Phone, R, Svg, T, Thin, Txt, Y, type Tile } from './kit'

const Pin = ({ f }: { f: string }) => <><path className="ft-o" d="M0 0 q-20 -22 -20 -36 a20 20 0 0 1 40 0 q0 14 -20 36z" fill={f} /><circle cy="-36" r="7.5" fill="#fff" /></>

export const tripweave = {
  'tripweave-board': { art: (
    <Big>
      {[0, 1, 2].map((c) => (
        <At key={c} x={58 + c * 194} y={30}>
          <rect className="ft-o" width="176" height="270" rx="12" fill="#2B2925" />
          <g className="ft-tag"><text x="18" y="34">Day {c + 1}</text></g>
          {[[R, O], [Y, MINT, R], [O, Y]][c].map((f, i) => (
            <At key={i} x={14} y={50 + i * 70}><M k="land" t={8} d={c * 0.5 + i * 0.3} y={-26}>
              <rect width="148" height="58" rx="8" fill="#F7F5F0" /><rect x="8" y="8" width="42" height="42" rx="6" fill={f} />
              <path d="M62 22 h66 M62 38 h40" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity=".5" />
            </M></At>
          ))}
        </At>
      ))}
      <At x={460} y={226}><M k="move" t={6} x={-388} y={-6}>
        <rect width="148" height="58" rx="8" fill={O} stroke={INK} strokeWidth="3" /><path d="M16 22 h66 M16 38 h40" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M112 30 l0 28 l7.5 -6.5 l5 11.5 l6 -2.6 l-5 -11 l10 -.8z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      </M></At>
    </Big>
  ) },
  'tripweave-import': { tone: 'orange', art: (
    <Svg>
      <Box x={18} y={14} w={68} h={102} r={10} /><rect x="26" y="22" width="52" height="58" rx="6" fill={T} /><path d="M46 40 l18 11 l-18 11z" fill="#fff" /><Thin d="M28 93 h46 M28 104 h26" />
      <Line d="M96 66 h28 m-7 -7 l7 7 l-7 7" />
      <At x={158} y={96}><M k="land" t={4} y={-34}><g transform="scale(1.2)"><Pin f={R} /></g></M></At>
    </Svg>
  ) },
  'tripweave-vote': { art: (
    <Svg>
      {([[24, 56, Y], [56, 104, R], [88, 34, T]] as const).map(([y, w, f], i) => <g key={y}><rect x="60" y={y} width="122" height="20" rx="10" fill="#DAD5CC" /><M k="growx" t={5} d={i * 0.3}><rect x="60" y={y} width={w} height="20" rx="10" fill={f} /></M></g>)}
      <At x={32} y={66}><M k="pulse" t={1.6}><path className="ft-o" d="M0 18 q-22 -15 -22 -28 q0 -11 11 -11 q8 0 11 8 q3 -8 11 -8 q11 0 11 11 q0 13 -22 28z" fill={R} /></M></At>
    </Svg>
  ) },
  'tripweave-map': { tone: 'teal', art: (
    <Svg>
      <path className="ft-o" d="M16 26 l56 -12 l56 12 l56 -12 v90 l-56 12 l-56 -12 l-56 12z" fill="#F7F5F0" /><Thin d="M72 14 v90 M128 26 v90" />
      <path className="ft-line mo mo-draw" pathLength={1} d="M44 90 Q74 44 102 78 T156 60" style={{ stroke: R, strokeWidth: 5 }} />
      <At x={44} y={90} s={0.8}><Pin f={O} /></At><At x={156} y={60} s={0.8}><Pin f={Y} /></At>
    </Svg>
  ) },
  'tripweave-budget': { art: (
    <Svg>
      {[[52, 3, Y], [100, 5, O], [148, 2, R]].map(([x, n, f]) => Array.from({ length: n as number }, (_, i) => (
        <M key={`${x}${i}`} k="land" t={5} d={i * 0.2} y={-20}><path className="ft-o" d={`M${(x as number) - 20} ${104 - i * 14} v-9 a20 8 0 0 1 40 0 v9 a20 8 0 0 1 -40 0z`} fill={f as string} /><ellipse className="ft-o" cx={x} cy={95 - i * 14} rx="20" ry="8" fill={f as string} /></M>
      )))}
    </Svg>
  ) },
  'tripweave-invite': { tone: 'yellow', art: (
    <Svg>
      <Line d="M56 90 L100 46 L144 90" />
      {[[100, 42, R, 24], [46, 90, T, 19], [154, 90, O, 19]].map(([x, y, f, r], i) => <At key={i} x={x as number} y={y as number}><M k="pop" t={5} d={i * 0.4}><Dot r={r as number} f={f as string} /><circle cy="-5" r="6" fill="#fff" /><path d="M-10 12 q0 -10 10 -10 q10 0 10 10z" fill="#fff" /></M></At>)}
    </Svg>
  ) },
} satisfies Record<string, Tile>
