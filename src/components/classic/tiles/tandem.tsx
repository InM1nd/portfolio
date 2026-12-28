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
      <Laptop x={18} y={42} w={64} h={44} /><Monitor x={112} y={28} w={78} h={58} />
      <At x={34} y={50}><M k="go" t={3.8} x={100} y={-6}><Box w={34} h={28} r={4} f={O} /><path d="M9 14 h7 m-3.5 -3.5 v7 M22 14 h6" stroke={INK} strokeWidth="3" strokeLinecap="round" /></M></At>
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
      {[34, 54, 94].map((y) => <circle key={y} cx="33" cy={y} r="5.5" fill="#2FA36B" />)}<M k="pulse" t={1.6}><circle cx="33" cy="74" r="7.5" fill={R} /></M>
      <path className="ft-line" strokeDasharray="1 7" d="M88 74 H116" />
      <path className="ft-o" d="M120 28 h38 l22 22 v62 h-60z" fill={Y} /><Line d="M158 28 v22 h22" /><path d="M140 66 l-9 10 l9 10 M160 66 l9 10 l-9 10" className="ft-line" style={{ strokeWidth: 4 }} />
    </Svg>
  ) },
  'tandem-budget': { tone: 'teal', art: (
    <Svg>
      <Box x={16} y={48} w={168} h={36} r={9} />
      <clipPath id="td-bar"><rect x="17.3" y="49.3" width="165.4" height="33.4" rx="8" /></clipPath>
      <g clipPath="url(#td-bar)">{([[17, 62, O, 0], [79, 38, Y, 0.3], [117, 26, R, 0.6]] as const).map(([x, w, f, d]) => <M key={x} k="growx" t={5} d={d}><rect x={x} y="48" width={w} height="36" fill={f} /></M>)}</g>
      <rect className="ft-line" x="16" y="48" width="168" height="36" rx="9" />
    </Svg>
  ) },
  'tandem-daemons': { tone: 'yellow', art: (
    <Svg>
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><path className="ft-line" d={`M${24 + i * 38} 44 L100 88`} /><At x={24 + i * 38} y={32}><M k="pulse" t={2.5} d={i * 0.3}><Dot r={13} f={[R, O, '#fff', T, INK][i]} /></M></At></g>)}
      <Box x={66} y={78} w={68} h={40} r={9} f="#101418" /><path d="M84 90 l8 8 l-8 8 M100 106 h16" stroke={MINT} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ) },
} satisfies Record<string, Tile>
