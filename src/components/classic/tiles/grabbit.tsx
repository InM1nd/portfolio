import { Arrow, At, Big, Box, Cross, Dot, INK, Line, M, MINT, O, Phone, R, Svg, T, Thin, Tick, Txt, Wires, Y, type Tile } from './kit'

/** A saved post: picture on top, two text lines. */
const Post = ({ w = 44, h = 56, f, play }: { w?: number; h?: number; f: string; play?: boolean }) => (
  <>
    <rect width={w} height={h} rx="7" fill="#F7F5F0" stroke={INK} strokeWidth="2.5" />
    <rect x="5" y="5" width={w - 10} height={h * 0.52} rx="4" fill={f} />
    {play && <path d={`M${w / 2 - 5} ${h * 0.31 - 7} l13 7 l-13 7z`} fill="#fff" />}
    <path d={`M7 ${h * 0.72} h${w - 14} M7 ${h * 0.86} h${w * 0.4}`} stroke={INK} strokeWidth="3" strokeLinecap="round" opacity=".4" />
  </>
)

export const grabbit = {
  'grabbit-share': { art: (
    <Big>
      <Wires of={[[R, 'M124 76 H200 Q236 76 236 112 V128 Q236 150 270 150'], [O, 'M124 165 H270'], [Y, 'M124 254 H200 Q236 254 236 218 V202 Q236 180 270 180'],
        [R, 'M400 150 Q436 150 436 128 V108 Q436 74 472 74 H506'], [MINT, 'M400 165 H506'], [Y, 'M400 180 Q436 180 436 202 V222 Q436 256 472 256 H506']]} />
      {([[44, R, true], [133, O, false], [222, Y, true]] as const).map(([y, f, play], i) => <At key={y} x={64} y={y}><M k="pulse" t={3} d={-i}><Post w={56} h={66} f={f} play={play} /></M></At>)}
      <Phone x={274} y={54} w={124} h={222}>
        <At x={62} y={104}>
          <circle r="38" fill={R} />
          <path d="M-15 6 V-22 q0 -9 6 -9 q6 0 6 9 v10 h6 v-10 q0 -9 6 -9 q6 0 6 9 V6 q0 16 -15 16 q-15 0 -15 -16z" fill="#fff" />
          <circle cx="-6" cy="3" r="2.6" fill={INK} /><circle cx="6" cy="3" r="2.6" fill={INK} />
        </At>
        <rect x="26" y="162" width="72" height="24" rx="12" fill={R} />
      </Phone>
      {([[34, R], [125, MINT], [216, Y]] as const).map(([y, f], i) => (
        <At key={y} x={508} y={y}>
          <rect className="ft-o" width="118" height="80" rx="10" fill="#2B2925" />
          <rect x="12" y="12" width="42" height="56" rx="5" fill={f} /><rect x="62" y="12" width="44" height="25" rx="5" fill={f} opacity=".55" />
          <M k="land" t={6} d={i * 0.7} x={-60}><rect x="62" y="43" width="44" height="25" rx="5" fill="#F7F5F0" /></M>
        </At>
      ))}
    </Big>
  ) },
  'grabbit-queue': { art: (
    <Svg>
      {[[14, R], [52, O], [90, Y]].map(([x, f], i) => <At key={i} x={x as number} y={38}><M k="land" t={5} d={i * 0.4} x={-20}><Post w={46} h={58} f={f as string} /></M></At>)}
      <At x={166} y={66}><M k="fade" t={2.5}><path d="M-22 -8 q22 -20 44 0 M-13 3 q13 -11 26 0" className="ft-line" style={{ strokeWidth: 5 }} /><circle cy="14" r="4.5" fill={INK} /></M><path d="M-20 22 L20 -26" stroke={R} strokeWidth="6" strokeLinecap="round" /></At>
    </Svg>
  ) },
  'grabbit-search': { tone: 'yellow', art: (
    <Svg>
      {[[12, R], [60, T], [108, O], [156, R]].map(([x, f], i) => <At key={i} x={(x as number) - 4} y={30}><Post w={42} h={54} f={f as string} /></At>)}
      <At x={56} y={66}><M k="move" t={6} x={96}><circle r="25" fill="#fff" fillOpacity=".35" stroke={INK} strokeWidth="6" /><path d="M18 18 L36 38" stroke={INK} strokeWidth="9" strokeLinecap="round" /></M></At>
    </Svg>
  ) },
  'grabbit-screenshot': { art: (
    <Svg>
      <Phone x={26} y={10} w={62} h={110}><rect x="8" y="16" width="46" height="46" rx="5" fill={O} /><Thin d="M10 74 h40 M10 86 h26" /></Phone>
      <Arrow x={98} y={65} />
      <At x={138} y={34}><Post w={48} h={62} f={O} /></At>
      <M k="fade" t={2.4}><path d="M18 24 V10 q0 -6 6 -6 h12 M78 4 h12 q6 0 6 6 v14 M96 106 v14 q0 6 -6 6 h-12 M36 126 h-12 q-6 0 -6 -6 v-14" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round" /></M>
    </Svg>
  ) },
  'grabbit-marks': { art: (
    <Svg>
      <At x={40} y={65}><M k="pulse" t={2.4}><Dot r={25} f={Y} /><path d="M0 -13 l4 9 l10 1 l-7.5 6.5 l2 10 l-8.5 -5 l-8.5 5 l2 -10 l-7.5 -6.5 l10 -1z" fill={INK} /></M></At>
      <At x={100} y={65}><M k="pulse" t={2.4} d={0.5}><Dot r={25} f="#2FA36B" /><Tick x={-1} y={1} s={1.4} c="#fff" /></M></At>
      <At x={160} y={65}><M k="pulse" t={2.4} d={1}><Dot r={25} f="#CFCAC1" /><Line d="M-10 0 h20" /></M></At>
    </Svg>
  ) },
  'grabbit-reminders': { tone: 'orange', art: (
    <Svg>
      <M k="rock" t={1.4} o="50% 0%">
        <path className="ft-o" d="M60 92 q10 -10 10 -34 q0 -32 30 -32 q30 0 30 32 q0 24 10 34z" fill={Y} />
        <circle cx="100" cy="101" r="9" fill={INK} /><path d="M100 26 v-10" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      </M>
      <path d="M40 40 q-10 16 0 34 M160 40 q10 16 0 34" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
    </Svg>
  ) },
  'grabbit-sort': { art: (
    <Svg>
      {[[R, 34], [T, 100], [Y, 166]].map(([f, x], i) => (
        <g key={i}>
          <Box x={(x as number) - 26} y={78} w={52} h={40} r={7} f={f as string} />
          <At x={(x as number) - 15} y={36}><M k="land" t={5} d={i * 0.5} x={(1 - i) * 66} y={-26}><Box w={30} h={34} r={5} f={f as string} /></M></At>
        </g>
      ))}
    </Svg>
  ) },
  'grabbit-backup': { tone: 'teal', art: (
    <Svg>
      <path className="ft-o" d="M66 12 h46 l24 24 v82 h-70z" fill="#F7F5F0" /><Line d="M112 12 v24 h24" />
      <Txt x={101} y={86} s={42}>{'{ }'}</Txt>
      <M k="move" t={2.4} y={12}><path d="M36 38 v40 m-12 -12 l12 12 l12 -12" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></M>
      <M k="move" t={2.4} y={-12}><path d="M166 90 v-40 m-12 12 l12 -12 l12 12" stroke={Y} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></M>
    </Svg>
  ) },
  'grabbit-languages': { art: (
    <Svg>
      {([[40, 46, 'EN', R, '#fff'], [102, 78, 'UK', Y, INK], [162, 46, 'RU', T, '#fff']] as const).map(([x, y, w, f, c], i) => (
        <At key={w} x={x} y={y}><M k="move" t={3} d={i * 0.4} y={-8}><path className="ft-o" d="M-30 -22 h60 q6 0 6 6 v30 q0 6 -6 6 h-34 l-13 13 v-13 h-13 q-6 0 -6 -6 v-30 q0 -6 6 -6z" fill={f} transform="scale(.86)" /><Txt x={0} y={7} s={22} f={c}>{w}</Txt></M></At>
      ))}
    </Svg>
  ) },
} satisfies Record<string, Tile>
