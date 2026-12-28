import { At, Big, Box, Cross, Dot, Draw, INK, Laptop, Line, M, MINT, O, Phone, R, Svg, T, Thin, Tick, Txt, Wires, Y, type Tile } from './kit'

const Note = ({ f = Y }: { f?: string }) => (
  <>
    <rect width="46" height="54" rx="6" fill="#F7F5F0" stroke={INK} strokeWidth="2.5" /><rect x="7" y="8" width="20" height="8" rx="3" fill={f} />
    <path d="M8 26 h30 M8 35 h30 M8 44 h18" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity=".4" />
  </>
)
const NODES: [number, number, string][] = [[0, -62, R], [56, -26, Y], [50, 38, MINT], [-8, 64, O], [-58, 28, Y], [-52, -34, MINT]]

export const cortex = {
  'cortex-memory': { art: (
    <Big>
      <Wires of={[[O, 'M172 92 H214 Q236 92 236 114 Q236 134 262 134'], [Y, 'M126 236 H214 Q236 236 236 216 Q236 196 262 196'], [MINT, 'M418 134 Q444 134 444 112 Q444 90 466 90 H502'], [MINT, 'M418 165 H502'], [MINT, 'M418 196 Q444 196 444 218 Q444 240 466 240 H502']]} />
      <Laptop x={52} y={46} w={120} h={78}><M k="land" t={6} y={10}><rect x="28" y="24" width="64" height="34" rx="6" fill={O} /></M></Laptop>
      <Phone x={76} y={176} w={52} h={92}><rect x="9" y="22" width="34" height="30" rx="5" fill={Y} /></Phone>
      <circle className="ft-o" cx="340" cy="165" r="104" fill="#2B2925" />
      <At x={340} y={165}>
        {/* the library stays put; one new note joins it, then the agents find it */}
        <path className="ft-line" d={NODES.slice(0, 5).map(([x, y]) => `M0 0 L${x} ${y}`).join(' ') + ` M${NODES.slice(0, 5).map(([x, y]) => `${x} ${y}`).join(' L')}`} />
        <Draw d={`M${NODES[5][0]} ${NODES[5][1]} L0 0`} t={6} delay={1.2} />
        {NODES.map(([x, y, c], i) => <At key={i} x={x} y={y}>{i === 5 ? <M k="pop" t={6} d={0.9}><circle r="16" fill={O} /></M> : <circle r="13" fill={c} />}</At>)}
        <circle r="21" fill={R} />
      </At>
      {[62, 137, 212].map((y, i) => (
        <At key={y} x={504} y={y}>
          <rect className="ft-o" width="122" height="56" rx="8" fill="#2B2925" />
          <path d="M16 20 l9 8 l-9 8" stroke={MINT} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <M k="growx" t={6} d={2 + i * 0.3}><path d={`M38 28 h${[62, 44, 56][i]}`} stroke="#F7F5F0" strokeWidth="6" strokeLinecap="round" /></M>
        </At>
      ))}
      <g className="ft-tag"><text x="340" y="304" textAnchor="middle">One library</text><text x="112" y="304" textAnchor="middle">I write</text><text x="565" y="304" textAnchor="middle">Agents ask</text></g>
    </Big>
  ) },
  'cortex-review': { art: (
    <Svg>
      <Box x={52} y={12} w={96} h={70} r={8} /><M k="pop" t={6}><rect x="64" y="24" width="34" height="13" rx="6.5" fill={O} /></M><M k="pop" t={6} d={0.5}><rect x="103" y="24" width="26" height="13" rx="6.5" fill={T} /></M><Thin d="M64 52 h70 M64 66 h44" />
      <At x={76} y={98}><Dot r={18} f="#CFCAC1" /><Cross x={0} y={0} s={1.1} /></At>
      <At x={124} y={98}><M k="pop" t={6} d={1.6}><Dot r={18} f="#2FA36B" /><Tick x={-1} y={1} s={1.2} c="#fff" /></M></At>
    </Svg>
  ) },
  'cortex-capture': { tone: 'orange', art: (
    <Svg>
      <Box x={18} y={34} w={164} h={62} r={14} />
      <M k="growx" t={4}><path d="M38 58 h70" stroke={INK} strokeWidth="7" strokeLinecap="round" /></M><Thin d="M38 77 h42" />
      <At x={152} y={65}><M k="pulse" t={1.6}><Dot r={20} f={R} /></M><rect x="-5" y="-12" width="10" height="16" rx="5" fill="#fff" /><path d="M-9 -1 q0 10 9 10 q9 0 9 -10 M0 9 v5" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" /></At>
    </Svg>
  ) },
  'cortex-links': { art: (
    <Svg>
      <Draw d="M42 40 L100 88 L160 34" t={5} /><Draw d="M42 40 L160 34" t={5} delay={0.6} />
      <At x={18} y={12}><Note f={R} /></At><At x={136} y={6}><Note f={T} /></At><At x={77} y={66}><Note f={O} /></At>
    </Svg>
  ) },
  'cortex-harvest': { art: (
    <Svg>
      <path className="ft-o" d="M12 38 v-8 q0 -6 6 -6 h22 l8 10 h34 q6 0 6 6 v58 q0 6 -6 6 h-64 q-6 0 -6 -6z" fill={T} />
      <path d="M38 62 l-11 10 l11 10 M62 62 l11 10 l-11 10" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[R, Y, O].map((f, i) => <At key={f} x={108 + i * 20} y={24 + i * 14}><M k="land" t={5} d={i * 0.5} x={-50} y={10}><Note f={f} /></M></At>)}
    </Svg>
  ) },
  'cortex-stale': { tone: 'yellow', art: (
    <Svg>
      <At x={18} y={24} s={1.5}><Note f={T} /></At>
      <path className="ft-line" strokeDasharray="1 8" d="M96 66 H116" />
      <path className="ft-o" d="M120 18 h40 l22 22 v72 h-62z" fill="#F7F5F0" /><Line d="M160 18 v22 h22" /><Thin d="M132 56 h38 M132 92 h30" />
      <M k="pop" t={6}><rect x="128" y="66" width="46" height="14" rx="4" fill={R} /></M>
      <At x={86} y={26}><M k="pop" t={6} d={1}><Dot r={17} f={R} /><path d="M0 -8 V2" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><circle cy="8.5" r="2.8" fill="#fff" /></M></At>
    </Svg>
  ) },
  'cortex-secrets': { tone: 'teal', art: (
    <Svg>
      <Box x={10} y={34} w={180} h={62} r={10} f="#101418" />
      <path d="M26 54 l11 11 l-11 11" stroke={MINT} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <M k="land" t={6} y={-46}><circle cx="58" cy="65" r="8" fill="none" stroke={O} strokeWidth="5.5" /><path d="M66 65 H86 M79 65 v8 M86 65 v9" stroke={O} strokeWidth="5.5" strokeLinecap="round" /></M>
      {[112, 141, 170].map((x, i) => <M key={x} k="pop" t={6} d={1.4 + i * 0.25}><path d={`M${x} 53 v24 M${x - 10.4} 59 l20.8 12 M${x - 10.4} 71 l20.8 -12`} stroke={Y} strokeWidth="5" strokeLinecap="round" /></M>)}
    </Svg>
  ) },
  'cortex-search': { art: (
    <Svg>
      <Box x={20} y={10} w={160} h={30} r={15} /><circle className="ft-line" cx="40" cy="24" r="6.5" /><Line d="M45 29 l5 5" /><M k="growx" t={6}><path d="M62 25 h70" stroke={INK} strokeWidth="6" strokeLinecap="round" /></M>
      {[50, 98].map((y) => <g key={y} opacity=".5"><Box x={30} y={y} w={140} h={20} r={5} /><Thin d={`M54 ${y + 10} h70`} /><circle cx="43" cy={y + 10} r="4.5" fill={INK} /></g>)}
      <M k="pop" t={6} d={1.4}><Box x={20} y={72} w={160} h={26} r={6} f={Y} /><circle cx="36" cy="85" r="6" fill={R} /><path d="M52 85 h96" stroke={INK} strokeWidth="5" strokeLinecap="round" /></M>
    </Svg>
  ) },
  'cortex-offline': { art: (
    <Svg>
      <path className="ft-o" d="M34 82 q-22 0 -22 -19 q0 -17 18 -19 q3 -20 24 -20 q18 0 23 16 q19 0 19 21 q0 21 -20 21z" fill="#CFCAC1" />
      <path d="M34 92 L78 16" stroke={R} strokeWidth="7" strokeLinecap="round" />
      <path className="ft-o" d="M112 22 h42 l22 22 v68 h-64z" fill="#fff" /><Line d="M154 22 v22 h22" />
      <path d="M124 94 v-28 l11 14 l11 -14 v28 M162 66 v26 m-7 -8 l7 8 l7 -8" stroke={INK} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <At x={124} y={46}><M k="move" t={4.5} x={34} y={40}><circle r="15" fill="#fff" fillOpacity=".35" stroke={R} strokeWidth="5" /><path d="M11 11 L22 23" stroke={R} strokeWidth="7" strokeLinecap="round" /></M></At>
    </Svg>
  ) },
} satisfies Record<string, Tile>
