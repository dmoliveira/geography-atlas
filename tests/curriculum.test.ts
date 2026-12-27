import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { paths, year, level } from '../src/course/paths'
import { parseBook, parseSubmissions } from '../src/course/parse'
import { trips } from '../src/course/trips'
import { landmarks } from '../src/course/places'
import { films, type FilmId, duration } from '../src/course/films'
const read = (path: string) => readFileSync(path, 'utf8')
const ids = new Set(
  paths.flatMap((p) => parseBook(p.id, read('docs/course/' + p.id + '.md')).map((l) => l.id)),
)
const hasAsset = (path: string) => assert(statSync('public/' + path).size > 500, path)

test('three years have four paths each, every path has sources, media and a project', () => {
  assert.equal(ids.size, 96)
  assert.equal(paths.length, 12)
  const submissions = parseSubmissions(read('docs/projects.md'))
  assert.deepEqual(
    Object.keys(submissions),
    paths.map((p) => p.id),
  )
  assert.deepEqual(
    readdirSync('docs/course')
      .filter((n) => n.endsWith('.md'))
      .sort(),
    paths.map((p) => p.id + '.md').sort(),
  )
  for (const y of [1, 2, 3]) {
    const courses = paths.filter((p) => year(p.id) === y)
    assert.equal(courses.length, 4)
    for (const p of courses) {
      assert.equal(level(p.id), ['Core', 'Applied', 'Advanced'][y - 1])
      hasAsset('art/' + p.id + '.webp')
      assert.equal(p.steps.length, 3)
      const sample = submissions[p.id]
      assert.equal(sample.project, p.project)
      assert(
        sample.link.route.startsWith('lab/' + p.id + '?') ||
          sample.link.route === 'lesson/' + p.id + '-01',
      )
      assert(sample.method && sample.result && sample.revision)
      assert(p.sources.length >= 2)
      for (const [, link] of p.sources) assert.equal(new URL(link).protocol, 'https:')
      for (const text of [p.benchmark, p.observation, p.investigation, ...p.steps])
        assert(text.length >= 35)
    }
  }
})

test('landmarks and landscape annotations link to lessons and have valid coordinates', () => {
  const names = new Set<string>()
  for (const [lon, lat, name, , description, lesson] of landmarks) {
    assert(ids.has(lesson), lesson)
    assert(Math.abs(lon) <= 180 && Math.abs(lat) <= 90)
    assert(!names.has(name))
    names.add(name)
    assert(description.length > 60)
  }
  for (const trip of trips) {
    assert.equal(trip.duration, duration(trip.id))
    hasAsset('art/' + trip.id + '.webp')
    hasAsset('media/' + trip.audio + '.mp3')
    for (const pin of trip.pins) {
      assert(ids.has(pin.lesson))
      assert(pin.x >= 0 && pin.x <= 100 && pin.y >= 0 && pin.y <= 100)
    }
  }
})
test('each film has one matching timed cue per section', () => {
  for (const id of Object.keys(films) as FilmId[]) {
    hasAsset('media/' + id + '.mp4')
    hasAsset('media/' + id + '.webm')
    const text = read('public/media/' + id + '.vtt')
    assert.equal(text.match(/-->/g)?.length, films[id].length)
    for (const [, title] of films[id]) assert(text.includes(title), title)
    assert(text.includes('--> 00:00:' + duration(id) + '.000'))
  }
})
