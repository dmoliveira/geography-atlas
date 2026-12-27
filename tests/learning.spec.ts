import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { blank, STORAGE_KEY, answer, type RecordBook } from '../src/progress'

const button = (page: Page, name: string | RegExp) =>
  page.getByRole('button', { name, exact: typeof name === 'string' })
const lesson = 'lesson/maps-01'
const title = 'Reading your first map'
const heading = (page: Page, name: string) =>
  page.getByRole('heading', { level: 1, name, exact: true })
const record = async (page: Page) =>
  JSON.parse((await page.evaluate((k) => localStorage.getItem(k), STORAGE_KEY))!)
async function seed(page: Page, value: string | RecordBook) {
  // Make the existing journal available before the first app render. Injecting it
  // after mount can race the initial storage write. Never restore it on reload.
  await page.addInitScript(
    ([key, record]) => {
      if (!sessionStorage.getItem('seeded')) {
        localStorage.setItem(key, record)
        sessionStorage.setItem('seeded', '1')
      }
    },
    [STORAGE_KEY, typeof value === 'string' ? value : JSON.stringify(value)],
  )
  await page.goto('./')
  await heading(page, 'Explore the world, layer by layer.').waitFor()
  if (typeof value === 'string')
    expect(await page.evaluate((k) => localStorage.getItem(k), STORAGE_KEY)).toBe(value)
  else expect(await record(page)).toEqual(value)
}
async function fileContents(page: Page, label: string) {
  const d = page.waitForEvent('download')
  await button(page, label).click()
  return readFile(await (await d).path(), 'utf-8')
}

test('learn, try again, save, reopen, export and restore on a different profile', async ({
  page,
  browser,
  baseURL,
}) => {
  await page.goto('./')
  await page.getByRole('link', { name: 'Start learning' }).click()
  await expect(heading(page, title)).toBeVisible()
  await button(page, 'A · North').click()
  await expect(page.locator('.campus')).toContainText('fence blocks')
  await button(page, 'B · East').click()
  await expect(page.locator('.campus')).toContainText('250 m walk')
  await button(page, 'Move the gate and door west').click()
  await button(page, 'C · West').click()
  await expect(page.locator('.campus')).toContainText('220 m walk')
  await button(page, /^Save · Bookmark/).click()
  const note = 'A path to the gate 🧭 — São Paulo <example>'
  await page.getByRole('textbox', { name: 'Field notes' }).fill(note)
  await button(page, /scale bar on each map/).click()
  await expect(page.locator('.feedback p')).toContainText('converts a drawn length')
  await expect(page.getByText('Try another answer.')).toBeVisible()
  expect((await record(page)).done).toEqual([])
  await button(page, /legend on each map/).click()
  await expect(page.getByText('Correct. Lesson complete.')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Next lesson' })).toHaveAttribute(
    'href',
    '#/lesson/maps-02',
  )
  await page.reload()
  await expect(page.getByRole('textbox', { name: 'Field notes' })).toHaveValue(note)
  await page.getByRole('link', { name: 'Bookmarks', exact: true }).click()
  await button(page, 'Lessons').click()
  await expect(page.locator('.quick-links')).toContainText(title)
  await page.getByRole('link', { name: /My progress,/ }).click()
  await expect(page.locator('.record-grid')).toContainText('1/96')
  const saved = await fileContents(page, 'Download backup')
  expect(JSON.parse(saved).attempts[lesson]).toBe(2)
  expect(JSON.parse(saved).notes[lesson]).toBe(note)
  expect(JSON.parse(saved).reviews[lesson].step).toBe(0)
  expect(await fileContents(page, 'Download notes')).toContain(note)
  const fresh = await browser.newPage({ baseURL })
  try {
    await fresh.goto('./#/progress')
    await expect(fresh.locator('.record-grid')).toContainText('0/96')
    const input = fresh.locator('input[type=file]')
    const file = (value: string) => ({
      name: 'backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(value),
    })
    await input.setInputFiles(file('{'))
    await expect(fresh.getByRole('alert')).toContainText('valid TerraLab')
    await input.setInputFiles(file(saved))
    await expect(fresh.getByRole('dialog')).toContainText('1 completed')
    await fresh.keyboard.press('Escape')
    expect((await record(fresh)).done).toEqual([])
    await input.setInputFiles(file(saved))
    await button(fresh, 'Replace with backup').click()
    await fresh.reload()
    await expect(fresh.getByRole('link', { name: 'Continue learning' })).toHaveAttribute(
      'href',
      '#/lesson/maps-02',
    )
    await expect(fresh.locator('.quick-links')).toContainText(note)
    expect(await record(fresh)).toEqual(JSON.parse(saved))
    await button(fresh, 'Reset local data').click()
    await button(fresh, 'Erase local data').click()
    await expect(fresh.locator('.record-grid')).toContainText('0/96')
    expect((await record(page)).notes[lesson]).toBe(note)
  } finally {
    await fresh.close()
  }
})

