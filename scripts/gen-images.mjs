#!/usr/bin/env node
/**
 * Regenerates the static brand images in public/ from the classic design:
 *   favicon.ico, icon-192.png, icon-512.png, apple-touch-icon.png  (stripes mark)
 *   og/cases/<slug>.png                                             (social preview per case study)
 *
 *   npm run gen-images
 *
 * Uses next/og (satori + resvg) and fetches Archivo / Space Mono / Inter TTFs from Google Fonts.
 * Run it after changing a case study's title, then commit the PNGs.
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { ImageResponse } from 'next/dist/compiled/@vercel/og/index.node.js'
import { orderClassicCases } from '../src/lib/case-studies.ts'
import { HOME_CASE_ORDER, PROJECTS } from '../src/content/projects.ts'

const root = new URL('../public/', import.meta.url).pathname
// satori wants display:flex on every div; single children are passed unwrapped
const h = (type, props = {}, ...children) => {
  const kids = children.flat()
  const style = type === 'div' ? { display: 'flex', ...(props.style ?? {}) } : props.style
  return { type, props: { ...props, style, children: kids.length === 1 ? kids[0] : kids } }
}
const STRIPES = ['#D7452E', '#F07C28', '#F2B33D', '#2E6F73', '#1A1A1A']

async function font(family, text) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`)).text()
  const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1]
  if (!url) throw new Error(`font not found: ${family}`)
  return (await fetch(url)).arrayBuffer()
}
const png = async (el, w, hgt, fonts = []) => Buffer.from(await new ImageResponse(el, { width: w, height: hgt, fonts }).arrayBuffer())

/* ── icons: the four-stripe mark; rounded for the favicon, full-bleed where the OS rounds it */
const mark = (size, rounded) => {
  const s = size / 512
  return h('div', { style: { width: size, height: size, display: 'flex', background: '#1A1A1A', borderRadius: rounded ? 112 * s : 0, overflow: 'hidden' } },
    h('svg', { width: size, height: size, viewBox: '0 0 512 512' },
      ...[0, 1, 2, 3].map((i) => h('path', { d: `M-20 ${120 + 56 * i} H288 A${192 - 56 * i} ${192 - 56 * i} 0 0 1 ${480 - 56 * i} 312 V560`, stroke: STRIPES[i], strokeWidth: 46, fill: 'none' }))))
}
const ico32 = await png(mark(32, true), 32, 32)
const ico16 = await png(mark(16, true), 16, 16)
// .ico with embedded PNGs (supported everywhere since Vista)
const ico = (images) => {
  const head = Buffer.alloc(6 + 16 * images.length)
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(images.length, 4)
  let offset = head.length
  images.forEach(([size, buf], i) => {
    const e = 6 + 16 * i
    head.writeUInt8(size, e); head.writeUInt8(size, e + 1); head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6)
    head.writeUInt32LE(buf.length, e + 8); head.writeUInt32LE(offset, e + 12)
    offset += buf.length
  })
  return Buffer.concat([head, ...images.map(([, b]) => b)])
}
writeFileSync(join(root, 'favicon.ico'), ico([[16, ico16], [32, ico32]]))
writeFileSync(join(root, 'apple-touch-icon.png'), await png(mark(180, false), 180, 180))
writeFileSync(join(root, 'icon-192.png'), await png(mark(192, false), 192, 192))
writeFileSync(join(root, 'icon-512.png'), await png(mark(512, false), 512, 512))
console.log('icons written')

