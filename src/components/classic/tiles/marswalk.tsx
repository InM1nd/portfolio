import { At, Big, Box, Dot, INK, Line, M, MINT, O, Phone, R, Svg, T, Thin, Tick, Txt, Wires, Y, type Tile } from './kit'

export const marswalk = {
  'marswalk-library': { art: (
    <Big>
      <Wires of={[[R, 'M222 140 H270 Q306 140 306 104 V100 Q306 64 342 64 H420'], [Y, 'M222 165 H420'], [MINT, 'M222 190 H270 Q306 190 306 226 V230 Q306 266 342 266 H420']]} />
      <At x={56} y={82}>
        <rect className="ft-o" width="166" height="166" rx="14" fill="#2B2925" />
        <M k="pulse" t={3}><rect x="16" y="16" width="62" height="30" rx="15" fill={O} /></M><rect x="88" y="16" width="62" height="62" rx="9" fill={R} />
        <rect x="16" y="56" width="62" height="22" rx="5" fill="#F7F5F0" /><M k="pulse" t={3} d={1}><circle cx="36" cy="120" r="21" fill={Y} /></M><rect x="70" y="92" width="80" height="24" rx="5" fill={MINT} /><rect x="70" y="126" width="80" height="24" rx="12" fill="#F7F5F0" />
      </At>
      {[24, 125, 226].map((y, i) => (
        <At key={y} x={422} y={y}>
          <rect className="ft-o" width="204" height="82" rx="9" fill="#2B2925" />
          {i === 0 && <><rect x="12" y="12" width="104" height="58" rx="6" fill={R} /><rect x="128" y="16" width="62" height="20" rx="10" fill={O} /><path d="M130 52 h56 M130 64 h34" stroke="#F7F5F0" strokeWidth="4.5" strokeLinecap="round" opacity=".6" /></>}
          {i === 1 && [0, 1, 2, 3, 4, 5, 6, 7].map((c) => <rect key={c} x={14 + (c % 4) * 46} y={14 + Math.floor(c / 4) * 30} width="38" height="24" rx="5" fill={[Y, '#57534C', '#57534C', O, '#57534C', Y, MINT, '#57534C'][c]} />)}
          {i === 2 && [0, 1, 2].map((c) => <g key={c}><circle cx="24" cy={20 + c * 21} r="7" fill={[MINT, Y, R][c]} /><path d={`M42 ${20 + c * 21} h${[132, 96, 116][c]}`} stroke="#F7F5F0" strokeWidth="6" strokeLinecap="round" opacity=".6" /></g>)}
        </At>
      ))}
      <g className="ft-tag"><text x="139" y="282" textAnchor="middle">Components</text></g>
    </Big>
  ) },
  'marswalk-languages': { tone: 'orange', art: (
    <Svg>
      <At x={66} y={52}><M k="move" t={4} y={-8}><Box x={-46} y={-32} w={92} h={64} r={12} f={INK} /><Txt x={0} y={13} s={38} f="#fff">DE</Txt></M></At>
      <At x={134} y={82}><M k="move" t={4} d={0.6} y={-8}><Box x={-46} y={-32} w={92} h={64} r={12} f="#F7F5F0" /><Txt x={0} y={13} s={38}>EN</Txt></M></At>
    </Svg>
  ) },
  'marswalk-publish': { art: (
    <Svg>
      <Box x={14} y={22} w={76} h={86} r={7} /><rect x="24" y="32" width="56" height="30" rx="4" fill={Y} /><M k="growx" t={5}><path d="M26 76 h50" stroke={INK} strokeWidth="5" strokeLinecap="round" /></M><Thin d="M26 90 h34" />
      <Line d="M98 65 h20 m-7 -7 l7 7 l-7 7" />
      <Box x={126} y={14} w={62} h={102} r={7} f={INK} /><M k="land" t={5} d={0.8} y={14}><rect x="134" y="24" width="46" height="40" rx="4" fill={Y} /><path d="M136 78 h42 M136 92 h28" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></M>
    </Svg>
  ) },
  'marswalk-portal': { tone: 'teal', art: (
    <Svg>
      <Box x={36} y={20} w={128} h={98} r={9} /><path d="M37 43 v-12 q0 -10 9 -10 h108 q9 0 9 10 v12z" fill={R} /><Line d="M36 43 h128 M66 12 v14 M134 12 v14" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <M key={i} k={[1, 4, 6].includes(i) ? 'pop' : 'move'} t={6} d={i * 0.2}><rect x={47 + (i % 4) * 28} y={53 + Math.floor(i / 4) * 30} width="22" height="22" rx="4" fill={[1, 4, 6].includes(i) ? [Y, O, T][i % 3] : '#DAD5CC'} /></M>)}
    </Svg>
  ) },
  'marswalk-inbox': { art: (
    <Svg>
      {[[18, 14, R, 0], [70, 28, Y, 0.5]].map(([x, y, f, d], i) => <At key={i} x={x as number} y={y as number}><M k="land" t={5} d={d as number} y={-14}><path className="ft-o" d="M8 0 h84 q8 0 8 8 v28 q0 8 -8 8 h-60 l-14 13 v-13 h-10 q-8 0 -8 -8 v-28 q0 -8 8 -8z" fill={f as string} /></M></At>)}
      <path className="ft-o" d="M22 88 h44 q4 14 34 14 q30 0 34 -14 h44 v22 q0 10 -10 10 h-136 q-10 0 -10 -10z" fill={T} /><Thin d="M88 46 h60 M88 58 h36" />
    </Svg>
  ) },
  'marswalk-geo': { tone: 'yellow', art: (
    <Svg>
      <Box x={20} y={16} w={160} h={98} r={9} />
      <path d="M34 92 L66 74 L98 80 L130 52 L164 34" className="ft-line mo mo-draw" pathLength={1} style={{ stroke: R, strokeWidth: 6 }} />
      {[[66, 74], [98, 80], [130, 52]].map(([x, y]) => <circle key={x} className="ft-o" cx={x} cy={y} r="6" fill="#fff" />)}
      <At x={56} y={42}><M k="pulse" t={2.2}><path d="M0 -17 q3 14 17 17 q-14 3 -17 17 q-3 -14 -17 -17 q14 -3 17 -17z" fill={T} stroke={INK} strokeWidth="2" /></M></At>
    </Svg>
  ) },
} satisfies Record<string, Tile>
