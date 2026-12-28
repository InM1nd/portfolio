import { At, Big, Box, Dot, INK, Line, M, MINT, O, Phone, R, Svg, T, Thin, Tick, Txt, Y, type Tile } from './kit'

const Person = ({ f, s = 1 }: { f: string; s?: number }) => <g transform={`scale(${s})`}><circle r="22" fill={f} stroke={INK} strokeWidth="2.5" /><circle cy="-6" r="7" fill="#fff" /><path d="M-12 13 q0 -11 12 -11 q12 0 12 11z" fill="#fff" /></g>

export const fitloyalty = {
  'fitloyalty-today': { art: (
    <Big>
      <rect x="282" y="62" width="176" height="180" rx="14" fill={R} opacity=".35" />
      <path d="M52 242 H628" stroke="#F7F5F0" strokeWidth="4" strokeLinecap="round" />
      <path d="M282 230 v24 M458 230 v24 M56 230 v24" stroke="#F7F5F0" strokeWidth="4" strokeLinecap="round" />
      <g className="ft-tag"><text x="56" y="284" textAnchor="middle">0</text><text x="282" y="284" textAnchor="middle">14</text><text x="458" y="284" textAnchor="middle">30</text><text x="628" y="284" textAnchor="end">days away</text></g>
      {[[92, 204], [146, 168], [200, 206], [236, 150]].map(([x, y]) => <At key={x} x={x} y={y}><Person f={T} s={1.1} /></At>)}
      <At x={330} y={196}><M k="land" t={7} x={-84} y={-10}><Person f={O} s={1.25} /><g transform="translate(30 26)"><circle r="15" fill={Y} /><text y="7" textAnchor="middle" style={{ font: '800 19px var(--f-archivo), sans-serif' }}>€</text></g></M></At><At x={408} y={164}><Person f={O} s={1.25} /></At>
      {/* what each of them is worth */}
     <At x={438} y={190}><circle r="15" fill={Y} /><text y="7" textAnchor="middle" style={{ font: '800 19px var(--f-archivo), sans-serif' }}>€</text></At>
      <At x={546} y={196}><Person f="#6b6b6b" s={1.1} /></At>
      <At x={400} y={44}><M k="pop" t={7} d={2.4}><path d="M0 0 h136 q12 0 12 12 v44 q0 12 -12 12 h-96 l-20 20 v-20 h-20 q-12 0 -12 -12 v-44 q0 -12 12 -12z" fill="#F7F5F0" /><path d="M12 24 h108 M12 44 h66" stroke={INK} strokeWidth="6" strokeLinecap="round" opacity=".6" /></M></At>
    </Big>
  ) },
  'fitloyalty-brand': { art: (
    <Svg>
      {[[R, 20], [O, 78], [T, 136]].map(([f, x], i) => <Phone key={i} x={x as number} y={14} w={46} h={98}><M k="growy" t={6} d={i * 0.4}><rect x="7" y="16" width="32" height="34" rx="5" fill={f as string} /></M><path d="M9 62 h28 M9 73 h18" stroke={f as string} strokeWidth="5" strokeLinecap="round" /></Phone>)}
    </Svg>
  ) },
  'fitloyalty-csv': { tone: 'teal', art: (
    <Svg>
      <Box x={24} y={14} w={152} h={102} r={9} /><Line d="M24 36 h152" /><circle cx="38" cy="25" r="4" fill={R} /><circle cx="51" cy="25" r="4" fill={Y} />
      <M k="land" t={5} y={-28}><rect className="ft-o" x="42" y="50" width="52" height="54" rx="4" fill={Y} /><path className="ft-line" style={{ strokeWidth: 2 }} d="M42 68 h52 M42 86 h52 M68 50 v54" /><M k="pop" t={5} d={1.2}><rect className="ft-o" x="42" y="68" width="52" height="18" fill={R} /></M></M>
      <At x={136} y={80}><Box x={-20} y={-6} w={40} h={30} r={6} f={O} /><path className="ft-line" style={{ strokeWidth: 5 }} d="M-11 -7 v-8 a11 11 0 0 1 22 0 v8" /><circle cy="8" r="4.5" fill={INK} /></At>
    </Svg>
  ) },
  'fitloyalty-rewards': { tone: 'yellow', art: (
    <Svg>
      {[0, 1, 2, 3].map((i) => <g key={i}><Box x={14 + i * 44} y={96} w={38} h={18} r={9} /><M k="growx" t={6} d={i * 0.45}><Box x={14 + i * 44} y={96} w={38} h={18} r={9} f={R} /></M></g>)}
      <At x={100} y={48}><M k="pop" t={6} d={2.2}><Dot r={33} f={O} /><path d="M0 -20 l6 13 l14 1.5 l-10.5 9.5 l3 14 l-12.5 -7 l-12.5 7 l3 -14 l-10.5 -9.5 l14 -1.5z" fill="#fff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" /></M></At>
    </Svg>
  ) },
  'fitloyalty-cohorts': { art: (
    <Svg>
      {[0, 1, 2, 3].map((r) => Array.from({ length: 6 - r }, (_, c) => <M key={`${r}${c}`} k="pop" t={7} d={(r + c) * 0.18}><rect className="ft-o" x={22 + c * 27} y={12 + r * 27} width="23" height="23" rx="4" fill={T} fillOpacity={1 - c * 0.16} /></M>))}
    </Svg>
  ) },
  'fitloyalty-briefing': { tone: 'orange', art: (
    <Svg>
      {[0, 1, 2].map((i) => (
        <M key={i} k="land" t={6} d={i * 0.4} y={14}>
          <Box x={18} y={12 + i * 37} w={164} h={31} r={7} f={i ? '#F7F5F0' : '#fff'} />{i === 0 && <rect x="19" y="13" width="9" height="29" rx="4" fill={R} />}
          <circle cx="44" cy={27.5 + i * 37} r="8.5" fill={[R, T, T][i]} /><path d={`M62 ${27.5 + i * 37} h${[64, 50, 38][i]}`} stroke={INK} strokeWidth={i ? 3.5 : 5.5} strokeLinecap="round" opacity={i ? 0.5 : 1} />
          <circle cx="164" cy={27.5 + i * 37} r="10" fill={Y} /><Txt x={164} y={33 + i * 37} s={15}>€</Txt>
        </M>
      ))}
    </Svg>
  ) },
} satisfies Record<string, Tile>
