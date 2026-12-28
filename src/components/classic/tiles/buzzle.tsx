import { At, Big, Box, Dot, INK, Line, M, MINT, O, Phone, R, Svg, T, Txt, Y, Draw, type Tile } from './kit'

const HONEY = '#F5A623'
/** Pointy-top hexagon. */
const hex = (x: number, y: number, r: number) =>
  `M${x} ${y - r} L${x + r * 0.866} ${y - r / 2} V${y + r / 2} L${x} ${y + r} L${x - r * 0.866} ${y + r / 2} V${y - r / 2}z`
const Hex = ({ x, y, r, f }: { x: number; y: number; r: number; f: string }) => <path className="ft-o" d={hex(x, y, r)} fill={f} />

const Bee = () => (
  <>
    <M k="rock" t={0.35} o="50% 100%">
      <ellipse className="ft-o" cx="-8" cy="-20" rx="10" ry="14" fill="#fff" transform="rotate(-24 -8 -20)" />
      <ellipse className="ft-o" cx="10" cy="-20" rx="10" ry="14" fill="#fff" transform="rotate(24 10 -20)" />
    </M>
    <ellipse cx="0" cy="0" rx="25" ry="17" fill={Y} stroke={INK} strokeWidth="2.5" />
    <path d="M-7 -16 q-5 16 0 32 M5 -16.5 q-5 16.5 0 33" stroke={INK} strokeWidth="6" fill="none" />
    <circle cx="15" cy="-3" r="2.6" fill={INK} />
    <path d="M14 4 q3 3 6 0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
  </>
)

const CELLS: [number, number][] = [[0, 0], [83.1, 0], [-41.6, 72], [41.6, 72], [124.7, 72], [0, 144], [83.1, 144]]

