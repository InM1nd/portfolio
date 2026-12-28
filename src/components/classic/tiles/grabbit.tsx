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
      <Wires of={[[Y, 'M124 76 H200 Q236 76 236 112 V128 Q236 150 270 150'], [R, 'M124 165 H270'], [O, 'M124 254 H200 Q236 254 236 218 V202 Q236 180 270 180'],
        [R, 'M400 150 Q436 150 436 128 V108 Q436 74 472 74 H506'], [O, 'M400 165 H506'], [Y, 'M400 180 Q436 180 436 202 V222 Q436 256 472 256 H506']]} />
      {([[44, Y, true], [133, R, false], [222, O, true]] as const).map(([y, f, play]) => <At key={y} x={64} y={y}><Post w={56} h={66} f={f} play={play} /></At>)}
      <Phone x={274} y={54} w={124} h={222}>
        <At x={62} y={70}>
          <circle r="38" fill={R} />
          <path d="M-15 6 V-22 q0 -9 6 -9 q6 0 6 9 v10 h6 v-10 q0 -9 6 -9 q6 0 6 9 V6 q0 16 -15 16 q-15 0 -15 -16z" fill="#fff" />
          <circle cx="-6" cy="3" r="2.6" fill={INK} /><circle cx="6" cy="3" r="2.6" fill={INK} />
        </At>
        {/* what the AI adds: a description, then tags */}
        <M k="growx" t={6}><path d="M18 132 h88" stroke="#F7F5F0" strokeWidth="7" strokeLinecap="round" /></M><M k="growx" t={6} d={0.4}><path d="M18 150 h60" stroke="#F7F5F0" strokeWidth="7" strokeLinecap="round" /></M>
        <M k="pop" t={6} d={1}><rect x="15" y="168" width="44" height="20" rx="10" fill={Y} /></M><M k="pop" t={6} d={1.3}><rect x="66" y="168" width="44" height="20" rx="10" fill={O} /></M>
      </Phone>
      {([[34, R], [125, O], [216, Y]] as const).map(([y, f], i) => (
        <At key={y} x={508} y={y}>
          <rect className="ft-o" width="118" height="80" rx="10" fill="#2B2925" />
          <rect x="12" y="12" width="42" height="56" rx="5" fill={f} /><rect x="62" y="12" width="44" height="25" rx="5" fill={f} opacity=".55" />
          <M k="land" t={6} d={1.8 + i * 0.3} x={-60}><rect x="62" y="43" width="44" height="25" rx="5" fill="#F7F5F0" /></M>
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
      <Box x={34} y={10} w={132} h={34} r={17} /><Txt x={100} y={34} s={20}>dinner?</Txt>
      {[0, 1, 2, 3].map((i) => {
        const hit = i === 0 || i === 2
        const post = (
          <At x={8 + i * 48} y={64}>
            <Box w={42} h={54} r={7} f={hit ? R : '#CFCAC1'} />
            {i === 0 && <path d="M15 12 v30 M9 12 v9 q0 6 6 6 q6 0 6 -6 v-9 M31 12 v30 M31 12 q-6 6 -5 16 h5" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
            {i === 1 && <path d="M6 40 L17 20 L24 31 L28 25 L37 40z" fill={INK} />}
            {i === 2 && <path d="M9 24 h24 v12 q0 6 -6 6 h-12 q-6 0 -6 -6z M6 21 h30 M21 16 v4" fill="#fff" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />}
            {i === 3 && <path d="M21 42 V22 M21 30 q-12 0 -12 -12 q12 0 12 12 M21 26 q0 -12 12 -12 q0 12 -12 12" fill={INK} stroke={INK} strokeWidth="2.5" strokeLinecap="round" />}
          </At>
        )
        return hit ? <M key={i} k="move" t={4} y={-10}>{post}</M> : <g key={i} opacity=".6">{post}</g>
      })}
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
      {([[4, O, 1], [69, T, 2], [134, R, 3]] as const).map(([x, f, k]) => {
        const post = (
          <At key={x} x={x} y={38}>
            <Post w={50} h={68} f={f} />
            <At x={42} y={2}>
              <Dot r={17} f={['#F59E0B', '#2FA36B', '#A5A5AB'][k - 1]} />
              {k === 1 && <path d="M-4 -10 h8 M-2.5 -9 v7 l-6 10 h17 l-6 -10 v-7" className="ft-line" />}
              {k === 2 && <Tick x={-1} y={1} s={1.1} c="#fff" />}
              {k === 3 && <path d="M3 -10 a10 10 0 1 0 7 13 a8.5 8.5 0 0 1 -7 -13z" fill={INK} />}
            </At>
          </At>
        )
        return k === 3 ? <M key={x} k="fade" t={5}>{post}</M> : post
      })}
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
      <path d="M36 38 v40 m-12 -12 l12 12 l12 -12" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M166 90 v-40 m-12 12 l12 -12 l12 12" stroke={Y} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ) },
  'grabbit-key': { art: (
    <Svg>
      <Phone x={8} y={20} w={44} h={86} /><Box x={78} y={34} w={56} h={62} r={8} f={T} />
      <circle cx="96" cy="65" r="8" fill="none" stroke={Y} strokeWidth="5.5" /><path d="M104 65 H122 M116 65 v8 M122 65 v9" stroke={Y} strokeWidth="5.5" strokeLinecap="round" />
      <Line d="M54 65 H76 M136 65 H154" /><path d="M174 41 q4 20 22 24 q-18 4 -22 24 q-4 -20 -22 -24 q18 -4 22 -24z" fill={O} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <At x={30} y={65}><M k="go" t={4} x={44}><Dot r={8} f={R} /></M></At><At x={138} y={65}><M k="go" t={4} d={1.6} x={26}><Dot r={8} f={R} /></M></At>
    </Svg>
  ) },
} satisfies Record<string, Tile>
