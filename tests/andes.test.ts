import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { parseBook } from '../src/course/parse'
import assert from 'node:assert/strict'
import { bandIndex, events, median, thresholds, transect } from '../data/andes.mjs'

test('the 2015–24 Andes snapshot has unique IDs, source codes and usable coordinates', () => {
  assert.equal(events.length, 185)
  const [plate] = parseBook('land', readFileSync('docs/course/land.md', 'utf8'))
  const rows = plate.problem.rows
  const reading = plate.reading.map((s) => s.paragraphs.join(' ')).join(' ')
  for (const north of [true, false]) {
    const half = events.filter((e) => (e.latitude >= -22.5) === north)
    const groups = [0, 1, 2].map((i) =>
      half.filter((e) => bandIndex(e.longitude) === i).map((e) => e.depth),
    )
    assert.deepEqual(
      groups.map((group) => group.length),
      north ? [23, 66, 12] : [7, 31, 46],
    )
    const depths = groups.map((group) => median(group)!.toFixed(1))
    assert(reading.includes(depths.slice(0, 2).join(', ') + ' and ' + depths[2] + ' km'))
  }
  assert.equal(rows.length, 4)
  let west = Infinity
  for (const [date, longitude, depth, id] of rows) {
    const event = events.find((e) => e.id === id)!
    assert(Math.abs(event.latitude + 23) < 0.4)
    assert(-event.longitude < west)
    west = -event.longitude
    assert.equal(longitude, west.toFixed(2) + '° W')
    assert.equal(depth, event.depth + ' km')
    assert.equal(
      date,
      new Date(event.time).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      }),
    )
  }
  assert.equal(new Set(events.map((e) => e.id)).size, events.length)
  for (const e of events) {
    assert.match(e.id, /^[a-z0-9]+$/)
    assert(e.time >= '2015-' && e.time < '2025-')
    assert(e.mag >= 5 && e.magType && e.magSource && e.locationSource)
    assert(e.latitude >= -25 && e.latitude <= -20)
    assert(e.longitude >= -72.5 && e.longitude <= -65)
    assert(e.depth >= 0 && e.depth <= 300 && e.depthError >= 0)
  }
  const outlier = events.find((e) => e.id === 'us7000ckx5')!
  assert.equal(outlier.depth, 8)
  assert.equal(bandIndex(outlier.longitude), 2)
})
test('longitude bins include the last edge once, with null medians for empty strips', () => {
  assert.deepEqual(
    [-72.5, -70.01, -70, -67.5, -65].map((lon) => bandIndex(lon)),
    [0, 0, 1, 2, 2],
  )
  assert.throws(() => bandIndex(-64.99))
  assert.throws(() => bandIndex(NaN))
  assert.equal(median([]), null)
  assert.equal(median([0]), 0)
  const z = [9, 2, 4, 1]
  assert.equal(median(z), 3)
  assert.deepEqual(z, [9, 2, 4, 1])
  assert.deepEqual(
    transect(7).bands.map((b) => b.median),
    [null, 127.291, null],
  )
})
test('moving the western boundary moves exactly four records without changing the sample', () => {
  const shifted = transect(5, -69.75)
  assert.deepEqual(shifted.cuts, [-72.5, -69.75, -67.5, -65])
  assert.deepEqual(
    shifted.bands.map((b) => b.count),
    [34, 93, 58],
  )
  assert.deepEqual(
    shifted.bands.slice(0, 2).map((b) => b.median),
    [34.015, 108.93],
  )
  assert.deepEqual(shifted.bands[2], transect().bands[2])
  assert.deepEqual(shifted.sample, events)
  assert.deepEqual(
    events
      .filter((e) => bandIndex(e.longitude, -69.75) !== bandIndex(e.longitude))
      .map((e) => e.id),
    ['us10007sn1', 'us7000blm2', 'us7000h2im', 'us7000nzpr'],
  )
  assert.equal(bandIndex(-69.75, -69.75), 1)
  assert.equal(bandIndex(-70, -69.75), 0)
  assert.deepEqual(
    transect(5, -70.25).bands.map((b) => b.count),
    [21, 106, 58],
  )
  assert.throws(() => transect(4))
  assert.throws(() => transect(5, -80))
})
test('both slices of the study agree with the worksheet after applying the magnitude filter', () => {
  assert.deepEqual(
    thresholds.map((m) => transect(m).sample.length),
    [185, 45, 20, 4, 1],
  )
  for (const m of thresholds) {
    const { bands, sample } = transect(m)
    assert.equal(
      bands.reduce((n, b) => n + b.count, 0),
      sample.length,
    )
    assert(sample.every((s) => s.mag >= m))
  }
  assert.deepEqual(
    transect().bands.map((b) => b.count),
    [30, 97, 58],
  )
  assert.deepEqual(
    transect().bands.map((b) => b.median?.toFixed(2)),
    ['28.56', '108.34', '189.33'],
  )
  assert.deepEqual(
    transect(6).bands.map((b) => [b.count, b.median]),
    [
      [2, 44],
      [8, 113],
      [10, 222.5],
    ],
  )
})