/* ── case-study social previews */
const cases = orderClassicCases(HOME_CASE_ORDER)
const titles = cases.map((c) => c.classicTitle).join('') + PROJECTS.map((p) => p.title.toUpperCase()).join('')
const [archivo, mono, inter] = await Promise.all([
  font('Archivo:wdth,wght@125,800', titles + 'CASEFILE'),
  font('Space+Mono:wght@700', `CASE FILE · 0123456789/ INM1ND.VERCEL.APP OLEKSANDR ZABOLOTNYI ${titles.toUpperCase()}`),
  font('Inter:wght@500', titles + ' — Oleksandr Zabolotnyi, full-stack product engineer'),
])
const fonts = [
  { name: 'Archivo', data: archivo, weight: 800 },
  { name: 'Space Mono', data: mono, weight: 700 },
  { name: 'Inter', data: inter, weight: 500 },
]
mkdirSync(join(root, 'og/cases'), { recursive: true })
for (const [i, c] of cases.entries()) {
  // the case slug can differ from the project's stable slug (Tandem is project `t3-code`)
  const project = PROJECTS.find((p) => p.caseSlug === c.slug) ?? PROJECTS.find((p) => p.slug === c.slug)
  const name = (project?.title ?? c.name).toUpperCase()
  const [hero] = c.images
  const rings = [STRIPES[4], STRIPES[3], STRIPES[2], STRIPES[1]].map((color, i) => h('circle', { cx: 370, cy: 70, r: 95 + i * 27, stroke: color, strokeWidth: 24, fill: 'none' }))
  let artwork
  if (hero) {
    const tmp = join(tmpdir(), `og-${c.slug}.png`)
    execFileSync('sips', ['-s', 'format', 'png', '-Z', '1000', join(root, hero.src.slice(1)), '--out', tmp], { stdio: 'ignore' })
    const shot = `data:image/png;base64,${readFileSync(tmp).toString('base64')}`
    artwork = h('img', { src: shot, width: 470, height: 330, style: { objectFit: 'cover', objectPosition: 'top' } })
  } else if (c.flow?.mark) {
    // no public screen but a real brand mark: the mark on the ring art, never a made-up UI
    const markImg = `data:image/png;base64,${readFileSync(join(root, c.flow.mark.slice(1))).toString('base64')}`
    const target = [STRIPES[4], STRIPES[3], STRIPES[2], STRIPES[1]].map((color, i) => h('circle', { cx: 235, cy: 165, r: 112 + i * 27, stroke: color, strokeWidth: 24, fill: 'none' }))
    artwork = h('div', { style: { display: 'flex', position: 'relative', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#F2EFE9' } },
      h('svg', { width: 470, height: 330, viewBox: '0 0 470 330', style: { position: 'absolute', top: 0, left: 0 } }, ...target),
      h('img', { src: markImg, width: 144, height: 144, style: { borderRadius: 34, border: '4px solid #1A1A1A' } }))
  } else {
    artwork = h('div', { style: { display: 'flex', position: 'relative', width: '100%', height: '100%', alignItems: 'flex-end', padding: 28, background: '#F2EFE9', color: '#1A1A1A', fontFamily: 'Archivo', fontSize: 88, fontWeight: 800 } },
      h('svg', { width: 470, height: 330, viewBox: '0 0 470 330', style: { position: 'absolute', top: 0, left: 0 } }, ...rings),
      name.slice(0, 2))
  }
  const el = h('div', { style: { width: 1200, height: 630, display: 'flex', background: '#EAE6DF', position: 'relative', fontFamily: 'Inter' } },
    h('svg', { width: 1200, height: 630, viewBox: '0 0 1200 630', style: { position: 'absolute', left: 0, top: 0 } },
      ...STRIPES.map((col, k) => h('path', { d: `M-10 ${30 + 16 * k} H1060 A${110 - 16 * k} ${110 - 16 * k} 0 0 1 ${1170 - 16 * k} ${140} V640`, stroke: col, strokeWidth: 11, fill: 'none' }))),
    h('div', { style: { display: 'flex', flexDirection: 'column', justifyContent: 'center', width: 560, padding: '120px 0 60px 64px' } },
      h('div', { style: { fontFamily: 'Space Mono', fontSize: 20, letterSpacing: 2, color: '#B5371F' } }, `CASE FILE · ${String(i + 1).padStart(2, '0')}/${String(cases.length).padStart(2, '0')}`),
      h('div', { style: { fontFamily: 'Archivo', fontSize: name.length > 12 ? 50 : 64, color: '#1A1A1A', marginTop: 14, lineHeight: 1, letterSpacing: -1 } }, name),
      h('div', { style: { fontSize: 34, color: '#2B2925', marginTop: 20, lineHeight: 1.2 } }, c.classicTitle),
      h('div', { style: { fontFamily: 'Space Mono', fontSize: 16, letterSpacing: 2, color: '#57534C', marginTop: 'auto' } }, 'OLEKSANDR ZABOLOTNYI · INM1ND.VERCEL.APP')),
    h('div', { style: { position: 'absolute', right: 120, top: 200, width: 470, height: 330, display: 'flex', border: '4px solid #1A1A1A', borderRadius: 18, overflow: 'hidden', background: '#fff', boxShadow: '10px 10px 0 rgba(26,26,26,.18)' } },
      artwork))
  writeFileSync(join(root, `og/cases/${c.slug}.png`), await png(el, 1200, 630, fonts))
  console.log(`og/cases/${c.slug}.png`)
}
