import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import cells from '../data/climate-1991-2020.json' with { type: 'json' }
import { STORAGE_KEY } from '../src/progress'

async function take(page: Page, name: string | RegExp) {
  const request = page.waitForEvent('download')
  await page.getByRole('button', { name }).click()
  return readFile(await (await request).path(), 'utf8')
}

test('follow a location pair through three years, keep notes, bookmark and export data', async ({
  page,
}) => {
  test.setTimeout(80000)
  await page.goto('./')
  await page.locator('.catalogue-title a').click()
  await page
    .locator('.plan-list')
    .first()
    .getByRole('link', { name: /Compare two climates/ })
    .click()
  const a = page.getByRole('combobox', { name: 'Location A' })
  const b = page.getByRole('combobox', { name: 'Location B' })
  const keys = page.locator('.data-key')
  await expect(a).toHaveValue('sao-paulo')
  await expect(keys).toContainText('22.25 °C')
  await expect(keys).toContainText('4.06 °C')
  await page.getByRole('button', { name: 'Precipitation', exact: true }).click()
  await expect(keys).toContainText('239.63 mm')
  await page.locator('.sample-pick').last().click()
  await expect(keys).toContainText('183.83 mm')
  await page.getByRole('button', { name: 'Swap locations' }).click()
  await expect(b).toHaveValue('sao-paulo')
  await a.selectOption('sao-paulo')
  await expect(b).toHaveValue('london')
  await b.selectOption('mumbai')
  await page.getByRole('link', { name: /Year 2 Wet seasons/ }).click()
  await expect(b).toHaveValue('mumbai')
  await expect(keys).toContainText('619.74 mm')
  await expect(page.locator('.city-results')).toContainText('Jun–Aug · 1,819.88 mm')
  await page.getByRole('slider', { name: 'Window length' }).press('End')
  await expect(page.locator('.city-results')).toContainText('All starts tie')
  await page.getByText('Monthly data & units').click()
  await expect(page.locator('tbody tr')).toHaveCount(24)
  await page.getByRole('button', { name: /Bookmark Find the wettest/ }).click()
  await page.getByRole('textbox', { name: 'Field notes' }).fill('My circular check works.')
  await page.getByRole('button', { name: 'Mark study complete' }).click()
  await page.getByRole('link', { name: /Year 3 Water supply/ }).click()
  await expect(page.locator('.city-results')).toContainText('57% supplied')
  await page.getByRole('button', { name: 'Even', exact: true }).click()
  await expect(page.locator('.all-covered')).toContainText('all 12 months')
  const csv = (await take(page, 'Download CSV')).trim().split(/\r?\n/)
  expect(csv).toHaveLength(25)
  expect(csv[0]).toContain('demand_L_day')
  expect(csv[1]).toContain('"sao-paulo"')
  expect(csv[13]).toContain('"mumbai"')
  expect(csv[13]).toContain('80,80,120,3000,"Even"')
  expect(JSON.parse(await take(page, /GeoJSON/))).toEqual(cells)
  await page.goto('./#/saved')
  await page.getByRole('button', { name: 'Studies' }).click()
  await expect(page.locator('.quick-links')).toContainText('Find the wettest months')
  await page.goto('./#/progress')
  await page.reload()
  await expect(page.locator('main')).toContainText('1 of 3 studies complete')
  await expect(page.locator('.quick-links')).toContainText('My circular check works.')
  await expect(page.locator('.record-grid')).toContainText('0/96')
  const backup = JSON.parse(await take(page, 'Download backup'))
  expect(backup.notes['case/windows']).toBe('My circular check works.')
  expect(backup.done).toEqual(['case/windows'])
})
test('only valid climate settings reach shared URLs and do not transfer a notebook', async ({
  page,
  browser,
  baseURL,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', { value: undefined }),
  )
  await page.goto('./#/case/water?a=nuuk&b=nuuk&month=-4&capture=200&tank=-10&secret=private')
  await expect(page.getByRole('combobox', { name: 'Location B' })).toHaveValue('sao-paulo')
  await expect(page.getByRole('slider', { name: 'Tank capacity' })).toHaveValue('3000')
  await page.getByRole('slider', { name: 'Daily demand' }).press('End')
  await page.getByRole('textbox', { name: 'Field notes' }).fill('private')
  await page.getByRole('button', { name: 'Copy study link' }).click()
  const url = await page.getByLabel('Link to copy').inputValue()
  expect(url).not.toContain('private')
  expect(url).toContain('month=1')
  expect(url).toContain('capture=80')
  expect(url).toContain('demand=500')
  const fresh = await browser.newPage({ baseURL, viewport: { width: 320, height: 750 } })
  try {
    await fresh.goto(url)
    await expect(fresh.locator('.city-results')).toHaveText(
      await page.locator('.city-results').innerText(),
      { useInnerText: true },
    )
    await expect(fresh.getByRole('textbox', { name: 'Field notes' })).toHaveValue('')
    expect(await fresh.evaluate((k) => localStorage.getItem(k), STORAGE_KEY)).not.toContain(
      'private',
    )
    await fresh.getByText('Monthly data & units').click()
    expect(await fresh.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
    await fresh.getByRole('button', { name: 'Reset study' }).click()
    await expect(fresh.getByRole('combobox', { name: 'Location A' })).toHaveValue('mumbai')
  } finally {
    await fresh.close()
  }
})
