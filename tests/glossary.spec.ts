import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { parseGlossary } from '../src/course/terms'
import { STORAGE_KEY, answer, blank } from '../src/progress'
const terms = parseGlossary(readFileSync('docs/glossary.md', 'utf8'))

test('look up a term inside a lesson, keep an answer and jump to the glossary from search', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 825 })
  await page.goto('./#/lesson/land-01')
  await page.getByRole('textbox', { name: 'Field notes' }).fill('A question about plate depth.')
  await page.locator('.options button').first().click()
  const lookup = page.getByRole('button', { name: 'Glossary', exact: true })
  await lookup.click()
  const dialog = page.getByRole('dialog', { name: 'Lesson glossary' })
  await expect(dialog.locator('.term-card')).toHaveCount(8)
  await expect(dialog.locator('h3').first()).toHaveText('Subduction')
  const q = dialog.getByRole('searchbox')
  await expect(q).toBeFocused()
  await q.fill('NDVI')
  await expect(dialog.locator('h3').first()).toHaveText('NDVI')
  await expect(dialog).toContainText('near-infrared reflectance')
  await expect(dialog.locator('.term-card a').first()).toHaveAttribute(
    'href',
    '#/lesson/sensing-04',
  )
  expect(await dialog.evaluate((d) => d.scrollWidth <= d.clientWidth)).toBe(true)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(lookup).toBeFocused()
  await expect(page.locator('.options button').first()).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('textbox', { name: 'Field notes' })).toHaveValue(
    'A question about plate depth.',
  )
  await page.keyboard.press('/')
  const search = page.getByRole('searchbox', { name: 'Search the course' })
  await search.fill('Albedo')
  await search.press('Enter')
  await expect(page).toHaveURL(/#\/glossary\?term=climate-03$/)
  await expect(page.locator('.term-card').first()).toContainText('Albedo')
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(page.locator('.term-card')).toHaveCount(96)
  await page.getByRole('searchbox', { name: 'Search the glossary' }).fill('no-such-term-225')
  await expect(page.getByText(/No match/)).toBeVisible()
})

test('a five-term round scores the first answer and leaves course reviews unchanged', async ({
  page,
}) => {
  // Start with a real scheduled review. A raw read during first paint can
  // otherwise compare absent storage with a newly initialised empty journal.
  const before = answer(blank(), 'lesson/terrain-05', true)
  before.notes['lesson/terrain-05'] = 'Three cells flow here.'
  before.saved.push('lesson/terrain-05')
  await page.addInitScript(
    ([key, data]) => localStorage.setItem(key, data),
    [STORAGE_KEY, JSON.stringify(before)],
  )
  const record = () =>
    page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), STORAGE_KEY)
  await page.goto('./#/glossary')
  await expect(page.getByRole('heading', { name: 'Geography glossary' })).toBeVisible()
  expect(await record()).toEqual(before)
  await page.getByLabel('Filter glossary by path').selectOption('terrain')
  await expect(page.locator('.term-card')).toHaveCount(8)
  await page.getByRole('button', { name: 'Practise 5 terms' }).click()
  const quiz = page.locator('.term-round')
  const seen = new Set<string>()
  for (let i = 0; i < 5; i++) {
    const question = await quiz.locator(':scope > p').textContent()
    const term = terms.find((t) => t.meaning === question)!
    expect(term.path).toBe('terrain')
    seen.add(term.lesson)
    const options = quiz.locator('.options button')
    const labels = await options.allTextContents()
    expect(labels.map((l) => l[0])).toEqual(['A', 'B', 'C', 'D'])
    const correct = labels.findIndex((l) => l.slice(1) === term.name)
    expect(correct).toBeGreaterThanOrEqual(0)
    if (i === 0) {
      const wrong = (correct + 1) % 4
      await options.nth(wrong).click()
      await expect(quiz.locator('.feedback')).toContainText(
        terms.find((t) => t.name === labels[wrong].slice(1))!.meaning,
      )
    }
    await options.nth(correct).click()
    await expect(quiz.locator('.feedback')).toContainText(term.example)
    await quiz.getByRole('button', { name: i === 4 ? 'See result' : 'Next term' }).click()
  }
  expect(seen.size).toBe(5)
  await expect(quiz).toContainText('4 of 5 on the first try')
  await page.getByRole('button', { name: 'Another round' }).click()
  await expect(quiz).toContainText('Term 1 of 5')
  await page.getByRole('button', { name: 'Browse terms' }).click()
  await expect(page.locator('.term-card')).toHaveCount(8)
  expect(await record()).toEqual(before)
})
