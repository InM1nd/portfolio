import { At, Big, Box, Dot, Draw, INK, Line, M, MINT, O, Phone, R, Svg, T, Thin, Txt, Y, type Tile } from './kit'

const Pin = ({ f }: { f: string }) => <><path className="ft-o" d="M0 0 q-20 -22 -20 -36 a20 20 0 0 1 40 0 q0 14 -20 36z" fill={f} /><circle cy="-36" r="7.5" fill="#fff" /></>

export const tripweave = {
  'tripweave-board': { art: (
    <Big>
      {[0, 1, 2].map((c) => (
        <At key={c} x={58 + c * 194} y={30}>
          <rect className="ft-o" width="176" height="270" rx="12" fill="#2B2925" />
          <g className="ft-tag"><text x="18" y="34">Day {c + 1}</text></g>
          {[[R, Y], [Y, MINT, R], [MINT, Y]][c].map((f, i) => (
            <At key={i} x={14} y={50 + i * 70}>
              <rect width="148" height="58" rx="8" fill="#F7F5F0" /><rect x="8" y="8" width="42" height="42" rx="6" fill={f} />
              <path d="M62 22 h66 M62 38 h40" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity=".5" />
            </At>
          ))}
        </At>
      ))}
      <rect className="ft-thin" x="460" y="220" width="148" height="58" rx="8" strokeDasharray="7 8" />
      <At x={72} y={220}><M k="land" t={6} x={388}>
        <rect width="148" height="58" rx="8" fill={O} stroke={INK} strokeWidth="3" /><path d="M16 22 h66 M16 38 h40" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M112 30 l0 28 l7.5 -6.5 l5 11.5 l6 -2.6 l-5 -11 l10 -.8z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      </M></At>
    </Big>
  ) },
  'tripweave-import': { tone: 'orange', art: (
    <Svg>
      <Box x={12} y={14} w={68} h={102} r={10} /><rect x="20" y="22" width="52" height="58" rx="6" fill={T} /><path d="M40 40 l18 11 l-18 11z" fill="#fff" /><Thin d="M22 93 h46 M22 104 h26" />
      <Line d="M86 65 h20 m-7 -7 l7 7 l-7 7" />
      <M k="land" t={5} x={-70}><Box x={114} y={34} w={76} h={62} r={9} /><At x={134} y={87} s={0.72}><Pin f={R} /></At><Thin d="M154 56 h26 M154 72 h18" /></M>
    </Svg>
  ) },
  'tripweave-vote': { art: (
    <Svg>
      {([[36, 1, Y], [100, 3, R], [164, 2, T]] as const).map(([x, n, f], c) => (
        <g key={x}>
          <Box x={x - 27} y={14} w={54} h={62} r={7} /><rect x={x - 21} y="20" width="42" height="32" rx="4" fill={f} /><Thin d={`M${x - 18} 64 h30`} />
          {Array.from({ length: n }, (_, i) => <At key={i} x={x + (i - (n - 1) / 2) * 19} y={98}><M k="pop" t={6} d={c * 0.5 + i * 0.4}><path d="M0 9 q-10 -7 -10 -13 q0 -5 5 -5 q4 0 5 4 q1 -4 5 -4 q5 0 5 5 q0 6 -10 13z" fill={R} stroke={INK} strokeWidth="2" strokeLinejoin="round" /></M></At>)}
        </g>
      ))}
    </Svg>
  ) },
  'tripweave-spreadsheet': { tone: 'teal', art: (
    <Svg>
      <Box x={10} y={22} w={74} h={86} r={5} f="#fff" /><path d="M11 43 v-16 q0 -4 4 -4 h64 q4 0 4 4 v16z" fill={Y} /><path className="ft-line" style={{ strokeWidth: 2 }} d="M10 43 h74 M10 65 h74 M10 87 h74 M35 22 v86 M60 22 v86" />
      <path className="ft-line" style={{ stroke: '#fff' }} d="M92 65 h16 m-7 -7 l7 7 l-7 7" />
      {[116, 156].map((x) => <Box key={x} x={x} y={14} w={36} h={102} r={6} f="#E4E0D8" />)}
      {([[121, 22, R], [121, 52, O], [161, 22, Y]] as const).map(([x, y, f], i) => <M key={i} k="land" t={6} d={i * 0.4} x={-64}><Box x={x} y={y} w={26} h={24} r={4} f={f} /></M>)}
    </Svg>
  ) },
  'tripweave-budget': { art: (
    <Svg>
      {[[18, R], [74, T]].map(([y, f]) => <g key={y}><Box x={10} y={y as number} w={84} h={40} r={7} /><rect x="17" y={(y as number) + 7} width="26" height="26" rx="4" fill={f as string} /><Thin d={`M52 ${(y as number) + 15} h30 M52 ${(y as number) + 26} h18`} /></g>)}
      {[0, 1, 2, 3].map((i) => <g key={i}><path className="ft-o" d={`M130 ${106 - i * 14} v-9 a24 9 0 0 1 48 0 v9 a24 9 0 0 1 -48 0z`} fill={O} /><ellipse className="ft-o" cx="154" cy={97 - i * 14} rx="24" ry="9" fill={O} /></g>)}
      {[[38, 0, 16], [94, 1.5, -40]].map(([y, d, dy]) => <At key={y} x={86} y={y}><M k="go" t={4.5} d={-d} x={68} y={dy}><ellipse className="ft-o" rx="17" ry="8" fill={Y} /></M></At>)}
    </Svg>
  ) },
  'tripweave-invite': { tone: 'yellow', art: (
    <Svg>
      <Draw d="M100 46 L48 90" t={6} /><Draw d="M100 46 L152 90" t={6} />
      {([[100, 38, R, 24], [46, 92, T, 20], [154, 92, O, 20]] as const).map(([x, y, f, r], i) => {
        const face = <><Dot r={r} f={f} /><circle cy="-5" r="6.5" fill="#fff" /><path d="M-11 12 q0 -10 11 -10 q11 0 11 10z" fill="#fff" /></>
        return <At key={x} x={x} y={y}>{i ? <M k="pop" t={6} d={1.4 + i * 0.3}>{face}</M> : face}</At>
      })}
    </Svg>
  ) },
} satisfies Record<string, Tile>
