import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { skillIds, practiceFor } from '../src/practice/skills'
import { grade, problem } from '../src/practice/problems'
import { paths } from '../src/course/paths'
import { parseBook } from '../src/course/parse'
import { gradePercent, groundKm } from '../examples/maps.mjs'
import { displacementKm, sedimentBalance } from '../examples/land.mjs'
import { anomalyC, storageChangeMm } from '../examples/climate.mjs'
import { density, populationChange } from '../examples/people.mjs'
import { orthometricHeight, eastOffset } from '../examples/survey.mjs'
import { gridHectares, unionArea } from '../examples/gis.mjs'
import { recallPercent, vegetationIndex } from '../examples/sensing.mjs'
import { interpolateRain, rookAverage } from '../examples/patterns.mjs'
import { edgePercent, fastestMinutes } from '../examples/routing.mjs'
import { pondVolume, steepestGrade } from '../examples/terrain.mjs'
import { candidatePrecision, pyramidTiles } from '../examples/databases.mjs'
import { accessScore, weightedScore } from '../examples/design.mjs'
const near = (value: number | null, expected: number) =>
  assert(typeof value === 'number' && Math.abs(value - expected) < 1e-8)
test('core calculations reproduce known scale, balance, climate and population examples', () => {
  near(groundKm(6, 50000), 3)
  near(gradePercent(100, 500), 20)
  near(displacementKm(25, 2000000), 50)
  near(sedimentBalance(12, 100 / 3, 9), -1)
  near(anomalyC(-13, -9), -4)
  near(storageChangeMm(55, 60, 35), -40)
  near(density(200, 20), 10)
  near(populationChange(60, 40, 300, 320), 0)
})
test('applied calculations handle sign, overlap, missing values and coincident points', () => {
  near(orthometricHeight(73, -15), 88)
  near(eastOffset(40, 270), -40)
  near(gridHectares(60, 30), 5.4)
  near(unionArea(12, 18, 5), 25)
  assert.throws(() => unionArea(1, 2, 3))
  near(vegetationIndex(0.45, 0.15), 0.5)
  assert.equal(vegetationIndex(0, 0), null)
  near(recallPercent(30, 20), 60)
  near(rookAverage(8, 10, 12, 14), 11)
  near(interpolateRain(10, 40, 1, 2), 20)
  near(interpolateRain(10, 40, 1, 0), 40)
  assert.throws(() => interpolateRain(10, 40, 0, 0))
})
test('advanced calculations respect finite budgets, diagonals and decision bounds', () => {
  near(fastestMinutes(11, 3, 4), 7)
  near(edgePercent(5, 2, 7), 300 / 7)
  near(edgePercent(5, 8, 3), 0)
  near(edgePercent(9, 3, 5), 100)
  near(steepestGrade(6, 8, 10), 60)
  near(steepestGrade(6, 9, 10), 63.63961030678927)
  near(pondVolume(2, 10, 98, 96), 400)
  near(pondVolume(1, 10, 98, 101), 0)
  near(candidatePrecision(8, 40), 20)
  near(pyramidTiles(3), 85)
  near(accessScore(12, 5, 25), 0.65)
  near(accessScore(31, 5, 25), 0)
  near(weightedScore(0.9, 0.3, 62.5), 0.675)
})
test('each path has two linked tasks and 100 variants per task grade their own worked results', () => {
  assert.equal(skillIds.length, 24)
  for (const p of paths) {
    const ids = practiceFor(p.id)
    assert.equal(ids.length, 2)
    const lessons = parseBook(p.id, readFileSync('docs/course/' + p.id + '.md', 'utf-8'))
    for (const id of ids) assert(lessons.some((l) => l.id === id))
  }
  for (const id of skillIds) {
    let last = ''
    for (let i = 0; i < 100; i++) {
      const q = problem(id, i)
      assert.notEqual(q.call, last)
      last = q.call
      assert.equal(grade(String(q.printed), q), 'correct', q.call)
      assert.equal(grade(String(q.printed).replace('.', ','), q), 'correct', q.call)
      assert.equal(grade(String(q.answer + 1), q), 'high')
      assert.equal(grade(String(q.answer - 1), q), 'low')
      assert.equal(grade('', q), 'invalid')
      assert.equal(grade('2+3', q), 'invalid')
      assert.equal(grade('Infinity', q), 'invalid')
      assert.equal(q.call, problem(id, i).call)
    }
  }
})
