import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  encode,
  oneOf,
  position,
  range,
  binaryGrid,
  traverseLegs,
  parseSetting,
  experimentURL,
} from '../src/labs/parameters'
test('shared controls enforce expected ranges, precision and input types', () => {
  const angle = range(-90, 90, 0.01)
  for (const value of [-90, 0, 0.01, 89.97, 90]) assert(angle(value))
  for (const value of [null, [], 91, 1.011, NaN, '9', -Infinity]) assert(!angle(value))
  assert.equal(parseSetting('Bogus', 'Globe', oneOf(['Globe', 'Mercator'])), 'Globe')
  assert.equal(parseSetting('12.5', 0, range(0, 100, 0.5)), 12.5)
  assert.equal(parseSetting('1e999', 0, range(0, 100)), 0)
  assert(!position(0.01)([-80, 118]))
  assert(binaryGrid(Array(36).fill(1)))
  assert(!binaryGrid(Array(37).fill(0)))
  assert(!binaryGrid(Array(36).fill('0')))
  assert(
    !traverseLegs([
      [100, 100],
      [200, 200],
      [359, 200],
      [360, 100],
    ]),
  )
  const legs = [
    [0, 1],
    [200, 195],
    [359, 200],
    [270, 99],
  ]
  assert.deepEqual(parseSetting(encode(legs), [], traverseLegs), legs)
  assert.deepEqual(parseSetting('[[0,100]', [], traverseLegs), [])
})
test('the URL uses only the chosen controls and preserves repository subpaths', () => {
  const run = new URLSearchParams({ to: 'F', from: 'A', bridges: 'North closed' })
  assert.equal(
    experimentURL('https://example.org/course/?x=removed#/lesson/route-01', 'routing', run),
    'https://example.org/course/#/lab/routing?bridges=North+closed&from=A&to=F',
  )
})
