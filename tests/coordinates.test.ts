import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readCoordinates } from '../src/labs/parameters'
test('explicit entry accepts signed geographic coordinates in lesson order and returns lab order', () => {
  assert.deepEqual(readCoordinates(' −12,05 ', '-77.04'), [-77.04, -12.05])
  assert.deepEqual(readCoordinates('+90', '180'), [180, 90])
  assert.deepEqual(readCoordinates('-90', '−180'), [-180, -90])
  assert.deepEqual(readCoordinates('.5', '0'), [0, 0.5])
  for (const [a, b] of [
    ['', ''],
    ['91', '0'],
    ['0', '-180.01'],
    ['12°', '77'],
    ['78.357', '55.56'],
    ['01,5,', '1'],
    ['1e1', '2'],
    ['0', 'NaN'],
    ['12 S', '−77'],
  ]) {
    assert.equal(readCoordinates(a, b), null)
  }
})
