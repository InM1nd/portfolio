import { Arrow, At, Big, Box, Cross, Dot, INK, Line, M, MINT, O, R, Svg, T, Thin, Tick, Wires, Y, type Tile } from './kit'

export const jobber = {
  'jobber-pool': { art: (
    <Big>
      <Wires of={[[R, 'M158 62 H226 Q262 62 262 98 V112 Q262 136 288 136'], [O, 'M158 131 H232 Q250 131 250 143 Q250 155 288 155'], [Y, 'M158 200 H232 Q250 200 250 187 Q250 174 288 174'], [MINT, 'M158 269 H226 Q262 269 262 233 V217 Q262 193 288 193'], [MINT, 'M392 165 H470']]} />
      {[R, O, Y, MINT].map((f, i) => (
        <At key={f} x={52} y={38 + i * 69}><rect className="ft-o" width="106" height="48" rx="8" fill="#2B2925" /><circle cx="22" cy="24" r="9" fill={f} /><path d="M42 18 h48 M42 31 h30" stroke="#F7F5F0" strokeWidth="4.5" strokeLinecap="round" opacity=".7" /></At>
      ))}
      <path className="ft-o" d="M290 100 H392 L366 160 V222 L316 236 V160z" fill={O} />
      <M k="move" t={2} y={14}><path d="M326 122 h32" stroke={INK} strokeWidth="8" strokeLinecap="round" /></M>
      {[0, 1, 2].map((i) => (
        <At key={i} x={474} y={66 + i * 70}><M k="land" t={6} d={i * 0.5} x={-50}>
          <rect width="156" height="58" rx="9" fill="#F7F5F0" /><path d="M16 22 h64 M16 37 h40" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity=".55" />
          <rect x="96" y="21" width="46" height="16" rx="8" fill="#CFCAC1" /><rect x="96" y="21" width={[42, 32, 20][i]} height="16" rx="8" fill={['#2FA36B', Y, R][i]} />
        </M></At>
      ))}
      <g className="ft-tag"><text x="105" y="26" textAnchor="middle">Sources</text><text x="341" y="78" textAnchor="middle">One pool</text><text x="552" y="48" textAnchor="middle">Match</text></g>
    </Big>
  ) },
  'jobber-deck': { tone: 'yellow', art: (
    <Svg>
      <At x={106} y={68} r={8}><Box x={-32} y={-42} w={64} h={84} r={9} f={T} /></At>
      <At x={100} y={66}><M k="go" t={3.6} x={56} y={4}><Box x={-32} y={-44} w={64} h={88} r={9} /><circle cx="-14" cy="-24" r="8" fill={O} /><Thin d="M-20 -4 h40 M-20 10 h28 M-20 24 h34" /></M></At>
      <Cross x={30} y={66} s={1.5} c={R} /><Tick x={169} y={67} s={1.6} c={T} />
    </Svg>
  ) },
  'jobber-tracker': { art: (
    <Svg>
      <path d="M26 65 H174" stroke="#CFCAC1" strokeWidth="9" strokeLinecap="round" /><M k="growx" t={6}><path d="M26 65 H174" stroke={O} strokeWidth="9" strokeLinecap="round" /></M>
      {[Y, O, R, '#2FA36B'].map((f, i) => <At key={f} x={26 + i * 49.3} y={65}><M k="pulse" t={6} d={i * 0.7}><Dot r={i === 3 ? 21 : 16} f={f} /></M></At>)}
      <Tick x={173} y={66} s={1.4} c="#fff" />
    </Svg>
  ) },
  'jobber-drafts': { art: (
    <Svg>
      <Box x={54} y={8} w={92} h={114} r={8} /><Thin d="M68 30 h64 M68 46 h52 M68 94 h60 M68 108 h34" />
      <M k="growx" t={4.5}><rect x="66" y="58" width="68" height="22" rx="4" fill={Y} /></M><path d="M72 69 h54" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <At x={152} y={68}><M k="pulse" t={2}><path className="ft-o" d="M0 -20 L22 18 H-22z" fill={R} /></M><path d="M0 -6 v11" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><circle cy="12" r="2.6" fill="#fff" /></At>
    </Svg>
  ) },
  'jobber-filter': { tone: 'teal', art: (
    <Svg>
      <Box x={20} y={52} w={160} h={16} r={5} f={Y} />{[44, 72, 100, 128, 156].map((x) => <circle key={x} cx={x} cy="60" r="3.5" fill={INK} />)}
      {[36, 82, 122, 164].map((x, i) => <At key={x} x={x} y={32}><M k="land" t={4} d={i * 0.3} y={-22}><Dot r={11} f={i === 1 ? '#2FA36B' : '#CFCAC1'} /></M></At>)}
      <At x={82} y={88}><M k="land" t={4} d={0.6} y={-14}><Dot r={11} f="#2FA36B" /></M></At><At x={122} y={106}><path d="M0 -13 l4 8.5 l9 1 l-6.5 6.5 l1.5 9 l-8 -4.5 l-8 4.5 l1.5 -9 l-6.5 -6.5 l9 -1z" fill={Y} stroke={INK} strokeWidth="2" /></At>
    </Svg>
  ) },
  'jobber-agents': { tone: 'orange', art: (
    <Svg>
      <Box x={14} y={32} w={74} h={62} r={8} f="#101418" /><path d="M28 52 l10 10 l-10 10" stroke={MINT} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /><M k="fade" t={1.2}><path d="M48 74 h18" stroke={MINT} strokeWidth="5" strokeLinecap="round" /></M>
      <Line d="M94 54 h22 m-7 -7 l7 7 l-7 7 M116 74 h-22 m7 -7 l-7 7 l7 7" />
      {[0, 1, 2].map((i) => <M key={i} k="land" t={4.5} d={i * 0.4} x={-14}><Box x={124} y={28 + i * 25} w={62} h={20} r={5} f={['#fff', Y, '#fff'][i]} /></M>)}
    </Svg>
  ) },
} satisfies Record<string, Tile>
