import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, globSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { skillIds } from '../src/practice/skills'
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
  const problems = new Set<string>()
  const prompts = new Set<string>()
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
      if (l.challenge) {
        const { question, choices, answer, feedback } = l.challenge
        assert(question !== l.question && !checks.has(question), l.id)
        assert(choices[answer] && feedback.length === 3, l.id)
        assert(
          feedback.every((note) => note.length >= 24 && !note.includes('**')),
          l.id,
        )
        checks.add(question)
      }
      assert(!problems.has(l.problem.title), l.id)
      problems.add(l.problem.title)
      for (const step of l.problem.steps) {
        assert(!prompts.has(step.prompt), l.id)
        prompts.add(step.prompt)
        assert(
          step.answer.every((p) => p.trim()),
          l.id,
        )
      }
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
  assert.equal(problems.size, 96)
  assert.equal(prompts.size, 288)
})
test('chapter, workbook and guide links point to existing project files or course pages', () => {
  const routes = new Set([
    '',
    'plan',
    'glossary',
    'practice',
    'atlas',
    'labs',
    'trips',
    'progress',
    'saved',
    'community',
    'review',
    ...paths.flatMap((p) => ['lab/', 'path/', 'project/'].map((prefix) => prefix + p.id)),
    ...paths.flatMap((p) => parseBook(p.id, read(p.id + '.md')).map((l) => 'lesson/' + l.id)),
    ...trips.map((trip) => 'trip/' + trip.id),
    ...[...cases, andes].map((study) => 'case/' + study.id),
    ...skillIds.map((id) => 'practice/' + id),
  ])
  const site = 'https://dmoliveira.github.io/geography-atlas/#/'
  for (const file of globSync(['*.md', 'docs/**/*.md', 'data/*.md', 'examples/*.md'])) {
    const markdown = readFileSync(file, 'utf8')
    for (const [, href] of markdown.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (href.startsWith(site)) {
        assert(routes.has(href.slice(site.length).split('?')[0]), file + ' links to ' + href)
      } else if (!/^(?:\w+:|#)/.test(href)) {
        const target = resolve(dirname(file), decodeURIComponent(href.split('#')[0]))
        assert(existsSync(target), file + ' links to missing ' + href)
      }
    }
  }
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
    book.replace('**Challenge**', '**Quick check**'),
    book.replace(
      '- A. Draw a thinner line between the platforms',
      '- D. Draw a thinner line between the platforms',
    ),
    book.replace('**B.** A person needs', '**A.** A person needs'),
    book.replace('- **If you chose A**', '- **If you chose B**'),
    book.replace(/- \*\*If you chose C\*\* [^\n]+/, ''),
    book.replace(/- \*\*If you chose A\*\* [^\n]+/, '- **If you chose A** '),
    book.replace('</details>', ''),
    book.replace('| Stop | Fence | 40 m | No opening |', '| Stop | Fence | 40 m |'),
    book.replace('Check step 2', 'Check step 3'),
    book.replace('**2. Give directions**', '**1. Give directions**'),
  ])
    assert.throws(() => parseBook('maps', broken))
  assert.equal(parseBook('maps', book.replaceAll('\n', '\r\n'))[0].id, 'maps-01')
})
