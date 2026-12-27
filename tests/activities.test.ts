import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseBook } from '../src/course/parse'
import { paths } from '../src/course/paths'
import climate from '../data/climate-1991-2020.json' with { type: 'json' }
import {
  arc,
  covered,
  daylight,
  districts,
  edges,
  gridCoverage,
  moran,
  ndvi,
  rankSites,
  route,
  sites,
  spatialFilter,
  traverse,
} from '../src/labs/models'

const lessons = paths.flatMap((p) =>
  parseBook(p.id, readFileSync('docs/course/' + p.id + '.md', 'utf8')),
)
const activities = new Map(lessons.map((l) => [l.id, l.activity]))

function checkText(id: string, ...fragments: string[]) {
  const answer = activities.get(id)?.observation
  for (const text of fragments) assert(answer?.includes(text), id + ' should explain ' + text)
}

test('the coordinate and survey investigations report the distances of the supplied inputs', () => {
  const format = (v: number) => Math.round(v).toLocaleString('en-US') + ' km'
  checkText('maps-06', format(arc([-74.01, 40.71], [-0.13, 51.51])))
  for (const id of ['maps-08', 'databases-02'])
    checkText(id, format(arc([-21.94, 64.15], [-51.72, 64.18])))
  checkText('survey-01', format(arc([0, 0], [0, 90])))
  for (const bearing of [90, 270]) {
    const { gap } = traverse([
      [0, 100],
      [90, 100],
      [180, 100],
      [bearing, 99],
    ])
    checkText('maps-03', Math.round(gap) + ' m')
  }
  const rotated = traverse([
    [10, 100],
    [100, 100],
    [190, 100],
    [280, 100],
  ])
  assert.equal(rotated.gap, 0)
  checkText('survey-06', ...rotated.points[1].map((v) => v.toFixed(2) + ' m'))
})

test('city and sunlight comparisons can be checked from the saved climate cells and model', () => {
  const t = (id: string, m: number) =>
    climate.features.find((f) => f.id === id)!.properties.temperature_C[m - 1]
  checkText('climate-01', (t('sao-paulo', 1) - t('london', 1)).toFixed(2) + ' °C')
  checkText('climate-02', daylight(0, 172).noon.toFixed(1) + '°')
  checkText('climate-03', ...[172, 355].map((day) => daylight(60, day).noon.toFixed(1) + '°'))
  checkText(
    'climate-07',
    ...[1, 7].map((m) => (t('reykjavik', m) - t('nuuk', m)).toFixed(2) + ' °C'),
  )
  checkText('climate-08', t('tokyo', 7) + ' °C')
  const names = (rate: boolean) =>
    districts.filter(([, n, k]) => (rate ? k / n >= 0.15 : k >= 100)).map((d) => d[0])
  assert.deepEqual(names(false), ['Junction', 'Harbour'])
  assert.deepEqual(names(true), ['Pines', 'Lake'])
  checkText('people-07', ...names(false), ...names(true))
  const table = lessons.find((l) => l.id === 'people-07')!.problem!.rows
  const totals = table.map(([name, households, unserved]) => {
    const record = districts.find((d) => d[0] === name)!
    assert.equal(households, record[1].toLocaleString('en-US'))
    assert.equal(unserved, String(record[2]))
    return record
  })
  assert.equal(
    totals.reduce((n, [, , u]) => n + u, 0),
    302,
  )
  assert.equal(
    totals.reduce((n, [, count]) => n + count, 0),
    1970,
  )
})

test('pixel, site and sample activities distinguish order, missingness and spatial support', () => {
  const ids = (r: number, both: boolean) =>
    sites.flatMap((p, i) => (covered(p, r, both) ? [i + 1] : []))
  const points = lessons.find((l) => l.id === 'gis-05')!.problem!.rows
  for (const [id, x, y] of points)
    assert.deepEqual([Number.parseInt(x), Number.parseInt(y)], sites[Number(id) - 1])
  assert.deepEqual(ids(245, true), [4])
  assert.deepEqual(ids(250, true), [4, 5])
  assert.deepEqual(ids(250, false), [2, 3, 4, 5, 6, 7])
  checkText('gis-07', ...[100, 20].map((cell) => gridCoverage(260, cell, true).area / 1e4 + ' ha'))
  checkText('sensing-02', ndvi(60, 21)!.toFixed(3), ndvi(6, 3)!.toFixed(3))
  checkText('sensing-05', ndvi(63, 29)!.toFixed(3))
  const permutations = []
  for (let a = 0; a < 4; a++) {
    for (let b = a + 1; b < 4; b++) {
      const values = [1, 1, 1, 1]
      values[a] = values[b] = 3
      permutations.push(moran(values, false).index)
    }
  }
  assert.deepEqual(permutations, [0, 0, -1, -1, 0, 0])
  for (const cells of [
    [0, 1, 6, 7],
    [0, 5, 30, 35],
  ]) {
    const grid = Array.from({ length: 36 }, (_, i) => Number(cells.includes(i)))
    const index = moran(grid, false).index!
    checkText('patterns-08', index.toFixed(3).replace('-', '−'))
  }
  for (const r of [12, 13]) {
    const points = spatialFilter([300, 180], r).filter((s) => s.inBox)
    assert.deepEqual(points, [{ i: 59, x: 288, y: 178, inBox: true, hit: r === 13 }])
  }
})

test('trip delays and site trade-offs follow the network and project scores', () => {
  const minutes = (a: string, b: string, closed = false) =>
    route(
      a,
      b,
      edges.filter(([u, v]) => !closed || u + v !== 'BD'),
    ).total
  const times = (a: string, b: string) => [minutes(a, b), minutes(a, b, true)]
  assert.deepEqual(times('A', 'F'), [12, 13])
  assert.deepEqual(times('B', 'D'), [4, 13])
  assert.deepEqual(times('B', 'E'), [7, 10])
  const crossings = lessons.find((l) => l.id === 'routing-07')!.problem!.rows
  for (const [trip, , open, closed] of crossings) {
    const [a, b] = trip.split(' to ')
    assert.deepEqual([parseInt(open), parseInt(closed)], times(a, b))
  }
  assert.deepEqual(
    ['B', 'E'].map((c) => ['A', 'F'].map((a) => minutes(a, c))),
    [
      [3, 9],
      [10, 2],
    ],
  )
  assert.deepEqual(
    Array.from('ABCDEF', (id) => minutes('A', id)),
    [0, 3, 2, 7, 10, 12],
  )
  const siteTables = lessons.filter((l) => ['design-04', 'design-08'].includes(l.id))
  for (const { problem } of siteTables) {
    const table = problem!.rows.map(([site, access, affordability]) => [
      site,
      Number(access),
      Number(affordability),
    ])
    assert.deepEqual(
      table,
      rankSites(60, 'None').map((s) => [s.name, s.access, s.cost]),
    )
  }
  checkText(
    'design-04',
    ...rankSites(60, 'None')
      .slice(0, 2)
      .map((s) => s.score.toFixed(2)),
  )
  checkText('design-08', ...rankSites(62.5, 'None').map((s) => String(s.score)))
})
