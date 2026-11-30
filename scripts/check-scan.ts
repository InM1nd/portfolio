// Self-check for the JD scanner's share link and junk filter: `npx jiti scripts/check-scan.ts`
import assert from 'node:assert/strict'
import { EXAMPLE, decodeResult, encodeResult, junkReason, scan } from '../src/components/classic/console/scan'

const jd = EXAMPLE + '\n' + 'You will work closely with product and design, ship weekly, review code, mentor juniors and care about accessibility, performance and clean architecture across the stack every single day.'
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
assert.ok(junkReason('react react react'))
assert.ok(junkReason('asdf '.repeat(80)))
assert.ok(junkReason(('lorem ipsum dolor sit amet consectetur ').repeat(15)))
assert.ok(junkReason('aaaaaaaaaaaa ' + jd))
console.log('scan checks ok')