test('blocked storage is announced, and the current session can be exported', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('unavailable')
      },
    }),
  )
  await page.goto('./#/' + lesson)
  await expect(page.getByRole('alert')).toContainText('temporary')
  await page.getByRole('textbox', { name: 'Field notes' }).fill('Session only')
  await page.getByRole('link', { name: /My progress,/ }).click()
  expect(JSON.parse(await fileContents(page, 'Download backup')).notes[lesson]).toBe('Session only')
})

test('a damaged record remains untouched until recovery is confirmed', async ({ page }) => {
  await seed(page, 'unreadable')
  await expect(page.getByRole('alert')).toContainText('untouched')
  await page.getByRole('link', { name: 'Recover your data' }).click()
  expect(await fileContents(page, 'Download original record')).toBe('unreadable')
  await button(page, 'Reset local data').click()
  await page.keyboard.press('Escape')
  expect(await page.evaluate((k) => localStorage.getItem(k), STORAGE_KEY)).toBe('unreadable')
  await button(page, 'Reset local data').click()
  await button(page, 'Erase local data').click()
  await expect(page.getByRole('alert')).toHaveCount(0)
  await page.reload()
  expect(await record(page)).toEqual(blank())
})

test('a due review advances the interval and holds the answer order steady', async ({ page }) => {
  const now = Date.now()
  await seed(page, answer(blank(), lesson, true, now - 2 * 86400000))
  await page.goto('./#/progress')
  await page.getByRole('link', { name: 'Start review' }).click()
  const options = page.locator('.options button')
  await expect(options).toHaveCount(3)
  const original = await options.allTextContents()
  await button(page, /legend on each map/).click()
  await expect(page.getByText('Correct. Review recorded.')).toBeVisible()
  expect(await options.allTextContents()).toEqual(original)
  const review = (await record(page)).reviews[lesson]
  expect(review.step).toBe(1)
  expect(review.due).toBeGreaterThanOrEqual(now + 7 * 86400000 - 5000)
  await button(page, 'Finish session').click()
  await expect(heading(page, 'Session finished')).toBeVisible()
  await button(page, 'Try five mixed questions').click()
  await expect(page.locator('.intro')).toContainText('Question 1 of 5')
})

test('feedback follows the chosen meaning after review positions rotate', async ({ page }) => {
  const now = Date.now()
  await seed(page, answer(blank(), lesson, true, now - 2 * 86400000))
  await page.goto('./#/review')
  const options = page.locator('.options button')
  await expect(options.first()).toContainText('north arrow')
  await options.first().click()
  await expect(page.locator('.feedback p')).toContainText('turn the page')
  await button(page, /scale bar on each map/).click()
  await expect(page.locator('.feedback p')).toContainText('converts a drawn length')
  await button(page, /legend on each map/).click()
  await expect(page.locator('.feedback.yes p')).toContainText('Each legend defines')
  const recordAfter = await record(page)
  expect(recordAfter.done).toContain(lesson)
})

test('a challenge can be practised independently and comes back in the second review', async ({
  page,
}) => {
  await page.goto('./#/' + lesson)
  await button(page, /scale bar on each map/).click()
  const before = await record(page)
  await button(page, 'Try a challenge').click()
  await button(page, /Enlarge the plan/).click()
  await expect(page.locator('.feedback p')).toContainText('left out')
  await button(page, /Mark the crossing/).click()
  await expect(page.locator('.feedback.yes p')).toContainText('labelled connection')
  expect(await record(page)).toEqual(before)
  await button(page, 'Back to quick check').click()
  await expect(page.locator('.feedback p')).toContainText('converts a drawn length')

  const now = Date.now()
  const learned = answer(blank(), lesson, true, now - 12 * 86400000)
  await seed(page, answer(learned, lesson, true, now - 10 * 86400000))
  await page.goto('./#/review')
  const options = page.locator('.options button')
  await expect(options.first()).toContainText('Mark the crossing')
  await options.first().click()
  await expect(page.locator('.feedback.yes p')).toContainText('labelled connection')
  await expect(options.first()).toContainText('Mark the crossing')
  expect((await record(page)).reviews[lesson].step).toBe(2)
})

