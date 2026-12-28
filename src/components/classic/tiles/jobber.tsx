import { Arrow, At, Big, Box, Cross, Dot, INK, Line, M, MINT, O, R, Svg, T, Thin, Tick, Wires, Y, type Tile } from './kit'

export const jobber = {
  'jobber-pool': { art: (
    <Big>
      <Wires of={[[R, 'M158 62 H226 Q262 62 262 98 V112 Q262 136 288 136'], [O, 'M158 131 H232 Q250 131 250 143 Q250 155 288 155'], [Y, 'M158 200 H232 Q250 200 250 187 Q250 174 288 174'], [MINT, 'M158 269 H226 Q262 269 262 233 V217 Q262 193 288 193'], [MINT, 'M392 165 H470']]} />
      {[R, O, Y, MINT].map((f, i) => (
        <At key={f} x={52} y={38 + i * 69}><rect className="ft-o" width="106" height="48" rx="8" fill="#2B2925" /><circle cx="22" cy="24" r="9" fill={f} /><path d="M42 18 h48 M42 31 h30" stroke="#F7F5F0" strokeWidth="4.5" strokeLinecap="round" opacity=".7" /></At>
      ))}
      <path className="ft-o" d="M290 100 H392 L366 160 V222 L316 236 V160z" fill={O} />
      {/* the same job from two sources goes in twice and comes out once */}
      {[[176, 48, 62], [176, 186, -62]].map(([x, y, dy]) => <At key={y} x={x} y={y}><M k="go" t={6} x={146} y={dy}><rect width="36" height="26" rx="5" fill={Y} stroke={INK} strokeWidth="3" /><path d="M8 10 h20 M8 17 h12" stroke={INK} strokeWidth="3" strokeLinecap="round" /></M></At>)}
      {[0, 1, 2].map((i) => (
        <At key={i} x={474} y={66 + i * 70}><M k="land" t={6} d={3.2 + i * 0.2} x={-50}>
          <rect width="156" height="58" rx="9" fill={i === 0 ? Y : '#F7F5F0'} /><path d="M16 22 h64 M16 37 h40" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity=".55" />
          <rect x="96" y="21" width="46" height="16" rx="8" fill="#CFCAC1" /><rect x="96" y="21" width={[42, 32, 20][i]} height="16" rx="8" fill={['#2FA36B', O, R][i]} />
        </M></At>
      ))}
      <g className="ft-tag"><text x="105" y="26" textAnchor="middle">Sources</text><text x="341" y="78" textAnchor="middle">One pool</text><text x="552" y="48" textAnchor="middle">Match</text></g>
    </Big>
  ) },
  'jobber-decide': { tone: 'yellow', art: (
    <Svg>
      <Box x={16} y={12} w={96} h={106} r={10} /><circle cx="36" cy="32" r="8" fill={T} /><Thin d="M52 32 h44 M30 50 h64" />
      <At x={42} y={94}><Dot r={15} f={R} /><Cross x={0} y={0} s={0.95} c="#fff" /></At><At x={86} y={94}><Dot r={15} f="#2FA36B" /><Tick x={-1} y={1} s={1} c="#fff" /></At>
      <At x={46} y={68}><M k="go" t={5} x={102} y={-6}><Box x={-19} y={-11} w={38} h={22} r={11} f={O} /><path d="M-9 0 h18" stroke={INK} strokeWidth="4" strokeLinecap="round" /></M></At>
      {[44, 88].map((h, i) => <Box key={i} x={130 + i * 20} y={112 - h} w={15} h={h} r={3} f={T} />)}<M k="growy" t={5} d={1.5}><Box x={170} y={46} w={15} h={66} r={3} f={T} /></M>
    </Svg>
  ) },
  'jobber-tracker': { art: (
    <Svg>
      <path d="M26 65 H174" stroke="#CFCAC1" strokeWidth="9" strokeLinecap="round" />
      {[Y, O, R, '#2FA36B'].map((f, i) => <Dot key={f} x={26 + i * 49.3} y={65} r={i === 3 ? 21 : 16} f={f} />)}
      <Tick x={173} y={66} s={1.4} c="#fff" />
      <At x={124.6} y={65}><M k="land" t={7} x={-98.6}><circle r="23" fill="none" stroke={INK} strokeWidth="5" /></M></At>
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
      {[36, 82, 122, 164].map((x, i) => i !== 1 && <Dot key={x} x={x} y={32} r={12} f="#CFCAC1" />)}
      <M k="land" t={5} y={-58}><Dot x={82} y={90} r={12} f={Y} /></M>
      <Box x={20} y={48} w={160} h={16} r={5} f="#F7F5F0" />{[44, 72, 100, 128, 156].map((x) => <circle key={x} cx={x} cy="56" r="3.5" fill={INK} />)}
      <Box x={108} y={80} w={74} h={20} r={10} /><M k="growx" t={5} d={1.4}><rect x="110" y="82" width="56" height="16" rx="8" fill={O} /></M>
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
