import { At, Big, Box, Dot, INK, Line, M, MINT, O, R, Svg, T, Thin, Tick, Txt, Wires, Y, type Tile } from './kit'

const House = ({ f }: { f: string }) => <><path className="ft-o" d="M-24 -4 L0 -26 L24 -4 V24 H-24z" fill={f} /><path d="M-6 24 V8 h12 v16" className="ft-line" /></>
const SRC = [R, O, Y, MINT, '#8FB7E8', '#F7F5F0']

export const appscanner = {
  'appscanner-sources': { art: (
    <Svg>
      {SRC.map((f, i) => <circle key={f} className="ft-o" cx={i % 2 ? 50 : 20} cy={28 + Math.floor(i / 2) * 37} r="12.5" fill={f} />)}
      <Line d="M70 65 h22 m-7 -7 l7 7 l-7 7" />
      <Box x={104} y={8} w={84} h={114} r={8} f="#E4E0D8" />
      {[0, 1, 2, 3].map((i) => <M key={i} k="land" t={6} d={i * 0.4} x={-44}><Box x={112} y={16 + i * 26} w={68} h={20} r={4} /><circle cx="123" cy={26 + i * 26} r="5" fill={SRC[i]} /><Thin d={`M134 ${26 + i * 26} h${[36, 28, 38, 24][i]}`} /></M>)}
    </Svg>
  ) },
  'appscanner-cost': { art: (
    <Big>
      <At x={58} y={50}>
        <rect width="190" height="230" rx="14" fill="#F7F5F0" /><rect x="14" y="14" width="162" height="104" rx="8" fill={T} />
        <path d="M58 104 v-36 l37 -32 l37 32 v36z" fill={Y} /><rect x="85" y="74" width="20" height="30" fill={INK} />
        <path d="M18 146 h112 M18 168 h78" stroke={INK} strokeWidth="7" strokeLinecap="round" opacity=".5" /><rect x="16" y="190" width="92" height="22" rx="11" fill={O} />
      </At>
      <Line d="M264 165 h30 m-10 -10 l10 10 l-10 10" />
      <rect x="314" y="34" width="312" height="50" rx="10" fill="#2FA36B" /><Tick x={342} y={61} s={1.6} c="#fff" />
      <rect x="314" y="98" width="312" height="50" rx="10" fill={O} />
      <rect className="ft-line" x="314" y="162" width="312" height="50" rx="10" strokeDasharray="9 9" />
      <g className="ft-tag"><text x="372" y="66">Confirmed</text><text x="372" y="130" style={{ fill: INK }}>Likely</text><text x="372" y="194">Unknown</text><text x="336" y="131" style={{ fill: INK }}>~</text><text x="336" y="194">?</text><text x="314" y="250">Monthly total</text></g>
      <M k="growx" t={6}><rect x="314" y="264" width="160" height="28" rx="6" fill="#2FA36B" /></M>
      <M k="growx" t={6} d={0.9}><rect x="478" y="264" width="84" height="28" rx="6" fill={O} /></M>
      <rect className="ft-line" x="567" y="265" width="58" height="26" rx="6" strokeDasharray="7 7" />
    </Big>
  ) },
  'appscanner-score': { art: (
    <Svg>
      {/* column heights are the real weights: budget and commute 25, down to 5 */}
      {[25, 25, 15, 10, 8, 7, 5, 5].map((max, i) => {
        const h = max * 3.8, x = 14 + i * 22
        return i === 1
          ? <g key={i}><rect className="ft-line" x={x} y={112 - h} width="16" height={h} rx="4" strokeDasharray="6 6" /><Txt x={x + 8} y={71} s={14}>?</Txt></g>
          : <g key={i}><rect x={x} y={112 - h} width="16" height={h} rx="4" fill="#CFCAC1" /><M k="growy" t={5} d={i * 0.12}><rect x={x} y={112 - h * [0.8, 0, 0.9, 0.6, 1, 0.7, 1, 0.8][i]} width="16" height={h * [0.8, 0, 0.9, 0.6, 1, 0.7, 1, 0.8][i]} rx="4" fill={O} /></M></g>
      })}
      <Line d="M8 114 H192" />
    </Svg>
  ) },
  'appscanner-quote': { tone: 'teal', art: (
    <Svg>
      <Box x={22} y={12} w={92} h={106} r={7} /><Thin d="M36 32 h62 M36 46 h48 M36 88 h60 M36 102 h36" />
      <M k="growx" t={4.5}><rect x="33" y="56" width="68" height="20" rx="4" fill={Y} /></M><path d="M39 66 h54" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M116 66 H136" className="ft-line" style={{ stroke: '#fff' }} />
      <Box x={138} y={44} w={48} h={44} r={9} f={O} /><path d="M151 74 q-3 -2 -3 -9 q0 -9 9 -11 M167 74 q-3 -2 -3 -9 q0 -9 9 -11" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
    </Svg>
  ) },
  'appscanner-compare': { art: (
    <Svg>
      {[R, Y, T, O].map((f, i) => <At key={f} x={30 + i * 46.6} y={34}><g transform="scale(.74)"><House f={f} /></g></At>)}
      {[78, 106].map((y) => [0, 1, 2, 3].map((i) => <Thin key={`${y}${i}`} d={`M${18 + i * 46.6} ${y} h24`} />))}
      {[[1, 78, 0], [3, 106, 0.7]].map(([i, y, d]) => <M key={y} k="pop" t={5} d={d}><Box x={12 + i * 46.6} y={y - 11} w={36} h={22} r={11} f="#2FA36B" /><Tick x={30 + i * 46.6 - 1} y={y + 1} s={0.8} c="#fff" /></M>)}
    </Svg>
  ) },
  'appscanner-alerts': { tone: 'orange', art: (
    <Svg>
      <At x={96} y={68}><M k="land" t={4.5} x={-36} y={12}><path className="ft-o" d="M-48 4 L52 -38 L30 46 L0 22 L-14 42 L-18 14z" fill="#3BA3DB" /><path className="ft-line" d="M52 -38 L-18 14 M52 -38 L0 22" /></M></At>
      <At x={160} y={96}><Dot r={17} f={R} /><Txt x={0} y={8} s={22} f="#fff">1</Txt></At>
    </Svg>
  ) },
} satisfies Record<string, Tile>
