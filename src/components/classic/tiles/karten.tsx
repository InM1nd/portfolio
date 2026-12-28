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
      <path d="M226 210 H140 m15 -15 l-15 15 l15 15" stroke={R} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M454 210 H540 m-15 -15 l15 15 l-15 15" stroke={GREEN} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M340 128 V64 m-15 15 l15 -15 l15 15" stroke={Y} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g className="ft-tag">
        <text x="74" y="204" textAnchor="middle">Forgot</text><text x="74" y="232" textAnchor="middle" style={{ fill: R }}>today</text>
        <text x="606" y="204" textAnchor="middle">Got it</text><text x="606" y="232" textAnchor="middle" style={{ fill: GREEN }}>later</text>
        <text x="340" y="40" textAnchor="middle">Hard: <tspan style={{ fill: Y }}>soon</tspan></text>
      </g>
      <At x={350} y={216} r={7} s={0.72}><Card c={DAS} /></At>
      {/* a forgotten card goes back into the pile, the other two leave it */}
      <At x={340} y={210}><M k="move" t={7.5} x={-176}><g transform="scale(.72)"><Card c={DIE} /></g></M></At>
      <At x={332} y={214} r={-5} s={0.72}><Card c={DER} /></At>
      <At x={340} y={210}><M k="go" t={7.5} d={-5} y={-86}><g transform="scale(.72)"><Card c={DER} /></g></M></At>
      <At x={340} y={210}><M k="go" t={7.5} d={-2.5} x={176}><g transform="scale(.72)"><Card c={DAS} /></g></M></At>
    </Big>
  ) },
  'karten-austrian': { art: (
    <Svg>
      <At x={38} y={38} s={0.68}>
        <Dot r={34} f={R} />
        <path className="ft-o" d="M0 -26 l-20 -8 l13 -3 l-4 -12 l11 7 l11 -7 l-4 12 l13 3z" fill={T} />
      </At>
      <Box x={76} y={20} w={112} h={34} r={9} f="#CFCAC1" /><Txt x={132} y={44} s={20}>Tomate</Txt>
      <M k="land" t={5} y={-34}>
        <Box x={10} y={70} w={180} h={46} r={11} f="#fff" />
        <rect x="20" y="82" width="26" height="8" fill={R} /><rect x="20" y="98" width="26" height="8" fill={R} /><rect className="ft-line" x="20" y="82" width="26" height="24" style={{ strokeWidth: 2 }} />
        <Txt x={117} y={101} s={19}>Paradeiser</Txt>
      </M>
    </Svg>
  ) },
  'karten-articles': { tone: 'yellow', art: (
    <Svg>
      {([[58, 91, 'der', DER, -24, 0], [100, 40, 'die', DIE, 0, -10], [142, 91, 'das', DAS, 24, 0]] as const).map(([x, y, w, c, dx, dy], i) => (
        <At key={w} x={x} y={y}><M k="move" t={5.4} d={i * 1.8} x={dx} y={dy}><Box x={-28} y={-25} w={56} h={50} r={13} f={c} /><Txt x={0} y={8} s={23} f="#fff">{w}</Txt></M></At>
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
  'karten-situations': { tone: 'orange', art: (
    <Svg>
      {[36, 100, 164].map((x, i) => (
        <At key={x} x={x} y={14}><M k="pop" t={6} d={i * 0.8}><path className="ft-o" d="M-22 0 h44 q5 0 5 5 v22 q0 5 -5 5 h-16 l-6 9 l-6 -9 h-16 q-5 0 -5 -5 v-22 q0 -5 5 -5z" fill="#fff" /><path d="M-15 11 h30 M-15 21 h18" stroke={INK} strokeWidth="4" strokeLinecap="round" /></M></At>
      ))}
      <path className="ft-o" d="M12 82 L36 66 L60 82z M12 108 h48 v8 h-48z M17 85 h8 v20 h-8z M32 85 h8 v20 h-8z M47 85 h8 v20 h-8z" fill="#F7F5F0" />
      <Box x={77} y={70} w={46} h={46} r={9} f="#fff" /><path d="M100 80 v26 M87 93 h26" stroke={R} strokeWidth="9" strokeLinecap="round" />
      <path className="ft-line" style={{ strokeWidth: 7 }} d="M161 93 H188 M180 93 v10 M188 93 v13" /><circle cx="151" cy="93" r="11" fill="none" stroke={INK} strokeWidth="7" />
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
      <path className="mo mo-draw" pathLength={1} d="M72 21 A44 44 0 1 1 71.9 21" fill="none" stroke={O} strokeWidth="13" strokeLinecap="round" style={{ '--t': '5s' } as React.CSSProperties} />
      <path className="ft-line mo mo-draw" pathLength={1} d="M58 66 l10 12 l20 -24" style={{ strokeWidth: 6, '--t': '5s' } as React.CSSProperties} />
      <path d="M158 39 V91 M135.5 52 L180.5 78 M135.5 78 L180.5 52 M151 43 l7 7 l7 -7 M151 87 l7 -7 l7 7" stroke={T} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ) },
} satisfies Record<string, Tile>
