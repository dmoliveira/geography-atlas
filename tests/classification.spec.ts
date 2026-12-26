import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'

test('change the canopy rule, see its errors, export labels and reproduce a cutoff', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', { value: undefined }),
  )
  await page.goto('./#/lab/sensing')
  await page.getByText('Test a canopy rule', { exact: true }).click()
  const table = page.getByRole('table', { name: 'Canopy classification results' })
  const scores = page.locator('.analysis-summary')
  await expect(table.getByRole('row', { name: /Quarter canopy/ })).toContainText('False alarm')
  await expect(scores).toContainText('66.7%')
  await page.getByRole('button', { name: '0.40', exact: true }).click()
  await expect(scores).toContainText('Recall50%')
  await expect(table.getByRole('row', { name: /Half canopy/ })).toContainText('Miss')
  await page.getByRole('button', { name: 'Water', exact: true }).click()
  await expect(scores).toContainText('Your current mixNegative')
  const down = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Download classification CSV' }).click()
  const lines = (await readFile(await (await down).path(), 'utf8')).trim().split(/\r?\n/)
  expect(lines).toHaveLength(7)
  expect(lines[4]).toContain('0.4,"Negative","Miss"')
  expect(lines[6]).toContain('"NA",0.4,"Missing","Masked"')
  await page.getByRole('button', { name: '0.51', exact: true }).click()
  await expect(scores).toContainText('PrecisionUndefined')
  await expect(scores).toContainText('Recall0%')
  await page.getByRole('button', { name: 'Copy experiment link' }).click()
  const link = await page.getByLabel('Link to copy').inputValue()
  expect(link).toContain('cutoff=0.51')
  await page.goto(link)
  await expect(table).toBeVisible()
  await expect(scores).toContainText('PrecisionUndefined')
  await page.setViewportSize({ width: 320, height: 850 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await page.getByRole('button', { name: 'Reset lab' }).click()
  await expect(table).toBeHidden()
  await page.goto('./#/lab/sensing?classifier=open&cutoff=6')
  await expect(page.getByRole('slider', { name: 'NDVI cutoff' })).toHaveValue('0.15')
})
