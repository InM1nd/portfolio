import { At, Big, Box, Dot, INK, Key, Line, M, MINT, O, Phone, R, Svg, T, Thin, Tick, Txt, Wires, Y, type Tile } from './kit'

export const marswalk = {
  'marswalk-library': { art: (
    <><Big>
      <Wires of={[[R, 'M222 140 H270 Q306 140 306 104 V100 Q306 64 342 64 H420'], [Y, 'M222 165 H420'], [MINT, 'M222 190 H270 Q306 190 306 226 V230 Q306 266 342 266 H420']]} />
      <At x={56} y={82}>
        <rect className="ft-o" width="166" height="166" rx="14" fill="#2B2925" />
        <rect x="16" y="16" width="62" height="30" rx="15" fill={O} /><rect x="88" y="16" width="62" height="62" rx="9" fill={R} />
        <rect x="16" y="56" width="62" height="22" rx="5" fill="#F7F5F0" /><circle cx="36" cy="120" r="21" fill={Y} /><rect x="70" y="92" width="80" height="24" rx="5" fill={MINT} /><rect x="70" y="126" width="80" height="24" rx="12" fill="#F7F5F0" />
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
    <Key label="What uses the library" items={[[R, 'Website'], [Y, 'Client portal'], [MINT, 'Internal tools']]} /></>
  ) },
  'marswalk-migration': { tone: 'orange', art: (
    <Svg>
      {[14, 52, 90].map((y, i) => (
        <g key={y}>
          <Box x={12} y={y} w={52} h={28} r={5} f="#CFCAC1" /><path d={`M22 ${y + 14} h30`} stroke={INK} strokeWidth="4.5" strokeLinecap="round" opacity=".5" />
          <Line d={`M70 ${y + 14} H130`} /><Box x={136} y={y} w={52} h={28} r={5} f={[R, Y, T][i]} /><path d={`M146 ${y + 14} h30`} stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
          <At x={76} y={y + 14}><M k="go" t={4.5} d={-i * 0.7} x={50}><Dot r={8} f="#fff" /></M></At>
        </g>
      ))}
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
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const on = [1, 4, 6].indexOf(i), cell = (f: string) => <rect x={47 + (i % 4) * 28} y={53 + Math.floor(i / 4) * 30} width="22" height="22" rx="4" fill={f} />
        return <g key={i}>{cell('#DAD5CC')}{on >= 0 && <M k="pop" t={6} d={on * 0.6}>{cell([O, T, Y][on])}</M>}</g>
      })}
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
      <Box x={18} y={14} w={164} h={102} r={10} />
      <path d="M44 24 q3 14 17 17 q-14 3 -17 17 q-3 -14 -17 -17 q14 -3 17 -17z" fill={T} stroke={INK} strokeWidth="2" /><Thin d="M72 34 h92 M72 48 h64 M34 100 h92" />
      <M k="growx" t={5}><rect x="68" y="64" width="72" height="22" rx="4" fill={O} /></M><path d="M34 75 h24 M76 75 h56 M148 75 h14" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <At x={164} y={104}><M k="pop" t={5} d={1.6}><Dot r={16} f="#2FA36B" /><Tick x={-1} y={1} s={1.1} c="#fff" /></M></At>
    </Svg>
  ) },
} satisfies Record<string, Tile>