export const buzzle = {
  'buzzle-hive': { art: (
    <Big><At x={-42} y={-24} s={1.13}>
      {CELLS.map(([x, y], i) => (
        <At key={i} x={x + 150} y={y + 92}>
          <clipPath id={`bz-c${i}`}><path d={hex(0, 0, 44)} /></clipPath>
          <path d={hex(0, 0, 44)} fill="#2B2925" />
          <g clipPath={`url(#bz-c${i})`}>
            <M k="growy" t={9} d={-i * 1.1}><rect x="-44" y={i % 3 === 0 ? -44 : i % 3 === 1 ? -22 : -34} width="88" height="90" fill={i % 2 ? O : HONEY} /></M>
          </g>
          <path className="ft-line" d={hex(0, 0, 44)} />
        </At>
      ))}
      {[0, 1.7, 3.4].map((d) => (
        <At key={d} x={345} y={164}><M k="go" t={5} d={d} x={120} y={8}><path d="M0 -17 q14 18 14 27 a14 14 0 0 1 -28 0 q0 -9 14 -27z" fill={HONEY} /></M></At>
      ))}
      <At x={500} y={92}>
        <clipPath id="bz-jar"><rect x="0" y="22" width="120" height="146" rx="22" /></clipPath>
        <rect x="0" y="22" width="120" height="146" rx="22" fill="#2B2925" />
        <g clipPath="url(#bz-jar)"><M k="growy" t={9}><rect x="0" y="62" width="120" height="106" fill={HONEY} /></M></g>
        <rect className="ft-line" x="0" y="22" width="120" height="146" rx="22" />
        <Box x={8} y={0} w={104} h={22} r={7} f={R} />
        <Hex x={60} y={112} r={24} f="#F7F5F0" />
      </At>
      <At x={404} y={92}><M k="move" t={6} x={36} y={-22}><Bee /></M></At>
      <At x={62} y={70} s={0.75}><M k="move" t={7} d={-3} x={-10} y={30}><Bee /></M></At>
    </At></Big>
  ) },
  'buzzle-puzzle': { tone: 'yellow', art: (
    <Svg>
      {([[36, 34, T], [78, 34, R], [120, 34, R], [162, 34, O], [57, 70, O], [99, 70, T], [141, 70, R], [36, 106, R], [78, 106, O], [120, 106, O], [162, 106, T]] as const).map(([x, y, f]) => (
        <Hex key={`${x}-${y}`} x={x} y={y} r={22} f={f} />
      ))}
      <path className="ft-line mo mo-draw" pathLength={1} d="M78 34 H120 L141 70" style={{ stroke: '#fff', strokeWidth: 7 }} />
      {[[78, 34], [120, 34], [141, 70]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6.5" fill="#fff" />)}
    </Svg>
  ) },
  'buzzle-places': { art: (
    <Svg>
      <Box x={8} y={26} w={92} h={74} /><Line d="M8 44 h92" /><circle cx="19" cy="35" r="3" fill={R} /><circle cx="29" cy="35" r="3" fill={Y} />
      <Hex x={54} y={72} r={20} f={HONEY} />
      <Phone x={112} y={16} w={50} h={94}><Hex x={25} y={44} r={16} f={HONEY} /></Phone>
      <At x={172} y={34}><M k="move" t={4} x={8} y={-10}><path className="ft-o" d="M-16 2 L18 -13 L10 17 L0 8 L-5 15 L-6 5z" fill="#3BA3DB" /></M></At>
    </Svg>
  ) },
  'buzzle-bees': { art: (
    <Svg>
      <At x={42} y={84} s={0.85}><M k="move" t={3.2} d={-1} y={-9}><Bee /></M></At>
      <At x={102} y={64} s={1.35}><M k="move" t={3.6} y={-6}><Bee /></M><path d="M-14 -34 l4 -14 l8 9 l6 -13 l6 13 l8 -9 l3 14z" fill={R} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" transform="translate(5 -2) scale(.8)" /></At>
      <At x={162} y={90} s={0.85}><M k="move" t={2.9} d={-2} y={-9}><Bee /></M></At>
    </Svg>
  ) },
  'buzzle-garden': { art: (
    <Svg>
      <Line d="M14 112 H186" />
      {([[46, 52, R, 0], [100, 34, Y, 0.5], [154, 58, O, 1]] as const).map(([x, y, f, d]) => (
        <M key={x} k="pop" t={7} d={d} o="50% 100%">
          <path d={`M${x} 111 V${y}`} stroke={T} strokeWidth="6" strokeLinecap="round" />
          <path d={`M${x} 92 q18 -2 20 -18 q-18 0 -20 18`} fill={T} stroke={INK} strokeWidth="2" />
          {[0, 72, 144, 216, 288].map((a) => <circle key={a} className="ft-o" cx={x} cy={y - 13} r="10" fill={f} transform={`rotate(${a} ${x} ${y})`} />)}
          <circle className="ft-o" cx={x} cy={y} r="8" fill="#fff" />
        </M>
      ))}
    </Svg>
  ) },
  'buzzle-seasons': { tone: 'teal', art: (
    <Svg>
      {[[24, 6, 0], [66, -6, 1.3], [118, 2, 0.6], [170, -4, 2]].map(([x, y, d]) => (
        <M key={x} k="move" t={5} d={-d} y={24}><path d={`M${x} ${y + 12} v20 M${x - 9} ${y + 17} l18 10 M${x + 9} ${y + 17} l-18 10`} stroke="#fff" strokeWidth="3.5" strokeLinecap="round" /></M>
      ))}
      <ellipse className="ft-o" cx="74" cy="88" rx="22" ry="26" fill={O} /><ellipse className="ft-o" cx="126" cy="88" rx="22" ry="26" fill={O} /><ellipse className="ft-o" cx="100" cy="88" rx="24" ry="29" fill="#F58A3C" />
      <path d="M100 60 q-2 -13 9 -18" stroke={INK} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M84 84 l8 -10 l7 10z M103 84 l8 -10 l7 10z M83 95 q18 16 36 0 q-18 7 -36 0z" fill={INK} />
    </Svg>
  ) },
  'buzzle-cocoa': { art: (
    <Svg>
      {[[34, ['#7A4326', '#F3D9B1', '#7A4326']], [120, ['#F3D9B1', '#D7452E']]].map(([x, layers]) => (
        <g key={String(x)}>
          {(layers as string[]).map((c, i) => <rect key={i} x={x as number} y={90 - i * 23} width="46" height="23" fill={c} />)}
          <path className="ft-line" d={`M${x} 24 V104 q0 9 9 9 h28 q9 0 9 -9 V24`} />
        </g>
      ))}
      <rect x="34" y="104" width="46" height="8" rx="4" fill="#7A4326" /><rect x="120" y="104" width="46" height="8" rx="4" fill="#F3D9B1" />
      <path className="ft-line" d="M34 24 V104 q0 9 9 9 h28 q9 0 9 -9 V24 M120 24 V104 q0 9 9 9 h28 q9 0 9 -9 V24" />
      <M k="growy" t={4}><rect x="121.5" y="44" width="43" height="23" fill="#7A4326" /></M>
      <Draw d="M62 34 Q100 -6 142 40" t={4} />
    </Svg>
  ) },
  'buzzle-boxes': { tone: 'orange', art: (
    <Svg>
      <Box x={62} y={62} w={76} h={52} r={5} f={R} /><rect x="93" y="62" width="14" height="52" fill={Y} stroke={INK} strokeWidth="2.5" />
      <M k="move" t={3} y={-16}>
        <Box x={55} y={44} w={90} h={20} r={5} f={R} /><rect x="93" y="44" width="14" height="20" fill={Y} stroke={INK} strokeWidth="2.5" />
        <path className="ft-o" d="M100 43 q-24 -22 -26 -5 q0 8 26 5 q24 -22 26 -5 q0 8 -26 5" fill={Y} />
      </M>
      {[[34, 40], [168, 52], [28, 92], [174, 98]].map(([x, y], i) => <M key={i} k="pulse" t={2} d={-i * 0.5}><path d={`M${x} ${y - 11} l3.5 7.5 l7.5 3.5 l-7.5 3.5 l-3.5 7.5 l-3.5 -7.5 l-7.5 -3.5 l7.5 -3.5z`} fill="#fff" stroke={INK} strokeWidth="2" /></M>)}
    </Svg>
  ) },
  'buzzle-stats': { art: (
    <Svg>
      {[22, 38, 30, 52].map((h, i) => <rect key={i} className="ft-o" x={18 + i * 18} y={92 - h} width="12" height={h} rx="2" fill={[R, O, Y, T][i]} />)}
      <Box x={108} y={42} w={78} h={42} r={21} f="#CFCAC1" />
      <M k="move" t={5} x={36}><Dot x={129} y={63} r={15} f="#fff" /></M>
    </Svg>
  ) },
} satisfies Record<string, Tile>
