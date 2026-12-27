import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseBook } from '../src/course/parse'
import { drainage, flow, heights, width, sightline, neighbours, spacing } from '../src/labs/models'
const at = (row: number, column: number) => (row - 1) * width + column - 1

test('every upstream set is the exact inverse of the forward paths, including edges and sinks', () => {
  const direct = heights.map(() => new Set<number>())
  const outlets = new Set<number>()
  for (const start of heights.keys()) {
    const path = flow(heights, width, start)
    for (const cell of path) direct[cell].add(start)
    outlets.add(path.at(-1)!)
  }
  const above = drainage(heights, width)
  for (const cell of heights.keys()) assert.deepEqual(above(cell), direct[cell])
  assert.equal(
    [...outlets].reduce((n, i) => n + above(i).size, 0),
    heights.length,
  )
  assert.deepEqual(
    [13, 14, 15].map((c) => above(at(11, c)).size),
    [1, 2, 3],
  )
  assert.equal(outlets.size, 113)
  const bySize = [...outlets].sort((a, b) => above(b).size - above(a).size)
  assert.deepEqual(bySize.slice(0, 2), [at(29, 18), at(1, 23)])
  assert.equal(above(at(29, 18)).size, 148)
  assert.equal(above(at(1, 23)).size, 92)
  assert.equal(above(at(5, 28)).size, 48)
  assert.deepEqual(flow(heights, width, at(5, 28)), [at(5, 28)])
  assert.deepEqual(
    [12, 13].map((c) => flow(heights, width, at(11, c)).length - 1),
    [18, 13],
  )
})

test('line of sight tests only interior points and preserves the reference frame when both ends rise', () => {
  assert.equal(sightline([1, 4, 3], 2).limit.clearance, 0)
  assert.deepEqual(sightline([5, 1, 1, 5], 0).limit, {
    column: 2,
    ground: 1,
    line: 5,
    clearance: 4,
  })
  assert.throws(() => sightline([0, 1], 1))
  assert.throws(() => sightline([0, 0, 0], -1))
  assert.throws(() => sightline([0, NaN, 0], 1))
  const row = heights.slice(at(11, 1), at(12, 1))
  const lessons = parseBook('terrain', readFileSync('docs/course/terrain.md', 'utf8'))
  for (const [column, x, height] of lessons[6].problem.rows) {
    const i = Number(column) - 1
    assert.equal(x, (i * spacing).toLocaleString('en-US') + ' m')
    assert.equal(height, row[i] + ' m')
  }
  const steps = neighbours(heights, width, at(11, 13))
  for (const [direction, height, kind] of lessons[3].problem.rows) {
    const initials = direction.replace(/north|south|east|west/gi, (word) => word[0].toUpperCase())
    const step = steps.find((s) => s.direction === initials)!
    assert.equal(heights[step.next] + ' m', height)
    assert.equal(kind, step.length === 1 ? 'Cardinal' : 'Diagonal')
  }
  for (const lift of [0, 233, 234]) {
    const { limit, points } = sightline(row, lift)
    assert.equal(limit.column, 10)
    assert.equal(limit.ground, 420)
    assert(Math.abs(limit.clearance - (186 + lift + (3 * 9) / 28 - 420)) < 1e-8)
    assert.equal(limit.clearance > 0, lift === 234)
    assert.equal(points[0].clearance, lift)
    assert.equal(points[28].clearance, lift)
  }
  for (let r = 1; r <= width; r++) {
    const z = heights.slice(at(r, 1), at(r, 1) + width)
    const base = sightline(z, 0)
    const h = Math.max(0, Math.floor(-base.limit.clearance) + 1)
    assert(h <= 300)
    assert(sightline(z, h).limit.clearance > 0)
    assert(sightline(z, h - 1).limit.clearance <= 0)
    assert(sightline(z, 300).points.every((p) => p.line <= 525))
  }
})
