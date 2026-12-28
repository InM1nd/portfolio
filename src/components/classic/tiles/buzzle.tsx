import type { ReactNode } from 'react'
import { At, Big, Box, Dot, INK, Line, M, MINT, O, Phone, R, Svg, T, Tick, Txt, Y, Draw, type Tile } from './kit'

const HONEY = '#F5A623'
const BROWN = '#7A4326', CREAM = '#F3D9B1'
/** Pointy-top hexagon. */
const hex = (x: number, y: number, r: number) =>
  `M${x} ${y - r} L${x + r * 0.866} ${y - r / 2} V${y + r / 2} L${x} ${y + r} L${x - r * 0.866} ${y + r / 2} V${y - r / 2}z`
const Hex = ({ x, y, r, f }: { x: number; y: number; r: number; f: string }) => <path className="ft-o" d={hex(x, y, r)} fill={f} />

const Bee = ({ f = Y, still, children }: { f?: string; still?: boolean; children?: ReactNode }) => {
  const wings = (
    <>
      <ellipse className="ft-o" cx="-8" cy="-20" rx="10" ry="14" fill="#fff" transform="rotate(-24 -8 -20)" />
      <ellipse className="ft-o" cx="10" cy="-20" rx="10" ry="14" fill="#fff" transform="rotate(24 10 -20)" />
    </>
  )
  return (
    <>
      {still ? wings : <M k="rock" t={0.35} o="50% 100%">{wings}</M>}
      <ellipse cx="0" cy="0" rx="25" ry="17" fill={f} stroke={INK} strokeWidth="2.5" />
      <path d="M-7 -16 q-5 16 0 32 M3 -16.5 q-5 16.5 0 33" stroke={INK} strokeWidth="6" fill="none" />
      <circle cx="15" cy="-3" r="2.6" fill={INK} />
      <path d="M14 4 q3 3 6 0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      {children}
    </>
  )
}

const CELLS: [number, number][] = [[0, 0], [83.1, 0], [-41.6, 72], [41.6, 72], [124.7, 72], [0, 144], [83.1, 144]]

