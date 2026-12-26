import { test } from 'node:test'
import assert from 'node:assert/strict'
import { areaAt, borderByName, borders, borderChain } from '../src/labs/borders'
const get = (name: string) => borderByName(name)!.index
test('the outlines have unique labels, finite area and symmetric adjacency', () => {
  assert.equal(borders.length, 177)
  assert.equal(new Set(borders.map((c) => c.name)).size, borders.length)
  for (const country of borders) {
    assert(country.area > 0 && country.area < 19000000, country.name)
    assert(country.center.every(Number.isFinite))
    assert(!country.adjacent.includes(country.index))
    for (const other of country.adjacent) assert(borders[other].adjacent.includes(country.index))
  }
  assert.equal(areaAt([-52, -12]).name, 'Brazil')
  assert.equal(areaAt([0, 0]), undefined)
})
test('minimum-hop search deals with islands, self paths and tied routes', () => {
  const a = get('Brazil'),
    b = get('Ecuador')
  assert.deepEqual(borderChain(a, a), [a])
  assert.deepEqual(borderChain(a, get('Japan')), [])
  assert.deepEqual(borderChain(a, get('Peru')), [a, get('Peru')])
  assert.equal(borderChain(a, b).length, 3)
  assert.equal(borderChain(get('Canada'), get('Mexico')).length, 3)
  for (const c of borders) {
    const chain = borderChain(a, c.index)
    if (!chain.length) continue
    assert.equal(chain[0], a)
    assert.equal(chain.at(-1), c.index)
    assert.equal(new Set(chain).size, chain.length)
    for (let k = 1; k < chain.length; k++) assert(borders[chain[k - 1]].adjacent.includes(chain[k]))
  }
})
