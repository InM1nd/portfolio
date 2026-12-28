import { At, Box, INK, Key, Laptop, M, MINT, Monitor, O, R, Svg, T, Wires, Y, type Tile } from './kit'

export const deskbeam = {
  // four streams to the PC, two to the TV: exactly what each of them gets
  'deskbeam-map': { art: (
    <>
      <Svg w={680} h={330}>
        {/* a share runs with one device at a time, so the two routes take turns; mouse and keys come back to the Mac */}
        <M k="fade" t={9}>
          <Wires of={[[R, 'M246 128 H320 Q352 128 352 104 V96 Q352 62 386 62 H452'], [O, 'M246 144 H326 Q368 144 368 110 V100 Q368 78 390 78 H452'],
            [Y, 'M452 94 H398 Q384 94 384 108 V118 Q384 160 332 160 H246'], [MINT, 'M246 176 H338 Q400 176 400 126 V120 Q400 110 410 110 H452']]} />
        </M>
        <M k="fade" t={9} d={-4.5}>
          <Wires of={[[R, 'M246 200 H338 Q368 200 368 230 V238 Q368 262 392 262 H440'], [O, 'M246 216 H326 Q352 216 352 240 V248 Q352 278 382 278 H440']]} />
        </M>
        <Laptop x={36} y={96} w={210} h={136}>
          <rect x="34" y="0" width="142" height="44" rx="8" fill="#000" />
          <circle cx="52" cy="24" r="4" fill="#2EDBB8" />
          <rect x="64" y="21" width="44" height="6" rx="3" fill="#6b6b6b" />
          <rect x="122" y="17" width="40" height="14" rx="5" fill="#2EDBB8" />
          <circle cx="105" cy="92" r="24" fill="var(--orange)" />
        </Laptop>
        <Monitor x={452} y={22} w={176} h={104}><M k="fade" t={9}><circle cx="88" cy="52" r="24" fill="var(--orange)" /></M></Monitor>
        <Monitor x={440} y={196} w={200} h={104}><M k="fade" t={9} d={-4.5}><circle cx="100" cy="52" r="24" fill="var(--orange)" /></M></Monitor>
        <g className="ft-tag">
          <text x="141" y="278" textAnchor="middle">Mac + Cyclop</text>
          <text x="462" y="118">PC</text>
          <text x="450" y="292">TV</text>
        </g>
      </Svg>
      <Key label="What is sent" items={[[R, 'Picture'], [O, 'Sound'], [Y, 'Mouse + keys'], [MINT, 'Clipboard']]} />
    </>
  ) },
  'deskbeam-hz': { tone: 'orange', art: (
    <div className="ft-hz wide" aria-hidden="true">
      <span>60<i className="ft-ticks" /></span>
      <span>120<i className="ft-ticks fast" /></span>
    </div>
  ) },
  'deskbeam-match': { art: (
    <Svg w={300}>
      <Monitor x={14} y={24} w={112} h={64}>
        <rect width="112" height="64" rx="5" fill="var(--ink)" />
        <rect x="16" width="80" height="64" fill="var(--yellow)" />
        <circle cx="56" cy="32" r="14" fill="var(--red)" />
      </Monitor>
      <path className="ft-line" d="M138 56 h20 m-7 -7 l7 7 l-7 7" />
      <Monitor x={172} y={24} w={112} h={64}>
        <rect width="112" height="64" rx="5" fill="var(--yellow)" />
        <circle cx="56" cy="32" r="14" fill="var(--red)" />
      </Monitor>
    </Svg>
  ) },
  'deskbeam-extend': { art: (
    <Svg w={300}>
      <Laptop x={26} y={42} w={94} h={58} />
      <Monitor x={138} y={18} w={140} h={82} />
      <g className="ft-drag">
        <rect x="84" y="54" width="92" height="38" rx="4" fill="var(--orange)" stroke="var(--ink)" strokeWidth="2.5" />
        <path d="M84 63 h92" stroke="var(--ink)" strokeWidth="2.5" />
        <path d="M150 74 l0 17 l4.5 -4 l3 7 l3.5 -1.5 l-3 -6.5 l6 -.5z" fill="#fff" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" />
      </g>
    </Svg>
  ) },
  'deskbeam-openpc': { art: (
    <Svg w={300}>
      <Laptop x={76} y={14} w={148} h={92}>
        <rect x="24" y="18" width="100" height="62" rx="4" fill="var(--teal)" stroke="var(--ink)" strokeWidth="2.5" />
        <path d="M24 28 h100" stroke="var(--ink)" strokeWidth="2.5" />
        <g fill="var(--card)">
          <rect x="60" y="38" width="13" height="13" /><rect x="76" y="38" width="13" height="13" />
          <rect x="60" y="54" width="13" height="13" /><rect x="76" y="54" width="13" height="13" />
        </g>
      </Laptop>
    </Svg>
  ) },
  'deskbeam-control': { art: (
    <Svg w={300}>
      <g className="ft-cap">
        <rect x="34" y="34" width="86" height="62" rx="10" /><rect className="top" x="40" y="34" width="74" height="50" rx="8" />
        <text x="77" y="66" textAnchor="middle">Ctrl</text>
        <rect x="180" y="34" width="86" height="62" rx="10" /><rect className="top hot" x="186" y="34" width="74" height="50" rx="8" />
        <text x="223" y="66" textAnchor="middle">Cmd</text>
      </g>
      <path className="ft-line" d="M136 62 h28 m-7 -7 l7 7 l-7 7" />
    </Svg>
  ) },
  'deskbeam-sound': { art: (
    <Svg w={300}>
      <Laptop x={26} y={34} w={96} h={62}><path className="ft-o" d="M28 26 h9 l13 -10 v32 l-13 -10 h-9z" fill="#CFCAC1" /><path d="M58 24 l14 15 m0 -15 l-14 15" stroke={R} strokeWidth="5" strokeLinecap="round" /></Laptop>
      <Monitor x={152} y={16} w={126} h={86}>
        <g className="ft-eq">{[34, 58, 46, 62, 30].map((bar, i) => <rect key={i} x={20 + i * 19} y={43 - bar / 2} width="11" height={bar} rx="5.5" fill={[R, O, Y, T, INK][i]} style={{ animationDelay: `${(i * 137) % 900}ms` }} />)}</g>
      </Monitor>
    </Svg>
  ) },
  'deskbeam-clipboard': { art: (
    <Svg w={300}>
      {[40, 192].map((x, i) => (
        <g key={x} transform={`translate(${x} 20)`}>
          <rect className="ft-screen" width="68" height="88" rx="7" />
          {i ? <M k="land" t={4.5} x={-152}><rect x="12" y="24" width="44" height="22" rx="3" fill={O} /></M> : <rect x="12" y="24" width="44" height="22" rx="3" fill={O} />}
          <path className="ft-thin" d="M12 58 h44 M12 70 h30" />
          <rect className="ft-line" width="68" height="88" rx="7" />
          <rect x="20" y="-7" width="28" height="14" rx="4" fill="var(--ink)" />
        </g>
      ))}
      <path className="ft-line" d="M124 52 h52 m-7 -7 l7 7 l-7 7 M176 78 h-52 m7 -7 l-7 7 l7 7" />
    </Svg>
  ) },
  'deskbeam-pair': { tone: 'teal', art: (
    <Svg w={300}>
      <Laptop x={26} y={40} w={84} h={54} /><Monitor x={186} y={30} w={90} h={62} />
      <path d="M112 68 H184" stroke="#fff" strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" />
      <M k="pop" t={6}><Box x={103} y={4} w={90} h={22} r={6} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={117 + i * 12.4} cy="15" r="3.6" fill={INK} />)}</M>
      <At x={148} y={72}><M k="land" t={6} d={1.2} y={-24}><path className="ft-line" style={{ strokeWidth: 6 }} d="M-10 -10 v-7 a10 10 0 0 1 20 0 v7" /><Box x={-19} y={-11} w={38} h={30} r={6} f={Y} /><circle cy="4" r="4.5" fill={INK} /></M></At>
    </Svg>
  ) },
} satisfies Record<string, Tile>
