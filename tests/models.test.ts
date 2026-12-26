import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  arc,
  wrap,
  sediment,
  daylight,
  traverse,
  covered,
  gridCoverage,
  ndvi,
  moran,
  patterns,
  route,
  edges,
  flow,
  heights,
  width,
  spatialFilter,
  rankSites,
  stations,
  distance,
  type XY,
} from '../src/labs/models'
const near = (result: number, expected: number, error = 1e-6) =>
  assert(Math.abs(result - expected) < error, result + ' ≠ ' + expected)
test('globe wraps the date line and yields finite antipodal distances', () => {
  near(arc([179, 0], [-179, 0]), 222.39, 0.01)
  near(arc([0, 0], [180, 0]), Math.PI * 6371)
  near(arc([0, 60], [10, 60]), 555.45, 0.1)
  assert.equal(wrap(181), -179)
})
test('sediment balance, solar symmetry and polar extremes', () => {
  near(sediment(12, 100 / 3, 9), -1)
  near(sediment(12, 25, 9), 0)
  near(daylight(40, 172).hours + daylight(-40, 172).hours, 24)
  near(daylight(45, 81).hours, 12)
  near(daylight(80, 172).hours, 24)
  near(daylight(-80, 172).hours, 0)
})
test('traverses, coverage boundaries and half-open cells', () => {
  const legs: XY[] = [
    [0, 100],
    [90, 100],
    [180, 100],
    [270, 99],
  ]
  near(traverse(legs).gap, 1)
  legs[1][1] = 99
  assert.equal(traverse(legs).gap, 0)
  assert(covered([500, 300], 200, true))
  assert.equal(covered([500, 300], 199, false), false)
  near(gridCoverage(100, 10, false).area, Math.PI * 20000, 800)
  assert.equal(gridCoverage(100, 10, true).area, 0)
})
test('spectral and spatial indices keep missing values distinct from zero', () => {
  assert.equal(ndvi(0, 0), null)
  near(ndvi(0.6, 0.2)!, 0.5)
  near(ndvi(0.2, 0.2)!, 0)
  assert.equal(moran(patterns.Constant, true).index, null)
  near(moran(patterns.Checkerboard, false).index!, -1)
  assert(moran(patterns.Split, false).index! > 0)
  assert.equal(moran([1, 0, 1, 0], true).w, 12)
})
test('Dijkstra settles labels, handles closures and refuses negative costs', () => {
  const { total, path, frames } = route('A', 'F', edges)
  assert.equal(total, 12)
  assert.deepEqual(path, ['A', 'C', 'B', 'D', 'E', 'F'])
  assert.equal(frames[1].cost.B, 5)
  assert.equal(frames[2].cost.B, 3)
  assert.equal(
    route(
      'A',
      'F',
      edges.filter(([a, b]) => !(a === 'B' && b === 'D')),
    ).total,
    13,
  )
  assert.equal(route('A', 'A', []).total, 0)
  assert.equal(route('A', 'B', []).total, Infinity)
  assert.throws(() => route('A', 'B', [['A', 'B', -1]]))
})
test('D8 normalises diagonal distance and terminates for every start', () => {
  const grid = [105, 105, 92, 105, 100, 94, 105, 105, 105]
  assert.deepEqual(flow(grid, 3, 4), [4, 5])
  grid[2] = 91
  assert.deepEqual(flow(grid, 3, 4), [4, 2])
  for (let i = 0; i < heights.length; i++) {
    const cells = flow(heights, width, i)
    assert.equal(new Set(cells).size, cells.length)
    assert(cells.every((c, j) => !j || heights[c] < heights[cells[j - 1]]))
  }
})
test('candidate pruning preserves exact matches across the study area', () => {
  for (const p of stations)
    for (const r of [0, 50, 90, 150]) {
      const result = spatialFilter(p, r)
      assert.deepEqual(
        result.map((item) => item.hit),
        stations.map((s) => distance(p, s) <= r),
      )
    }
})
test('weighted ranking reports ties and honours exclusions', () => {
  assert.equal(rankSites(62.5, '').filter((s) => s.wins).length, 2)
  assert.equal(rankSites(60, '').find((s) => s.wins)?.name, 'Hall B')
  assert.equal(rankSites(80, 'Hall A').find((s) => s.wins)?.name, 'Hall B')
})
