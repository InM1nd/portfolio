import { At, Big, Box, Dot, INK, Line, M, MINT, O, R, Svg, T, Thin, Tick, Txt, Wires, Y, type Tile } from './kit'

const House = ({ f }: { f: string }) => <><path className="ft-o" d="M-24 -4 L0 -26 L24 -4 V24 H-24z" fill={f} /><path d="M-6 24 V8 h12 v16" className="ft-line" /></>
const SRC = [R, O, Y, MINT, '#8FB7E8', '#F7F5F0']

export const appscanner = {
  'appscanner-sources': { art: (
    <Big>
      <Wires of={SRC.map((c, i) => [c, `M150 ${40 + i * 50} H196 C250 ${40 + i * 50} 230 ${140 + i * 10} 296 ${140 + i * 10}`] as [string, string])} />
      {SRC.map((f, i) => <At key={f} x={58} y={22 + i * 50}><rect className="ft-o" width="92" height="36" rx="7" fill="#2B2925" /><path d="M12 19 l10 -9 l10 9 v9 h-20z" fill={f} /><path d="M42 18 h36" stroke="#F7F5F0" strokeWidth="4.5" strokeLinecap="round" opacity=".6" /></At>)}
      <At x={298} y={66}>
        <rect x="18" y="18" width="150" height="192" rx="12" fill="#57534C" />
        <M k="move" t={5} x={-9} y={-9}><rect x="9" y="9" width="150" height="192" rx="12" fill="#8b867d" /></M>
        <rect width="150" height="192" rx="12" fill="#F7F5F0" />
        <rect x="12" y="12" width="126" height="76" rx="7" fill={T} />
        <path d="M49 74 v-24 l26 -22 l26 22 v24z" fill={Y} /><rect x="68" y="54" width="14" height="20" fill={INK} />
        <path d="M14 108 h84 M14 126 h56" stroke={INK} strokeWidth="6" strokeLinecap="round" opacity=".5" />
        <rect x="14" y="148" width="122" height="26" rx="13" fill={O} />
      </At>
      <Line d="M482 165 h44 m-10 -10 l10 10 l-10 10" />
      <At x={584} y={165}><M k="pulse" t={3}><circle r="38" fill="#2FA36B" /></M><Tick x={-3} y={2} s={2.3} c="#fff" /></At>
    </Big>
  ) },
  'appscanner-cost': { tone: 'yellow', art: (
    <Svg>
      <Box x={26} y={16} w={148} h={28} r={7} f="#2FA36B" /><Tick x={46} y={31} c="#fff" /><path d="M66 30 h88" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <Box x={26} y={51} w={148} h={28} r={7} f={O} /><Txt x={46} y={73} s={24}>~</Txt><path d="M66 65 h64" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <M k="fade" t={3}><rect className="ft-line" x="26" y="86" width="148" height="28" rx="7" strokeDasharray="7 7" /></M><Txt x={46} y={108} s={22}>?</Txt>
    </Svg>
  ) },
  'appscanner-score': { art: (
    <Svg>
      {[84, 60, 72, 40, 78, 30, 54, 66].map((h, i) => <g key={i}><rect x={16 + i * 22} y="22" width="15" height="90" rx="4" fill="#DAD5CC" /><M k="growy" t={5} d={i * 0.12}><rect x={16 + i * 22} y={112 - h} width="15" height={h} rx="4" fill={[R, O, Y, T][i % 4]} /></M></g>)}
      <Line d="M10 114 H190" />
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
      {[R, Y, T, O].map((f, i) => <At key={f} x={30 + i * 46.6} y={50}><M k="move" t={4} d={i * 0.3} y={-10}><g transform="scale(.78)"><House f={f} /></g></M><Thin d="M-15 40 h30 M-15 52 h20" /></At>)}
    </Svg>
  ) },
  'appscanner-alerts': { tone: 'orange', art: (
    <Svg>
      <At x={92} y={68}><M k="move" t={3.6} x={12} y={-10}><path className="ft-o" d="M-48 4 L52 -38 L30 46 L0 22 L-14 42 L-18 14z" fill="#3BA3DB" /><path className="ft-line" d="M52 -38 L-18 14 M52 -38 L0 22" /></M></At>
      <At x={156} y={96}><M k="pulse" t={1.8}><Dot r={16} f={R} /></M></At>
    </Svg>
  ) },
} satisfies Record<string, Tile>
