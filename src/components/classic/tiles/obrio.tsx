import { At, Big, Box, CARD, Dot, Draw, INK, Line, M, MINT, O, R, Svg, T, Thin, Y, type Tile } from './kit'

const COL = [R, O, Y, MINT]
/** Which row × column cells have people in them. */
const FILLED = ['1101', '1011', '0110', '1110']

export const obrio = {
  'obrio-matrix': { art: (
    <Big>
      {COL.map((f, c) => <g key={f}><rect x={196 + c * 108} y="28" width="96" height="30" rx="8" fill="#F7F5F0" /><path d={`M${214 + c * 108} 43 h${[58, 40, 52, 34][c]}`} stroke={INK} strokeWidth="6" strokeLinecap="round" /></g>)}
      {FILLED.map((row, r) => (
        <g key={r}>
          <rect x="52" y={74 + r * 60} width="128" height="48" rx="8" fill={COL[r]} /><path d={`M68 ${98 + r * 60} h${[78, 54, 88, 64][r]}`} stroke={INK} strokeWidth="7" strokeLinecap="round" />
          {COL.map((f, c) => (
            <g key={c}>
              <rect className="ft-o" x={196 + c * 108} y={74 + r * 60} width="96" height="48" rx="8" fill="#2B2925" />
              {row[c] === '1' && [0, 1, 2].slice(0, 2 + ((r + c) % 2)).map((p) => <circle key={p} cx={222 + c * 108 + p * 22} cy={98 + r * 60} r="13" fill={COL[r]} stroke="#2B2925" strokeWidth="3" />)}
            </g>
          ))}
        </g>
      ))}
      {/* a function and a stream cross on the people who do both */}
      <M k="move" t={7} y={120}><rect x="46" y="128" width="582" height="60" rx="11" fill="none" stroke="#fff" strokeWidth="5" /></M>
      <M k="move" t={7} x={-216}><rect x="406" y="22" width="108" height="292" rx="11" fill="none" stroke="#fff" strokeWidth="5" /></M>
    </Big>
  ) },
  'obrio-org': { art: (
    <Svg>
      <Draw d="M100 38 V60 H36 V84" t={5} /><Draw d="M100 38 V84" t={5} /><Draw d="M100 38 V60 H164 V84" t={5} />
      <Box x={74} y={12} w={52} h={28} r={7} f={R} /><Box x={12} y={84} w={48} h={28} r={7} f={Y} /><Box x={76} y={84} w={48} h={28} r={7} f={O} /><Box x={140} y={84} w={48} h={28} r={7} f={T} />
    </Svg>
  ) },
  'obrio-directory': { tone: 'yellow', art: (
    <Svg>
      <Box x={24} y={12} w={152} h={30} r={15} /><circle className="ft-line" cx="44" cy="26" r="6.5" /><Line d="M49 31 l5 5" /><M k="growx" t={5}><path d="M66 27 h56" stroke={INK} strokeWidth="6" strokeLinecap="round" /></M>
      {[0, 1].map((i) => <M key={i} k="land" t={5} d={0.6 + i * 0.3} y={12}><Box x={24} y={52 + i * 35} w={152} h={28} r={7} /><circle cx="42" cy={66 + i * 35} r="8.5" fill={[R, T][i]} /><Thin d={`M60 ${66 + i * 35} h${[72, 54][i]}`} /></M>)}
    </Svg>
  ) },
  'obrio-filters': { art: (
    <Svg>
      {[0, 1, 2].map((i) => <g key={i}><Box x={10 + i * 62} y={14} w={56} h={28} r={14} f={i === 1 ? O : CARD} /><path d={`M${24 + i * 62} 28 h28`} stroke={INK} strokeWidth="5" strokeLinecap="round" /></g>)}
      {Array.from({ length: 8 }, (_, i) => {
        const hit = [1, 4, 6].includes(i), dot = <Dot x={31 + (i % 4) * 46} y={70 + Math.floor(i / 4) * 34} r={13} f={hit ? O : '#CFCAC1'} />
        return hit ? <g key={i}>{dot}</g> : <M key={i} k="fade" t={5}>{dot}</M>
      })}
    </Svg>
  ) },
  'obrio-glossary': { tone: 'orange', art: (
    <Svg>
      <path className="ft-o" d="M100 28 q-32 -16 -74 -8 v84 q42 -8 74 8z" fill="#F7F5F0" /><path className="ft-o" d="M100 28 q32 -16 74 -8 v84 q-42 -8 -74 8z" fill="#fff" />
      <Thin d="M42 46 q22 -2 42 5 M42 62 q22 -2 42 5 M42 78 q14 -1 28 2" /><M k="growx" t={4}><path d="M116 52 q20 -7 42 -5" stroke={R} strokeWidth="9" fill="none" strokeLinecap="round" /></M><Thin d="M116 70 q20 -7 42 -5 M116 86 q14 -5 26 -5" />
    </Svg>
  ) },
  'obrio-sso': { tone: 'teal', art: (
    <Svg>
      <path className="ft-line" style={{ strokeWidth: 9 }} d="M76 58 V42 a24 24 0 0 1 48 0 V58" /><Box x={58} y={56} w={84} h={60} r={10} f={Y} />
      <circle cx="100" cy="80" r="9" fill={INK} /><path d="M100 80 V98" stroke={INK} strokeWidth="8" strokeLinecap="round" />
    </Svg>
  ) },
} satisfies Record<string, Tile>
