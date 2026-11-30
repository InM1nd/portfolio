// Self-check for the JD scanner's share link and junk filter: `npx jiti scripts/check-scan.ts`
import assert from 'node:assert/strict'
import { EXAMPLE, decodeResult, encodeResult, junkReason, scan } from '../src/components/classic/console/scan'

const jd = `Frontend Engineer (React) — Vienna
Our team builds a logistics platform used by carriers across Europe. You will build features with React, TypeScript and Next.js,
talk to a Node.js API on PostgreSQL, write tests that run in CI and shape the UI together with design. You care about accessibility,
performance and readable code, review pull requests and help the team ship every week. English is our working language; German helps.
We offer a hybrid setup with two office days, a learning budget and a calm, senior team that likes to keep things simple.`
const r = scan(jd)
const back = decodeResult(encodeResult(r))!
assert.deepEqual(back.hits.map((h) => h.name), r.hits.map((h) => h.name))
assert.deepEqual(back.gaps, r.gaps)
assert.deepEqual(back.lamps, r.lamps)
assert.equal(back.title, r.title)

// forged links cannot add claims
const forged = Buffer.from(JSON.stringify({ v: 1, t: 'x', h: [0, 999, -1, 'a', 0], g: [42], l: [['Kubernetes expert', 'ok'], ['German', 'ok'], ['English', 'bad']] })).toString('base64url')
const f = decodeResult(forged)!
assert.equal(f.hits.length, 1)
assert.equal(f.gaps.length, 0)
assert.deepEqual(f.lamps.map((l) => l.label), ['German'])
assert.equal(decodeResult('%%%'), null)

assert.equal(junkReason(jd), null)
// the built-in demo can be scanned but never sent, even edited
assert.ok(junkReason(EXAMPLE + '\n' + jd))
assert.ok(junkReason(EXAMPLE.replace(/^Example JD.*\n/, '') + '\n' + jd))
assert.ok(junkReason('react react react'))
assert.ok(junkReason('asdf '.repeat(80)))
assert.ok(junkReason(('lorem ipsum dolor sit amet consectetur ').repeat(15)))
assert.ok(junkReason('aaaaaaaaaaaa ' + jd))
console.log('scan checks ok')
