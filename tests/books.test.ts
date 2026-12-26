import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { paths } from '../src/course/paths'
import { trips } from '../src/course/trips'
import { cases, andes } from '../src/cases/catalogue'
import { parseBook } from '../src/course/parse'

const dir = 'docs/course/'
const names = readdirSync(dir).filter((name) => name.endsWith('.md'))
const read = (name: string) => readFileSync(dir + name, 'utf8')
test('chapters have distinct titles, eight stable lesson numbers and complete answers', () => {
  const titles = new Set<string>()
  const checks = new Set<string>()
  const activities = new Set<string>()
  const targets = Object.fromEntries([
    ['atlas', 'World atlas'],
    ...paths.map((p) => ['lab/' + p.id, p.lab]),
    ...trips.map((t) => ['trip/' + t.id, t.title]),
    ...[...cases, andes].map((c) => ['case/' + c.id, c.title]),
  ])
  for (const name of names) {
    const lessons = parseBook(name.replace('.md', ''), read(name))
    assert.equal(lessons.length, 8, name)
    for (const l of lessons) {
      assert(!titles.has(l.title), l.title)
      assert(!checks.has(l.question), l.question)
      const { route, title, prompt, observation } = l.activity
      assert.equal(targets[route], title, l.id)
      assert(prompt.length >= 70 && observation.length >= 80, l.id)
      assert(!activities.has(prompt) && !activities.has(observation), l.id)
      activities.add(prompt)
      activities.add(observation)
      titles.add(l.title)
      checks.add(l.question)
      assert(l.concept.length > 160, l.id)
      assert(l.example.length > 50 && l.task.length > 45 && l.solution.length > 60, l.id)
      assert(l.choices[l.answer] && l.feedback[l.answer].length > 35, l.id)
      assert.equal(l.feedback.length, l.choices.length)
      assert(
        l.feedback.every((note) => note.length >= 24 && !note.includes('**')),
        l.id,
      )
      assert.equal(new Set(l.feedback).size, 3, l.id)
    }
  }
  assert.equal(titles.size, 96)
  assert.equal(activities.size, 192)
})
test('refuse malformed answers and unstable numbers', () => {
  const book = read('maps.md')
  for (const broken of [
    book.replace('## 01', '## 02'),
    book.replace(/\*\*[ABC]\./, '**D.'),
    book.replace('**Explore**', ''),
    book.replace('#/trip/city', '#/lesson/maps-01'),
    book.replace('https://dmoliveira.github.io', 'https://example.org'),
    book.replace('Check your observation', 'Look'),
    book.replace('**Quick check**', ''),
    book.replace('- **If you chose A**', '- **If you chose B**'),
    book.replace(/- \*\*If you chose C\*\* [^\n]+/, ''),
    book.replace(/- \*\*If you chose A\*\* [^\n]+/, '- **If you chose A** '),
    book.replace('</details>', ''),
  ])
    assert.throws(() => parseBook('maps', broken))
  assert.equal(parseBook('maps', book.replaceAll('\n', '\r\n'))[0].id, 'maps-01')
})
