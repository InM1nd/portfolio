import { Arrow, At, Big, Box, Dot, INK, Laptop, Line, M, MINT, Monitor, O, Phone, R, Svg, T, Thin, Tick, Txt, Wires, Y, type Tile } from './kit'

export const tandem = {
  'tandem-worktrees': { art: (
    <Big>
      <Wires of={[[R, 'M120 165 H170 Q202 165 202 133 V108 Q202 76 234 76 H446 Q478 76 478 108 V133 Q478 165 510 165 H560'], [Y, 'M120 165 H560'], [MINT, 'M120 165 H170 Q202 165 202 197 V222 Q202 254 234 254 H446 Q478 254 478 222 V197 Q478 165 510 165 H560']]} />
      {([[76, R], [165, Y], [254, MINT]] as const).map(([y, f], i) => (
        <At key={y} x={250} y={y - 30}>
          <rect className="ft-o" width="180" height="60" rx="9" fill="#2B2925" />
          <path d="M18 22 l9 8 l-9 8" stroke={f} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <M k="growx" t={5} d={-i * 1.2}><rect x="42" y="25" width={[110, 86, 98][i]} height="10" rx="5" fill={f} /></M>
        </At>
      ))}
      <At x={96} y={165}><circle r="34" fill={O} /><path d="M-12 -12 h24 M-12 0 h24 M-12 12 h14" stroke={INK} strokeWidth="5" strokeLinecap="round" /></At>
      <At x={584} y={165}><M k="pulse" t={3}><circle r="34" fill="#2FA36B" /></M><Tick x={-2} y={2} s={2} c="#fff" /></At>
      <g className="ft-tag"><text x="96" y="232" textAnchor="middle">Plan</text><text x="584" y="232" textAnchor="middle">Review</text><text x="340" y="318" textAnchor="middle">Own worktree each</text></g>
    </Big>
  ) },
  'tandem-move': { art: (
    <Svg>
      <Laptop x={18} y={44} w={62} h={44} /><rect className="ft-thin" x="32" y="56" width="34" height="24" rx="4" strokeDasharray="4 5" />
      <Monitor x={112} y={28} w={78} h={58} /><Line d="M87 64 h18 m-7 -7 l7 7 l-7 7" />
      <M k="land" t={4.5} x={-102} y={11}><Box x={134} y={43} w={34} h={28} r={4} f={O} /><path d="M143 57 h7 m-3.5 -3.5 v7 M156 57 h6" stroke={INK} strokeWidth="3" strokeLinecap="round" /></M>
    </Svg>
  ) },
  'tandem-phone': { tone: 'orange', art: (
    <Svg>
      <Phone x={34} y={8} w={62} h={114}>{[18, 44, 70].map((y, i) => <g key={y}><rect x="9" y={y} width="44" height="19" rx="5" fill="#E4E0D8" /><circle cx="19" cy={y + 9.5} r="5" fill={i === 1 ? R : '#2FA36B'} /></g>)}</Phone>
      <M k="pop" t={4}><path className="ft-o" d="M116 30 h52 q8 0 8 8 v30 q0 8 -8 8 h-34 l-20 14 l4 -14 h-2 q-8 0 -8 -8 v-30 q0 -8 8 -8z" fill={Y} /><path d="M142 40 v15" stroke={INK} strokeWidth="6" strokeLinecap="round" /><circle cx="142" cy="66" r="3.5" fill={INK} /></M>
    </Svg>
  ) },
  'tandem-handoff': { art: (
    <Svg>
      <Box x={18} y={16} w={66} h={98} r={7} />{[34, 54, 74, 94].map((y, i) => <Thin key={y} d={`M46 ${y} h${[26, 20, 26, 16][i]}`} />)}
      {[34, 54, 74, 94].map((y) => <circle key={y} cx="33" cy={y} r="5.5" fill="#2FA36B" />)}<M k="pop" t={6} d={1.2}><circle cx="33" cy="74" r="9" fill={R} /></M>
      <path className="ft-line" strokeDasharray="1 7" d="M88 74 H116" />
      <path className="ft-o" d="M120 18 h38 l22 22 v72 h-60z" fill={Y} /><Line d="M158 18 v22 h22" /><path d="M132 54 h36 M132 92 h26" stroke={INK} strokeWidth="4" strokeLinecap="round" opacity=".5" />
      <M k="pop" t={6}><rect x="128" y="66" width="44" height="14" rx="4" fill={R} /></M>
    </Svg>
  ) },
  'tandem-start': { tone: 'teal', art: (
    <Svg>
      <Box x={12} y={18} w={76} h={94} r={8} f="#E4E0D8" /><Box x={20} y={28} w={60} h={20} r={4} /><Box x={20} y={82} w={60} h={20} r={4} /><rect className="ft-line" x="20" y="55" width="60" height="20" rx="4" strokeDasharray="5 5" />
      <Laptop x={122} y={14} w={56} h={34} /><Monitor x={116} y={68} w={68} h={42} />
      <M k="land" t={5} x={-100} y={-24}><Box x={122} y={79} w={56} h={20} r={4} f={O} /><path d="M131 89 h32" stroke={INK} strokeWidth="4.5" strokeLinecap="round" /></M>
    </Svg>
  ) },
  'tandem-daemons': { tone: 'yellow', art: (
    <Svg>
      <Line d="M22 116 H178" />
      <M k="growy" t={6}>{[0, 1, 2, 3, 4].map((i) => <Box key={i} x={38} y={98 - i * 18} w={46} h={18} r={2} f={R} />)}</M>
      <M k="growy" t={6} d={0.8}><Box x={116} y={87} w={46} h={29} r={2} f="#2FA36B" /></M>
      <Txt x={61} y={18} s={17}>3.3 GB</Txt><Txt x={139} y={76} s={17}>1.05 GB</Txt>
    </Svg>
  ) },
} satisfies Record<string, Tile>
