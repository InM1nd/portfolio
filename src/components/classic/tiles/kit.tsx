import type { CSSProperties, ReactNode } from 'react'

/**
 * Building blocks for the feature-tile drawings (see CaseFeatures).
 * Rules: static SVG + CSS keyframes, no client JS. The un-animated state is the complete picture,
 * because reduced motion and print switch the animation off.
 */
export type Tile = { tone?: 'orange' | 'yellow' | 'teal'; art: ReactNode }

export const R = 'var(--red)'
export const O = 'var(--orange)'
export const Y = 'var(--yellow)'
export const T = 'var(--teal)'
export const INK = 'var(--ink)'
export const CARD = 'var(--card)'
export const MINT = '#2EDBB8'

/** Small tiles are 200×130 (they shrink to about 100px on a phone — draw big shapes); the first tile is 680×330. */
export const Svg = ({ w = 200, h = 130, children }: { w?: number; h?: number; children: ReactNode }) => (
  <svg viewBox={`0 0 ${w} ${h}`} style={{ maxWidth: Math.min(w, 640) }} aria-hidden="true" focusable="false">{children}</svg>
)
export const Big = ({ children }: { children: ReactNode }) => <Svg w={680} h={330}>{children}</Svg>

type Motion = 'pop' | 'move' | 'go' | 'land' | 'growx' | 'growy' | 'spin' | 'pulse' | 'fade' | 'rock'
/** Animated group. Put it inside a positioned <g>: the CSS transform replaces an SVG `transform` on the same element. */
export const M = ({ k, t, d, x, y, o, children }: { k: Motion; t?: number; d?: number; x?: number; y?: number; o?: string; children: ReactNode }) => (
  <g className={`mo mo-${k}`} style={{ '--t': t && `${t}s`, '--d': d && `${d}s`, '--x': x !== undefined ? `${x}px` : undefined, '--y': y !== undefined ? `${y}px` : undefined, transformOrigin: o } as CSSProperties}>
    {children}
  </g>
)
export const At = ({ x, y, s, r, children }: { x: number; y: number; s?: number; r?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s ? ` scale(${s})` : ''}`}>{children}</g>
)

/** Outlined box with a fill. */
export const Box = ({ x = 0, y = 0, w, h, r = 6, f = CARD }: { x?: number; y?: number; w: number; h: number; r?: number; f?: string }) => (
  <rect className="ft-o" x={x} y={y} width={w} height={h} rx={r} fill={f} />
)
export const Dot = ({ x = 0, y = 0, r, f }: { x?: number; y?: number; r: number; f: string }) => <circle className="ft-o" cx={x} cy={y} r={r} fill={f} />
export const Line = ({ d }: { d: string }) => <path className="ft-line" d={d} />
export const Thin = ({ d }: { d: string }) => <path className="ft-thin" d={d} />
/** A line that draws itself. */
export const Draw = ({ d, c, t, delay }: { d: string; c?: string; t?: number; delay?: number }) => (
  <path className="ft-line mo mo-draw" d={d} pathLength={1} style={{ stroke: c, '--t': t && `${t}s`, '--d': delay && `${delay}s` } as CSSProperties} />
)
/** Dashes that run along a coloured wire. */
export const Wires = ({ of }: { of: [string, string][] }) => (
  <g className="ft-wires">{of.map(([c, d]) => <path key={d} stroke={c} d={d} />)}</g>
)
/** Arrow to the right, 28 wide, centred on y. */
export const Arrow = ({ x, y }: { x: number; y: number }) => <Line d={`M${x} ${y} h28 m-7 -7 l7 7 l-7 7`} />
export const Txt = ({ x, y, s = 24, f, children }: { x: number; y: number; s?: number; f?: string; children: ReactNode }) => (
  <text className="ft-txt" x={x} y={y} textAnchor="middle" style={{ fontSize: s, fill: f }}>{children}</text>
)
export const Tick = ({ x, y, s = 1, c }: { x: number; y: number; s?: number; c?: string }) => (
  <path className="ft-line" style={{ stroke: c }} d={`M${x - 7 * s} ${y} l${5 * s} ${6 * s} l${10 * s} ${-12 * s}`} />
)
export const Cross = ({ x, y, s = 1, c }: { x: number; y: number; s?: number; c?: string }) => (
  <path className="ft-line" style={{ stroke: c }} d={`M${x - 6 * s} ${y - 6 * s} l${12 * s} ${12 * s} m0 ${-12 * s} l${-12 * s} ${12 * s}`} />
)

/** Monitor on a stand; `children` are drawn on its screen. */
export const Monitor = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="ft-line" d={`M${w / 2} ${h} v12 M${w / 2 - 16} ${h + 12} h32`} />
    <rect className="ft-screen" width={w} height={h} rx="5" />
    {children}
    <rect className="ft-line" width={w} height={h} rx="5" />
  </g>
)
/** Laptop with a notch. */
export const Laptop = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect className="ft-screen" width={w} height={h} rx="6" />
    {children}
    <rect className="ft-line" width={w} height={h} rx="6" />
    <path className="ft-solid" d={`M${w / 2 - w * 0.12} 0 h${w * 0.24} v3 q0 4 -4 4 h-${w * 0.24 - 8} q-4 0 -4 -4z`} />
    <path className="ft-line" d={`M-12 ${h + 7} h${w + 24}`} />
  </g>
)
export const Phone = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect className="ft-screen" width={w} height={h} rx={w * 0.16} />
    {children}
    <rect className="ft-line" width={w} height={h} rx={w * 0.16} />
    <path className="ft-line" d={`M${w / 2 - w * 0.12} ${h - 7} h${w * 0.24}`} />
  </g>
)
/** Colour key under a big drawing. Real text, read by screen readers. */
export const Key = ({ label, items }: { label: string; items: [string, string][] }) => (
  <ul className="ft-key mono" aria-label={label}>
    {items.map(([c, name]) => <li key={name}><i style={{ background: c }} />{name}</li>)}
  </ul>
)
