import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { parseBook, parseSubmissions } from '../src/course/parse'
import {
  covered,
  daylight,
  districts,
  gridCoverage,
  circleOverlap,
  moran,
  ndvi,
  patterns,
  rankSites,
  sites,
  spatialFilter,
  traverse,
  type XY,
} from '../src/labs/models'

test('the downloadable SQLite exercise agrees with every station ID in the five lab windows', () => {
  const sql = readFileSync('examples/spatial-search.sql', 'utf8')
  const db = new DatabaseSync(':memory:')
  try {
    const counts = db.prepare(sql).all()
    const ids = db
      .prepare(
        sql.slice(0, sql.indexOf('SELECT w.name')) + 'SELECT seq,id FROM exact ORDER BY seq,id',
      )
      .all()
    const examples = [
      [300, 180, 105, 32, 28],
      [16, 26, 5, 1, 0],
      [21, 26, 5, 1, 1],
      [0, 0, 0, 0, 0],
      [21, 31, 0, 1, 1],
    ]
    assert.equal(counts.length, examples.length)
    for (const [index, [x, y, r, boxes, matches]] of examples.entries()) {
      const result = counts[index]
      assert.deepEqual(
        [result.boxes, result.baseline, result.matches, result.missed, result.extra],
        [boxes, matches, matches, 0, 0],
      )
      assert.deepEqual(
        ids.filter((row) => row.seq === index + 1).map((row) => row.id),
        spatialFilter([x, y], r)
          .filter((row) => row.hit)
          .map((row) => row.i),
      )
    }
  } finally {
    db.close()
  }
})

test('the city allocation, daylight and independent diagonal checks can be reproduced', () => {
  assert.equal(
    districts.reduce((total, d) => total + d[1], 0),
    5220,
  )
  assert.equal(
    districts.reduce((total, d) => total + d[2], 0),
    575,
  )
  assert.deepEqual(
    districts.filter(([, n, k]) => k / n >= 0.15).map((d) => d[0]),
    ['Pines', 'Lake'],
  )
  assert.deepEqual(
    [40, -40, 70, -70].map((lat) => Number(daylight(lat, 172).hours.toFixed(2))),
    [14.84, 9.16, 24, 0],
  )
  for (const [side, diagonal] of [
    [100, '141.42'],
    [99, '140.72'],
  ] as const) {
    const legs: XY[] = [
      [0, 100],
      [90, side],
      [180, 100],
      [270, side],
    ]
    const loop = traverse(legs)
    assert.equal(loop.gap, 0)
    assert.equal(Math.hypot(...loop.points[2]).toFixed(2), diagonal)
  }
})

test('the GeoJSON solution parses as a whole Feature and sensor overlap can have zero area', () => {
  const text = readFileSync('docs/course/gis.md', 'utf8')
  const answer = parseBook('gis', text)[7].solution
  const json = answer.slice(answer.indexOf('{'), answer.lastIndexOf('}') + 1)
  assert.deepEqual(JSON.parse(json), {
    type: 'Feature',
    id: 7,
    geometry: { type: 'Point', coordinates: [145, -36] },
    properties: {},
  })
  const hits = (radius: number) =>
    sites.flatMap((p, i) => (covered(p, radius, true) ? [i + 1] : []))
  assert.deepEqual(hits(200), [4])
  assert.deepEqual(hits(250), [4, 5])
  for (const cell of [20, 50, 100]) assert.equal(gridCoverage(200, cell, true).area, 0)
  // At 100 m spacing no centre falls in the lens, despite two exact point hits.
  assert.deepEqual(
    [20, 50, 100].map((cell) => gridCoverage(250, cell, true).area),
    [19200, 20000, 0],
  )
  assert.equal(circleOverlap(0, 400), 0)
  assert.equal(circleOverlap(200, 400), 0)
  assert.equal(Math.round(circleOverlap(250, 400)), 20438)
  assert.equal(circleOverlap(250, 0), Math.PI * 250 ** 2)
})

test('the field projects have checkable threshold, clustering and site-selection results', () => {
  const samples = parseSubmissions(readFileSync('docs/projects.md', 'utf8'))
  for (const [position, angle, hours, shadow] of samples.climate.rows) {
    const [latitude, day] = position.split(' · ')
    const lat = latitude === 'Equator' ? 0 : parseInt(latitude) * (latitude.endsWith('S') ? -1 : 1)
    const sun = daylight(lat, Number(day))
    assert.equal(sun.noon.toFixed(1) + '°', angle)
    assert.equal(sun.hours.toFixed(2) + ' h', hours)
    assert.equal(Number((3 / Math.tan((sun.noon * Math.PI) / 180)).toFixed(2)), parseFloat(shadow))
  }
  for (const [radius, counts, ...areas] of samples.gis.rows) {
    const r = parseInt(radius)
    const modes = [false, true]
    assert.equal(
      modes.map((both) => sites.filter((s) => covered(s, r, both)).length).join(' / '),
      counts,
    )
    for (const [i, cell] of [20, 100].entries()) {
      const hectares = modes.map((both) => gridCoverage(r, cell, both).area / 10000)
      assert.deepEqual(hectares, areas[i].split(' / ').map(Number))
    }
  }
  const indices = [
    [60, 20],
    [20, 20],
    [3, 9],
    [40, 20],
    [30, 20],
    [0, 0],
  ].map(([nir, red]) => ndvi(nir, red))
  assert.deepEqual(
    samples.sensing.rows.map((row) => row[3]),
    indices.map((v) => (v === null ? 'Missing' : v.toFixed(3).replace('-', '−'))),
  )
  assert.deepEqual(
    indices.map((n) => (n === null ? null : n >= 0.15)),
    [true, false, false, true, true, null],
  )
  assert.deepEqual(
    indices.map((n) => (n === null ? null : n >= 0.4)),
    [true, false, false, false, false, null],
  )
  for (const [data, values] of [
    [patterns.Split, [0.8, 0.709]],
    [patterns.Checkerboard, [-1, -0.091]],
  ] as const) {
    const run = moran(data, false)
    assert.equal(run.ss / data.length, 0.25)
    assert.deepEqual(
      [false, true].map((q) => Number(moran(data, q).index!.toFixed(3))),
      values,
    )
  }
  for (const [i, weight] of [20, 60, 80].entries()) {
    assert.deepEqual(
      samples.design.rows.map((row) => row[i + 1]),
      rankSites(weight, 'None').map((site) => site.score.toFixed(2)),
    )
  }
  assert.deepEqual(
    rankSites(20, 'None')
      .filter((s) => s.wins)
      .map((s) => s.name),
    ['Hall B', 'Current site'],
  )
})
