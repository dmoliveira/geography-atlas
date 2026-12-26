import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decode, blank, answer, setComplete, completion, toggle, intervals } from '../src/progress'
const key = 'lesson/maps-02'
test('a wrong answer leaves new work incomplete and a correct one schedules review', () => {
  const first = answer(blank(), key, false, 0)
  assert.equal(first.done.length, 0)
  let state = answer(first, key, true, 0)
  for (const [step, days] of intervals.entries()) {
    assert.equal(state.reviews[key].step, step)
    const start = state.reviews[key].due
    assert.equal(answer(state, key, true, start - 1).reviews[key].due, start)
    state = answer(state, key, true, start)
    assert.equal(state.reviews[key].due, start + 86400000 * (intervals[step + 1] ?? days))
  }
  assert.equal(answer(state, key, false, 100).reviews[key].due, 600100)
  assert.equal(setComplete(state, key, false).reviews[key], undefined)
  assert.deepEqual(completion(state, [key, 'lesson/maps-03']), { count: 1, total: 2, percent: 50 })
})
test('a missed review comes back after ten minutes, then a day before advancing to a week', () => {
  const first = answer(blank(), key, true, 0)
  const missed = answer(first, key, false, 86400000)
  const restore = decode(JSON.stringify(missed))
  assert.equal(restore.reviews[key].retry, true)
  const retry = 86400000 + 600000
  assert.equal(restore.reviews[key].due, retry)
  assert.deepEqual(answer(restore, key, true, retry - 1).reviews[key], restore.reviews[key])
  const learned = answer(restore, key, true, retry)
  const tomorrow = retry + 86400000
  assert.deepEqual(learned.reviews[key], { step: 0, due: tomorrow })
  assert.deepEqual(answer(learned, key, true, tomorrow).reviews[key], {
    step: 1,
    due: tomorrow + 7 * 86400000,
  })
})
test('backups round trip notes, reviews, project steps and bookmarks', () => {
  const seed = answer(blank(), key, true)
  seed.notes[key] = '<img> a café in São Paulo'
  seed.milestones = ['project/maps/0']
  seed.saved = toggle(seed.saved, 'path/maps')
  seed.last = key
  seed.practice[key] = 4
  assert.deepEqual(decode(JSON.stringify(seed)), seed)
  assert.deepEqual(decode(JSON.stringify({ ...seed, practice: undefined })).practice, {})
  assert.throws(() => decode('{'))
  for (const patch of [
    { version: 99 },
    { saved: ['javascript:foo'] },
    { last: 3 },
    { notes: { [key]: 3 } },
    { attempts: { [key]: -1 } },
    { reviews: { [key]: { step: 40, due: 0 } } },
    { reviews: { [key]: { step: 2, due: 0, retry: true } } },
    { milestones: ['bad'] },
    { practice: { [key]: -1 } },
    { practice: { 'lab/maps': 3 } },
  ])
    assert.throws(() => decode(JSON.stringify({ ...seed, ...patch })))
})
