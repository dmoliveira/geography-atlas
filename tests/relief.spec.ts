import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'

test('trace contributing cells, inspect the blocking ridge and share both settings', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', { value: undefined }),
  )
  await page.goto('./#/lab/terrain')
  await page.getByRole('button', { name: 'Plan', exact: true }).click()
  await page.getByLabel('Show contributing cells').check()
  const contributing = page.locator('.terrain-catchment')
  await expect(contributing).toContainText('1 cell · 0.25 ha')
  const col = page.getByRole('slider', { name: 'Source column' })
  await col.press('ArrowRight')
  await col.press('ArrowRight')
  await expect(contributing).toContainText('3 cells · 0.75 ha')
  await expect(page.locator('.contributing-cells rect')).toHaveCount(3)
  const down = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Download CSV', exact: true }).click()
  const rows = (await readFile(await (await down).path(), 'utf8')).trim().split(/\r?\n/)
  expect(rows).toHaveLength(842)
  expect(
    rows.filter((r) => r.endsWith(',1')).map((r) => r.split(',').slice(0, 2).join(',')),
  ).toEqual(['11,13', '11,14', '11,15'])
  await page.getByText('Inspect the row profile', { exact: true }).click()
  const summary = page.locator('.analysis-summary')
  await expect(summary).toContainText('−233.04 m')
  await page.getByRole('button', { name: '233 m', exact: true }).click()
  await expect(summary).toContainText('Blocked')
  await expect(summary).toContainText('−0.04 m')
  await page.getByRole('button', { name: '234 m', exact: true }).click()
  await expect(summary).toContainText('Clear')
  await expect(summary).toContainText('0.96 m')
  const profile = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Download profile CSV' }).click()
  const samples = (await readFile(await (await profile).path(), 'utf8')).trim().split(/\r?\n/)
  expect(samples).toHaveLength(30)
  expect(samples[10]).toMatch(/^11,10,450,420,234,420\.964/)
  await page.getByRole('button', { name: 'Copy experiment link' }).click()
  const url = await page.getByLabel('Link to copy').inputValue()
  for (const option of ['profile=open', 'upstream=on', 'lift=234']) expect(url).toContain(option)
  await page.goto(url)
  await expect(summary).toContainText('0.96 m')
  await expect(contributing).toContainText('3 cells · 0.75 ha')
  await page.getByRole('slider', { name: 'Profile row' }).press('End')
  await expect(page.getByRole('slider', { name: 'Source row' })).toHaveValue('29')
  await page.setViewportSize({ width: 320, height: 850 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await page.getByRole('button', { name: 'Reset lab' }).click()
  await expect(summary).toBeHidden()
})
