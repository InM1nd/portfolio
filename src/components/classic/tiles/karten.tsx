import { Arrow, At, Big, Box, Cross, Dot, Draw, INK, Line, M, O, Phone, R, Svg, T, Thin, Tick, Txt, Y, type Tile } from './kit'

// article colours are the app's own
const DER = '#3E63DD', DIE = '#E03E6F', DAS = '#2F9E6A'
const GREEN = '#2FA36B'

const Card = ({ c }: { c: string }) => (
  <>
    <rect x="-62" y="-80" width="124" height="160" rx="16" fill="#F7F5F0" stroke={INK} strokeWidth="2.5" />
    <circle cx="-38" cy="-52" r="8" fill={c} />
    <path d="M-20 -52 H34" stroke={INK} strokeWidth="9" strokeLinecap="round" />
    <path d="M-42 -14 H42 M-42 6 H24" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity=".28" />
    <rect x="-44" y="38" width="88" height="22" rx="11" fill={c} />
  </>
)

export const karten = {
  'karten-day': { art: (
    <Big>
      <path d="M232 190 H132 m16 -16 l-16 16 l16 16" stroke={R} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M448 190 H548 m-16 -16 l16 16 l-16 16" stroke={GREEN} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M340 92 V28 m-15 15 l15 -15 l15 15" stroke={Y} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g className="ft-tag">
        <text x="70" y="198" textAnchor="middle">Forgot</text>
        <text x="610" y="198" textAnchor="middle">Got it</text>
        <text x="410" y="48" textAnchor="middle">Hard</text>
      </g>
      <At x={352} y={206} r={7}><Card c={DAS} /></At>
      <At x={330} y={204} r={-5}><Card c={DER} /></At>
      <At x={340} y={200}><M k="go" t={6} d={-4} x={0} y={-150}><Card c={DER} /></M></At>
      <At x={340} y={200}><M k="go" t={6} d={-2} x={230} y={10}><Card c={DAS} /></M></At>
      <At x={340} y={200}><M k="go" t={6} x={-230} y={10}><Card c={DIE} /></M></At>
    </Big>
  ) },
  'karten-austrian': { art: (
    <Svg>
      <At x={56} y={70}>
        <Dot r={34} f={R} />
        <path className="ft-o" d="M0 -26 l-20 -8 l13 -3 l-4 -12 l11 7 l11 -7 l-4 12 l13 3z" fill={T} />
        <path d="M-20 -4 q2 -10 10 -14" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
      </At>
      <M k="rock" t={4} o="0% 100%">
        <path className="ft-line" d="M122 24 V112" />
        <rect x="122" y="28" width="58" height="15" fill={R} /><rect x="122" y="43" width="58" height="15" fill="#fff" /><rect x="122" y="58" width="58" height="15" fill={R} />
        <rect className="ft-line" x="122" y="28" width="58" height="45" />
      </M>
    </Svg>
  ) },
  'karten-articles': { tone: 'yellow', art: (
    <Svg>
      {([[36, 'der', DER, 0], [100, 'die', DIE, 0.4], [164, 'das', DAS, 0.8]] as const).map(([x, w, c, d]) => (
        <At key={w} x={x} y={65}><M k="move" t={2.4} d={d} y={-14}><Box x={-28} y={-25} w={56} h={50} r={13} f={c} /><Txt x={0} y={8} s={23} f="#fff">{w}</Txt></M></At>
      ))}
    </Svg>
  ) },
  'karten-listening': { art: (
    <Svg>
      <path className="ft-o" d="M34 50 h20 l28 -24 v78 l-28 -24 h-20z" fill={O} />
      {[[100, 18], [116, 32], [132, 46]].map(([x, h], i) => (
        <M key={x} k="fade" t={1.8} d={i * 0.25}><path d={`M${x} ${65 - h} Q${x + h * 0.7} 65 ${x} ${65 + h}`} stroke={[R, O, T][i]} strokeWidth="7" fill="none" strokeLinecap="round" /></M>
      ))}
    </Svg>
  ) },
  'karten-speed': { tone: 'orange', art: (
    <Svg>
      <Box x={90} y={6} w={20} h={13} r={3} f={INK} /><Line d="M140 30 l9 -9" />
      <Dot x={100} y={70} r={48} f="#F7F5F0" />
      <path d="M100 32 v7 M100 101 v7 M62 70 h7 M131 70 h7" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <g className="mo mo-spin" style={{ transformBox: 'view-box', transformOrigin: '100px 70px', '--t': '2.5s' } as React.CSSProperties}>
        <path d="M100 70 V42" stroke={R} strokeWidth="6" strokeLinecap="round" />
      </g>
      <circle cx="100" cy="70" r="6" fill={INK} />
    </Svg>
  ) },
  'karten-typing': { art: (
    <Svg>
      <Box x={10} y={38} w={66} h={56} r={10} /><Txt x={43} y={75} s={30}>ae</Txt>
      <Arrow x={87} y={66} />
      <M k="pulse" t={2.4}><Box x={126} y={38} w={64} h={56} r={10} f={GREEN} /><Txt x={158} y={76} s={34} f="#fff">ä</Txt></M>
    </Svg>
  ) },
  'karten-own': { art: (
    <Svg>
      <At x={76} y={70} r={-9}><Box x={-34} y={-42} w={68} h={84} r={10} f={T} /></At>
      <At x={96} y={68}><Box x={-34} y={-44} w={68} h={88} r={10} /><Thin d="M-20 -22 h40 M-20 -6 h28 M-20 10 h36" /></At>
      <At x={140} y={92}><M k="pulse" t={2}><Dot r={20} f={O} /><path d="M-9 0 h18 M0 -9 v18" stroke={INK} strokeWidth="5" strokeLinecap="round" /></M></At>
    </Svg>
  ) },
  'karten-widget': { tone: 'teal', art: (
    <Svg>
      <Phone x={62} y={6} w={76} h={118}>
        <M k="land" t={6} y={-12}><Box x={9} y={14} w={58} h={42} r={8} f="#fff" /><circle cx="20" cy="28" r="4.5" fill={DER} /><path d="M30 28 h26" stroke={INK} strokeWidth="5" strokeLinecap="round" /><path d="M17 43 h34" stroke={INK} strokeWidth="3.5" strokeLinecap="round" opacity=".35" /></M>
        {[R, O, Y, T, INK, DAS].map((c, i) => <rect key={i} x={11 + (i % 3) * 19} y={66 + Math.floor(i / 3) * 20} width="15" height="15" rx="4" fill={c} />)}
      </Phone>
    </Svg>
  ) },
  'karten-goal': { art: (
    <Svg>
      <circle cx="72" cy="65" r="44" fill="none" stroke="#CFCAC1" strokeWidth="13" />
      <path className="mo mo-draw" pathLength={1} d="M72 21 A44 44 0 1 1 28 65" fill="none" stroke={O} strokeWidth="13" strokeLinecap="round" style={{ '--t': '5s' } as React.CSSProperties} />
      <Tick x={71} y={66} s={1.8} />
      <At x={158} y={65}><M k="spin" t={14}><path d="M0 -26 V26 M-22.5 -13 L22.5 13 M-22.5 13 L22.5 -13 M-7 -22 l7 7 l7 -7 M-7 22 l7 -7 l7 7" stroke={T} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></M></At>
    </Svg>
  ) },
} satisfies Record<string, Tile>
