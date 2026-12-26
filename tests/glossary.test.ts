import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseGlossary, drawTerms, searchTerms } from '../src/course/terms'
import { paths } from '../src/course/paths'
import { parseBook } from '../src/course/parse'

const source = readFileSync('docs/glossary.md', 'utf8')
const terms = parseGlossary(source)
test('a distinct example and searchable definition for every lesson', () => {
  const ids = paths.flatMap((p) =>
    parseBook(p.id, readFileSync('docs/course/' + p.id + '.md', 'utf8')).map((l) => l.id),
  )
  assert.deepEqual(terms.map((t) => t.lesson).sort(), ids.sort())
  assert.equal(new Set(terms.map((t) => t.meaning)).size, 96)
  assert.equal(new Set(terms.map((t) => t.example)).size, 96)
  for (const t of terms) {
    assert(t.meaning.length >= 40 && t.example.length >= 38, t.lesson)
    assert(!t.meaning.toLowerCase().includes(t.name.toLowerCase()), t.name)
    assert.equal(searchTerms(terms, t.name, '')[0].lesson, t.lesson)
  }
  assert.equal(searchTerms(terms, 'a*', '')[0].lesson, 'routing-05')
  assert.equal(searchTerms(terms, 'A star', '')[0].lesson, 'routing-05')
  assert.equal(searchTerms(terms, 'enclosed low', 'terrain')[0].lesson, 'terrain-06')
  assert.equal(searchTerms(terms, 'enclosed low', 'maps').length, 0)
  assert.throws(() => parseGlossary(source.replace('/lesson/maps-02', '/lesson/maps-01')))
  assert.throws(() => parseGlossary(source.replace('**Example**', '')))
  assert.throws(() =>
    parseGlossary(
      source.replace(
        'https://dmoliveira.github.io/geography-atlas/#/lesson/',
        'https://example.org/',
      ),
    ),
  )
})

test('practice mixes five definitions and uses three distinct same-path alternatives', () => {
  let state = 97
  const rand = () => (state = (state * 16807) % 2147483647) / 2147483647
  for (const path of ['', ...paths.map((p) => p.id)]) {
    const seen = new Set()
    for (let i = 0; i < 35; i++) {
      const deck = drawTerms(terms, path, rand)
      assert.equal(new Set(deck.map((c) => c.term.name)).size, 5)
      for (const { term, options } of deck) {
        seen.add(term.lesson)
        if (path) assert.equal(term.path, path)
        assert.equal(options.length, 4)
        assert.equal(new Set(options).size, 4)
        assert(options.includes(term))
        assert(options.every((o) => o.path === term.path))
      }
    }
    if (path) assert.equal(seen.size, 8)
  }
})
