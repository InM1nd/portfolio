import { Arrow, At, Big, Box, Dot, INK, Line, M, MINT, Monitor, O, Phone, R, Svg, T, Thin, Txt, Wires, Y, type Tile } from './kit'

export const flick = {
  'flick-modes': { art: (
    <Big>
      <Wires of={[[O, 'M206 150 H330'], [MINT, 'M330 176 H206']]} />
      <Phone x={84} y={42} w={120} h={226}>
        <rect x="16" y="34" width="88" height="66" rx="12" fill={O} />
        <path d="M50 52 l24 15 l-24 15z" fill={INK} />
        <rect x="16" y="112" width="88" height="66" rx="12" fill="#1A1A1A" stroke={MINT} strokeWidth="2.5" />
        <path d="M46 134 l12 11 l-12 11 M64 156 h14" stroke={MINT} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <At x={60} y={67}><M k="pulse" t={3}><circle r="28" fill="none" stroke="#fff" strokeWidth="4" /></M></At>
      </Phone>
      <Monitor x={332} y={48} w={280} h={190}>
        <rect x="24" y="66" width="232" height="58" rx="10" fill="#1A1A1A" />
        <rect x="24" y="66" width="95" height="58" rx="10" fill="#6b6b6b" />
        <rect x="119" y="66" width="137" height="58" rx="10" fill={MINT} />
        <g className="mo mo-fade" style={{ '--t': '7s' } as React.CSSProperties}><rect x="119" y="66" width="54" height="58" fill={R} /></g>
        <g className="ft-tag"><text x="24" y="44">Memory</text><text x="24" y="162" style={{ fill: MINT }}>Free: 11.5–19 GB</text></g>
      </Monitor>
      <g className="ft-tag"><text x="144" y="302" textAnchor="middle">Phone</text><text x="472" y="302" textAnchor="middle">Home PC</text></g>
    </Big>
  ) },
  'flick-wake': { tone: 'yellow', art: (
    <Svg>
      <Phone x={16} y={18} w={52} h={94}><At x={26} y={44}><M k="pulse" t={2}><circle r="15" fill={R} stroke={INK} strokeWidth="2.5" /></M><path d="M0 -8 V0" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></At></Phone>
      {[0, 1].map((i) => <M key={i} k="fade" t={1.6} d={i * 0.3}><path className="ft-line" style={{ strokeWidth: 5 }} d={`M${78 + i * 12} ${50 - i * 8} q${8 + i * 4} ${15 + i * 8} 0 ${30 + i * 16}`} /></M>)}
      <Monitor x={110} y={34} w={80} h={56}><M k="fade" t={3.2}><rect width="80" height="56" rx="5" fill={T} /></M><circle cx="40" cy="28" r="12" fill={Y} /></Monitor>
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
      <M k="rock" t={2.4}>
        <path className="ft-o" d="M60 36 h80 q26 0 32 30 l7 28 q4 20 -13 20 q-10 0 -18 -12 l-10 -12 h-76 l-10 12 q-8 12 -18 12 q-17 0 -13 -20 l7 -28 q6 -30 32 -30z" fill="#F7F5F0" />
        <path d="M66 52 v24 M54 64 h24" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <circle cx="128" cy="72" r="7" fill={R} /><circle cx="146" cy="57" r="7" fill={T} />
      </M>
    </Svg>
  ) },
  'flick-sound': { art: (
    <Svg>
      <path className="ft-o" d="M20 50 h16 l22 -18 v62 l-22 -18 h-16z" fill={T} />
      <path d="M78 63 H182" stroke="#CFCAC1" strokeWidth="11" strokeLinecap="round" /><path d="M78 63 H122" stroke={O} strokeWidth="11" strokeLinecap="round" />
      <M k="move" t={4} x={44}><Dot x={126} y={63} r={14} f="#fff" /></M>
    </Svg>
  ) },
  'flick-hardware': { tone: 'teal', art: (
    <Svg>
      <path d="M40 100 A60 60 0 0 1 160 100z" fill="#F7F5F0" stroke={INK} strokeWidth="2.5" />
      <path d="M52 98 A48 48 0 0 1 82 54" stroke="#2FA36B" strokeWidth="11" fill="none" /><path d="M85 53 A48 48 0 0 1 124 57" stroke={Y} strokeWidth="11" fill="none" /><path d="M127 59 A48 48 0 0 1 148 98" stroke={R} strokeWidth="11" fill="none" />
      <M k="rock" t={3} o="50% 100%"><path d="M100 98 V60" stroke={INK} strokeWidth="6" strokeLinecap="round" /></M><circle cx="100" cy="98" r="9" fill={INK} />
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
      <At x={46} y={62}><M k="rock" t={5}><path className="ft-o" d="M14 -30 a32 32 0 1 0 16 44 a27 27 0 0 1 -16 -44z" fill={T} /></M></At>
      <Arrow x={86} y={64} />
      <At x={154} y={64}><M k="spin" t={16}>{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M0 -26 V-35" stroke={O} strokeWidth="6" strokeLinecap="round" transform={`rotate(${a})`} />)}</M><Dot r={18} f={Y} /></At>
    </Svg>
  ) },
  'flick-autostart': { art: (
    <Svg>
      {[[22, true, 0], [54, false, 0], [86, true, 1]].map(([y, on, d], i) => (
        <g key={i}>
          <rect className="ft-o" x="26" y={y as number} width="22" height="22" rx="6" fill={[R, Y, T][i]} /><Thin d={`M60 ${(y as number) + 11} h${[50, 36, 46][i]}`} />
          <rect className="ft-o" x="130" y={y as number} width="44" height="22" rx="11" fill={on ? '#2FA36B' : '#CFCAC1'} />
          {i === 1 ? <circle cx="141" cy={(y as number) + 11} r="7" fill="#fff" /> : <M k="move" t={6} d={(d as number) * 1.5} x={-22}><circle cx="163" cy={(y as number) + 11} r="7" fill="#fff" /></M>}
        </g>
      ))}
    </Svg>
  ) },
} satisfies Record<string, Tile>