test('an open journal updates when a missed review is due', async ({ page }) => {
  const now = Date.UTC(2026, 3, 15, 12)
  await page.clock.install({ time: now })
  const learned = answer(blank(), lesson, true, now - 2 * 86400000)
  await seed(page, answer(learned, lesson, false, now))
  await page.goto('./#/progress')
  await expect(page.getByText('No reviews due')).toBeVisible()
  await page.clock.fastForward(601000)
  await expect(page.getByText('1 review due')).toBeVisible()
  await page.getByRole('link', { name: 'Start review' }).click()
  await button(page, /legend on each map/).click()
  await expect(page.getByText('Correct. Review recorded.')).toBeVisible()
  const scheduled = (await record(page)).reviews[lesson]
  expect(scheduled.step).toBe(0)
  expect(scheduled.retry).toBeUndefined()
  expect(scheduled.due).toBeGreaterThanOrEqual(now + 601000 + 86400000)
  expect(scheduled.due).toBeLessThan(now + 2 * 86400000)
})

test('filter, change landscape, restore position with Back and navigate by keyboard search', async ({
  page,
}) => {
  await page.goto('./')
  await button(page, 'Glacier').click()
  await expect(page.locator('#field-tip')).toContainText('moving ice')
  await page.keyboard.press('Escape')
  await button(page, 'Next landscape').click()
  await button(page, 'Advanced').click()
  await button(page, 'List view').click()
  await expect(page.locator('.row-card')).toHaveCount(4)
  const link = page.locator('a[href="#/path/design"]')
  await link.evaluate((el) => el.scrollIntoView({ block: 'center' }))
  const y = await page.evaluate(() => window.scrollY)
  await link.click()
  await expect(page.locator('.path-feature')).toBeVisible()
  await page.goBack()
  await expect(page.locator('.row-card')).toHaveCount(4)
  await expect(page.locator('.scene-picker')).toContainText('River delta')
  await expect
    .poll(async () => Math.abs((await page.evaluate(() => window.scrollY)) - y))
    .toBeLessThan(6)
  await page.keyboard.press('/')
  const search = page.getByRole('searchbox')
  await expect(search).toBeFocused()
  await search.fill('Latitude and longitude')
  await search.press('Enter')
  await expect(heading(page, 'Latitude and longitude')).toBeVisible()
  await button(page, 'Run experiment here').click()
  await expect(page.locator('.prose .world')).toBeVisible()
  await page.locator('.session-links').getByRole('button', { name: 'Apply' }).click()
  const problem = page.locator('.investigation')
  await expect(problem).toBeFocused()
  await expect(problem.locator('details p').first()).toBeHidden()
  await problem.getByText('Check step 1', { exact: true }).click()
  await expect(problem.locator('details p').first()).toContainText('Orchard alone')
  await expect(problem.locator('details p').nth(1)).toBeHidden()
  await expect(page.locator('.prose .world')).toBeVisible()
  expect((await record(page)).done).toEqual([])
  await page.keyboard.press('/')
  await search.fill('misplaced rain gauge')
  await expect(page.locator('.quick-row').first()).toContainText('Latitude and longitude')
})

test('project steps gate completion and changes are reflected in other tabs', async ({
  context,
  page,
}) => {
  await page.goto('./#/project/maps')
  const other = await context.newPage()
  await other.goto('./#/progress')
  await expect(other.locator('.record-grid')).toContainText('0/12Projects')
  const action = button(page, 'Mark project complete')
  await expect(action).toBeDisabled()
  const example = page.locator('.project-example')
  await expect(example.getByRole('table')).toBeHidden()
  await page.getByText('See a worked submission', { exact: true }).click()
  await expect(example.getByRole('table')).toContainText('120 m east')
  await expect(example.getByRole('link')).toHaveAttribute('href', '#/lesson/maps-01')
  await expect(action).toBeDisabled()
  for (const box of await page.getByRole('checkbox').all()) await box.check()
  await action.click()
  await expect(other.locator('.record-grid')).toContainText('1/12Projects')
  await page.getByRole('checkbox').first().uncheck()
  await expect(action).toBeDisabled()
  await expect(other.locator('.record-grid')).toContainText('0/12Projects')
})

test('mobile shortcuts open the plan, a path and the public community', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await page.goto('./')
  await button(page, 'Navigation').click()
  const menu = page.getByRole('navigation', { name: 'Mobile' })
  await menu.getByRole('link', { name: 'Study plan' }).click()
  await expect(heading(page, 'A route through geography')).toBeVisible()
  await page.locator('.plan-list a').first().click()
  await expect(page.locator('.contents li')).toHaveCount(8)
  await button(page, 'Navigation').click()
  await menu.getByRole('link', { name: 'Community' }).click()
  await expect(page.getByRole('link', { name: /Browse discussions/ })).toHaveAttribute(
    'href',
    'https://github.com/dmoliveira/geography-atlas/discussions',
  )
  await expect(page.locator('.community-cards a')).toHaveCount(3)
})
