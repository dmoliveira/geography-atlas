import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { skills, skillIds } from '../src/practice/skills'
import { problem } from '../src/practice/problems'

test('hint, invalid input, retry and solution reveal cannot produce a false completion', async ({
  page,
}) => {
  await page.goto('./#/lesson/maps-04')
  await page.getByRole('link', { name: /Practise with new values/ }).click()
  const input = page.getByLabel('Your answer')
  const check = page.getByRole('button', { name: 'Check answer' })
  await input.fill('two')
  await check.click()
  await expect(page.locator('.number-feedback')).toContainText('Enter a number')
  await input.fill('0')
  await check.click()
  await expect(page.locator('.number-feedback')).toContainText('low')
  await page.getByRole('button', { name: 'Show hint' }).click()
  await expect(page.locator('.number-hint')).toContainText('centimetres')
  await page.getByRole('button', { name: 'Reveal solution' }).click()
  await expect(page.locator('.calculation')).toContainText('Worked solution')
  await expect(page.locator('.practice-grid aside')).toContainText('0 of 24')
  await page.getByRole('button', { name: 'New numbers' }).click()
  await input.fill(String(problem('maps-04', 1).printed).replace('.', ','))
  await check.click()
  await expect(page.locator('.calculation')).toContainText('Correct')
  await expect(page.locator('.practice-grid aside')).toContainText('1 of 24')
  await page.goto('./#/progress')
  await expect(page.locator('main')).toContainText('1 of 24 skills solved')
  await expect(page.locator('.record-grid')).toContainText('0/96')
  await page.getByRole('link', { name: 'Practise calculations' }).click()
  await expect(page.locator('.problem-banner')).toContainText(skills['maps-05'])
})

test('every skill accepts its rounded result and produces a runnable JavaScript download', async ({
  page,
  browserName,
}) => {
  test.setTimeout(120000)
  await page.setViewportSize({ width: 360, height: 800 })
  const ids = browserName === 'chromium' ? skillIds : skillIds.slice(0, 2)
  for (const id of ids) {
    const path = id.split('-')[0]
    const n = 53
    const q = problem(id, n)
    await page.goto('./#/practice/' + id + '?n=' + n)
    await expect(page.locator('.problem-banner')).toContainText(skills[id])
    await expect(page.locator('.problem-question')).toHaveText(q.question)
    await page.getByLabel('Your answer').fill(String(q.printed))
    await page.getByRole('button', { name: 'Check answer' }).click()
    await expect(page.locator('.calculation')).toContainText('Correct')
    await page.getByRole('button', { name: 'See the JavaScript' }).click()
    const code = page.locator('pre code')
    await expect(code).toContainText(q.call)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), id).toBe(360)
    const received = page.waitForEvent('download')
    await page.getByRole('button', { name: 'Download JavaScript' }).click()
    const contents = await readFile(await (await received).path(), 'utf8')
    const checkedIn = await readFile('examples/' + path + '.mjs', 'utf8')
    const expected =
      checkedIn + '\n// ' + skills[id] + ' · example ' + (n + 1) + '\nconsole.log(' + q.call + ')\n'
    expect(contents).toBe(expected)
    // Execute the local reference only, even when the target is a remote deployment.
    const value = Number(
      execFileSync(process.execPath, ['--input-type=module', '-'], {
        input: expected,
        env: { FORCE_COLOR: '0' },
        encoding: 'utf8',
      }),
    )
    expect(value).toBeCloseTo(q.answer, 8)
  }
  await page.reload()
  await expect(page.locator('.practice-grid aside')).toContainText(ids.length + ' of 24')
})