export const buzzle = {
  'buzzle-hive': { art: (
    <Big><At x={-42} y={-24} s={1.13}>
      {CELLS.map(([x, y], i) => (
        <At key={i} x={x + 150} y={y + 92}>
          <path className="ft-o" d={hex(0, 0, 44)} fill={i === 6 ? '#2B2925' : i % 2 ? O : HONEY} />
          {i === 6 && <path d="M-13 0 h26 M0 -13 v26" stroke="#F7F5F0" strokeWidth="6" strokeLinecap="round" />}
        </At>
      ))}
      <path d="M416 32 a22 22 0 1 0 10 31 a18 18 0 0 1 -10 -31z" fill="#F7F5F0" />
      <g className="ft-tag"><text x="406" y="104" textAnchor="middle">Game closed</text><text x="560" y="290" textAnchor="middle">Collect</text></g>
      {[0, 1.7, 3.4].map((d) => (
        <At key={d} x={345} y={186}><M k="go" t={5} d={-d} x={124} y={0}><path d="M0 -17 q14 18 14 27 a14 14 0 0 1 -28 0 q0 -9 14 -27z" fill={HONEY} /></M></At>
      ))}
      <At x={500} y={92}>
        <clipPath id="bz-jar"><rect x="0" y="22" width="120" height="146" rx="22" /></clipPath>
        <rect x="0" y="22" width="120" height="146" rx="22" fill="#2B2925" />
        <g clipPath="url(#bz-jar)"><M k="growy" t={10}><rect x="0" y="62" width="120" height="106" fill={HONEY} /></M></g>
        <rect className="ft-line" x="0" y="22" width="120" height="146" rx="22" />
        <Box x={8} y={0} w={104} h={22} r={7} f={R} />
        <Hex x={60} y={112} r={24} f="#F7F5F0" />
      </At>
      <At x={376} y={146}><M k="move" t={5} x={64} y={-6}><Bee /></M></At>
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
      <At x={36} y={84}><Bee still><M k="land" t={6} y={-20}><path className="ft-o" d="M5 15 q11 0 17 -9 l5 5 q-5 9 -13 11 l3 12 l-9 -1 l-3 -12z" fill={R} /></M></Bee></At>
      <At x={101} y={62}><Bee still f="#F29BB2"><M k="land" t={6} d={0.6} y={-20}><path className="ft-o" d="M4 -14 l1 -17 l8 8 l6 -10 l5 11 l9 -5 l-3 17z" fill={Y} /></M></Bee></At>
      <At x={162} y={90}><Bee still f="#8FB7E8"><M k="land" t={6} d={1.2} y={-20}><g fill="#fff" fillOpacity=".75" stroke={INK} strokeWidth="2.5"><circle cx="9" cy="-4" r="6.5" /><circle cx="23" cy="-4" r="6.5" /></g></M></Bee></At>
    </Svg>
  ) },
  'buzzle-garden': { art: (
    <Svg>
      <Line d="M14 114 H186" />
      <path className="ft-o" d="M26 32 h40 l4 36 h-48z" fill={T} /><path className="ft-line" style={{ strokeWidth: 6 }} d="M68 56 L96 34 M90 28 l12 13 M28 38 q-18 2 -10 24" />
      {[[108, 44, 0], [118, 60, 0.5], [110, 78, 1]].map(([x, y, d]) => <At key={x} x={x} y={y}><M k="go" t={3} d={-d} y={26}><path d="M0 -8 q7 9 7 13 a7 7 0 0 1 -14 0 q0 -4 7 -13z" fill="#3BA3DB" /></M></At>)}
      <M k="pop" t={9} o="50% 100%">
        <path d="M148 113 V56" stroke={T} strokeWidth="7" strokeLinecap="round" /><path d="M148 94 q22 -2 24 -22 q-22 0 -24 22" fill={T} stroke={INK} strokeWidth="2" />
        {[0, 72, 144, 216, 288].map((a) => <circle key={a} className="ft-o" cx="148" cy="34" r="13" fill={R} transform={`rotate(${a} 148 50)`} />)}
        <circle className="ft-o" cx="148" cy="50" r="10" fill={Y} />
      </M>
    </Svg>
  ) },
  'buzzle-seasons': { tone: 'teal', art: (
    <Svg>
      <g transform="translate(-26 14) scale(.8)">
        <ellipse className="ft-o" cx="74" cy="88" rx="22" ry="26" fill={O} /><ellipse className="ft-o" cx="126" cy="88" rx="22" ry="26" fill={O} /><ellipse className="ft-o" cx="100" cy="88" rx="24" ry="29" fill="#F58A3C" />
        <path d="M100 60 q-2 -13 9 -18" stroke={INK} strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M84 84 l8 -10 l7 10z M103 84 l8 -10 l7 10z M83 95 q18 16 36 0 q-18 7 -36 0z" fill={INK} />
      </g>
      <Box x={116} y={22} w={66} h={86} r={6} f={R} /><Txt x={149} y={76} s={32} f="#fff">24</Txt><circle cx="172" cy="96" r="4" fill={Y} />
      {[[108, 20, 0], [128, 40, 1.6], [170, 34, 0.8], [190, 14, 2.4]].map(([x, y, d]) => <At key={x} x={x} y={y}><M k="go" t={3.2} d={-d} y={78}><circle r="5.5" fill="#fff" stroke={INK} strokeWidth="1.5" /></M></At>)}
    </Svg>
  ) },
  'buzzle-cocoa': { art: (
    <Svg>
      {([[26, [CREAM, BROWN]], [112, [BROWN, CREAM]]] as const).map(([x, layers]) => (
        <g key={x}>
          {[...layers].reverse().map((c, i) => <rect key={i} x={x + 2} y={i ? 64 : 88} width="46" height="24" rx={i ? 0 : 5} fill={c} />)}
          <path className="ft-line" d={`M${x + 50} 52 h8 q10 0 10 10 v20 q0 10 -10 10 h-8`} />
        </g>
      ))}
      <M k="land" t={4.5} x={-86}><rect x="114" y="40" width="46" height="24" fill={BROWN} /></M>
      <path className="ft-line" d="M26 26 V104 q0 9 9 9 h32 q9 0 9 -9 V26 M112 26 V104 q0 9 9 9 h32 q9 0 9 -9 V26" />
      <Line d="M58 22 Q94 -4 130 22 m-1 -10 l1 10 l-10 0" />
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
  'buzzle-save': { art: (
    <Svg>
      <Box x={16} y={18} w={72} h={94} r={9} f="#E4E0D8" />{[30, 56, 82].map((y) => <Box key={y} x={26} y={y} w={52} h={20} r={4} f={Y} />)}
      <rect className="ft-line" x="112" y="18" width="72" height="94" rx="9" strokeDasharray="7 7" />{[30, 56, 82].map((y, i) => <M key={y} k="land" t={6} d={i * 0.6} y={-16}><Box x={122} y={y} w={52} h={20} r={4} f={O} /></M>)}
      <At x={180} y={22}><M k="pop" t={6} d={2}><Dot r={16} f="#2FA36B" /><Tick x={-1} y={1} s={1.1} c="#fff" /></M></At>
    </Svg>
  ) },
} satisfies Record<string, Tile>
