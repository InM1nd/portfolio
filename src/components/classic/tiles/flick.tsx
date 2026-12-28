import { Arrow, At, Big, Box, Dot, INK, Line, M, MINT, Monitor, O, Phone, R, Svg, T, Thin, Txt, Wires, Y, type Tile } from './kit'

export const flick = {
  'flick-modes': { art: (
    <Big>
      <Wires of={[[O, 'M206 160 H330']]} />
      <Phone x={84} y={42} w={120} h={226}>
        <rect x="16" y="34" width="88" height="66" rx="12" fill={O} />
        <path d="M50 52 l24 15 l-24 15z" fill={INK} />
        <rect x="16" y="112" width="88" height="66" rx="12" fill="#1A1A1A" stroke={MINT} strokeWidth="2.5" />
        <path d="M46 134 l12 11 l-12 11 M64 156 h14" stroke={MINT} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* the ring and the Linux block share one clock: Work puts Linux into memory, Play takes it out */}
        <M k="move" t={8} y={78}><rect x="11" y="29" width="98" height="76" rx="16" fill="none" stroke="#fff" strokeWidth="5" /></M>
      </Phone>
      <Monitor x={332} y={48} w={280} h={190}>
        <rect x="24" y="82" width="95" height="54" rx="10" fill="#6b6b6b" />
        <rect x="119" y="82" width="137" height="54" rx="10" fill={MINT} />
        <M k="move" t={8} y={66}><rect x="119" y="16" width="62" height="54" rx="4" fill={R} /><text x="150" y="49" textAnchor="middle" style={{ fill: '#fff', font: '700 17px var(--f-mono), monospace' }}>Linux</text></M>
        <g className="ft-tag"><text x="24" y="70">Memory</text><text x="24" y="168" style={{ fill: MINT }}>Free: 11.5–19 GB</text></g>
      </Monitor>
      <g className="ft-tag"><text x="144" y="302" textAnchor="middle">Phone</text><text x="472" y="302" textAnchor="middle">Home PC</text></g>
    </Big>
  ) },
  'flick-wake': { tone: 'yellow', art: (
    <Svg>
      <Phone x={16} y={18} w={52} h={94}><At x={26} y={44}><circle r="15" fill={R} stroke={INK} strokeWidth="2.5" /><path d="M0 -8 V0" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></At></Phone>
      {[0, 1].map((i) => <M key={i} k="pop" t={5} d={i * 0.35}><path className="ft-line" style={{ strokeWidth: 5 }} d={`M${78 + i * 12} ${50 - i * 8} q${8 + i * 4} ${15 + i * 8} 0 ${30 + i * 16}`} /></M>)}
      <Monitor x={110} y={34} w={80} h={56}><rect width="80" height="56" rx="5" fill={INK} /><M k="pop" t={5} d={0.9}><rect width="80" height="56" rx="5" fill={T} /><circle cx="40" cy="28" r="12" fill={Y} /></M></Monitor>
    </Svg>
  ) },
  'flick-files': { art: (
    <Svg>
      <Phone x={16} y={18} w={52} h={94} />
      <Monitor x={106} y={30} w={84} h={60} />
      <At x={26} y={42}><M k="go" t={3.6} x={104} y={-4}><path className="ft-o" d="M0 0 h20 l12 12 v28 h-32z" fill={O} /><Line d="M20 0 v12 h12" /></M></At>
    </Svg>
  ) },
  'flick-games': { tone: 'orange', art: (
    <Svg>
      {[[8, 20, T], [8, 56, Y], [8, 92, R]].map(([x, y, f]) => <Box key={y} x={x as number} y={(y as number) - 8} w={38} h={30} r={4} f={f as string} />)}
      <Line d="M54 63 h18 m-7 -7 l7 7 l-7 7" />
      <Monitor x={84} y={18} w={106} h={78}><rect width="106" height="78" rx="5" fill={INK} /></Monitor>
      <M k="land" t={5} x={-104} y={6}><Box x={104} y={32} w={66} h={50} r={5} f={Y} /><path d="M130 45 l16 12 l-16 12z" fill={INK} /></M>
    </Svg>
  ) },
  'flick-sound': { art: (
    <Svg>
      <path className="ft-o" d="M20 50 h16 l22 -18 v62 l-22 -18 h-16z" fill={T} />
      <path d="M78 63 H182" stroke="#CFCAC1" strokeWidth="11" strokeLinecap="round" /><path d="M78 63 H122" stroke={O} strokeWidth="11" strokeLinecap="round" />
      <M k="move" t={4} x={44}><path d="M82 63 H126" stroke={O} strokeWidth="11" strokeLinecap="round" /><Dot x={126} y={63} r={14} f="#fff" /></M>
    </Svg>
  ) },
  'flick-hardware': { tone: 'teal', art: (
    <Svg>
      <path d="M40 100 A60 60 0 0 1 160 100z" fill="#F7F5F0" stroke={INK} strokeWidth="2.5" />
      <path d="M52 98 A48 48 0 0 1 82 54" stroke="#2FA36B" strokeWidth="11" fill="none" /><path d="M85 53 A48 48 0 0 1 124 57" stroke={Y} strokeWidth="11" fill="none" /><path d="M127 59 A48 48 0 0 1 148 98" stroke={R} strokeWidth="11" fill="none" />
      <path d="M100 98 L84 64" stroke={INK} strokeWidth="6" strokeLinecap="round" /><circle cx="100" cy="98" r="9" fill={INK} />
    </Svg>
  ) },
  'flick-alerts': { art: (
    <Svg>
      <Phone x={70} y={8} w={62} h={114} />
      <M k="land" t={4.5} y={-22}><Box x={40} y={26} w={122} h={36} r={10} f={Y} /><circle cx="60" cy="44" r="9" fill={INK} /><path d="M78 39 h66 M78 50 h40" stroke={INK} strokeWidth="4.5" strokeLinecap="round" /></M>
    </Svg>
  ) },
  'flick-schedule': { art: (
    <Svg>
      <At x={46} y={62}><M k="fade" t={6}><path className="ft-o" d="M14 -30 a32 32 0 1 0 16 44 a27 27 0 0 1 -16 -44z" fill={T} /></M></At>
      <Arrow x={82} y={64} />
      <At x={160} y={64}><M k="fade" t={6} d={-3}>{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M0 -26 V-35" stroke={O} strokeWidth="6" strokeLinecap="round" transform={`rotate(${a})`} />)}<Dot r={18} f={Y} /></M></At>
    </Svg>
  ) },
  'flick-guard': { art: (
    <Svg>
      {[[14, R], [52, O], [90, T]].map(([y, f], i) => <M key={i} k="go" t={6} d={i * 0.4 - 1} x={26}><Box x={12} y={y as number} w={70} h={28} r={7} f={f as string} /><circle cx="28" cy={(y as number) + 14} r="5.5" fill="#fff" /><path d={`M42 ${(y as number) + 14} h26`} stroke="#fff" strokeWidth="5" strokeLinecap="round" /></M>)}
      <Line d="M94 65 h18 m-7 -7 l7 7 l-7 7" />
      <At x={160} y={66} s={0.9}><M k="fade" t={6} d={-1.9}><path className="ft-o" d="M14 -30 a32 32 0 1 0 16 44 a27 27 0 0 1 -16 -44z" fill={Y} /></M></At>
    </Svg>
  ) },
} satisfies Record<string, Tile>
