import { test } from 'node:test'
import assert from 'node:assert/strict'
import { classify, samples } from '../src/labs/classification'
import { readFileSync } from 'node:fs'
import { parseBook } from '../src/course/parse'
import { ndvi } from '../src/labs/models'

test('every canopy threshold includes ties and excludes the no-signal row from both scores', () => {
  const chapter = parseBook('sensing', readFileSync('docs/course/sensing.md', 'utf8'))
  const reflectance = (code: string) => Number(code.replace(',', '')) * 0.0000275 - 0.2
  const indicesByPixel = chapter[3].problem!.rows.map(([, red, nir, status]) =>
    status === 'Fill' ? null : ndvi(reflectance(nir), reflectance(red)),
  )
  assert.deepEqual(
    indicesByPixel.map((v) => v?.toFixed(3)),
    ['0.559', '0.000', undefined],
  )
  const clear = chapter[5].problem!.rows.filter(([, code]) => (Number(code) & 25) === 0)
  assert.deepEqual(
    clear.map(([day]) => day),
    ['1', '25'],
  )
  assert.equal((Number(clear[0][2]) + Number(clear[1][2])) / 2, 0.47)
  assert.equal(samples.length, 6)
  // Values and labels calculated separately from the example spectra.
  const indices = [0.5, 0, -0.5, 1 / 3, 0.2, null]
  for (let i = -100; i <= 100; i++) {
    const threshold = i / 100
    const { rows, hits, misses, rejected, falseAlarms, masked, precision, recall } =
      classify(threshold)
    assert.deepEqual(
      rows.map((r) => r.index),
      indices,
    )
    assert.deepEqual(
      rows.map((r) => r.positive),
      indices.map((v) => (v === null ? null : v >= threshold)),
    )
    assert.equal(masked, 1)
    assert.equal(hits + misses, 2)
    assert.equal(rejected + falseAlarms, 3)
    assert.equal(precision, hits + falseAlarms === 0 ? null : hits / (hits + falseAlarms))
    assert.equal(recall, hits / 2)
    assert.equal(rows[5].result, 'Masked')
  }
  assert.equal(classify(0.2).rows[4].result, 'False alarm')
  assert.equal(classify(0.21).precision, 1)
  assert.equal(classify(0.33).recall, 1)
  assert.equal(classify(0.34).recall, 0.5)
  assert.equal(classify(0.51).precision, null)
  assert.equal(classify(0.51).recall, 0)
  for (const bad of [-1.01, 1.01, NaN]) assert.throws(() => classify(bad), RangeError)
})
