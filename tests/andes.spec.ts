import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'

test('follow a plate lesson into the map, change the sample and keep the study in a notebook', async ({
  page,
}) => {
  test.setTimeout(90000)
  await page.goto('./#/lesson/land-01')
  await page.getByRole('link', { name: 'Explore earthquake depths' }).click()
  const chart = page.locator('.andes-figure')
  const selector = page.getByRole('combobox', { name: 'Earthquake by UTC date' })
  const table = page.getByRole('table', { name: 'Depth by longitude strip' })
  const depth = page.locator('.andes-depth')
  await expect(depth).toContainText('127.291 km deep')
  await expect(selector.locator('option')).toHaveCount(185)
  await expect(table).not.toContainText('km')
  const points = chart.locator('[data-event="us7000ckx5"]')
  await expect(points).toHaveCount(2)
  await points.first().click()
  await expect(selector).toHaveValue('us7000ckx5')
  await expect(depth).toHaveText('8 km deep')
  await expect(page.getByRole('link', { name: /USGS record/ })).toHaveAttribute(
    'href',
    /us7000ckx5$/,
  )
  await page.getByRole('button', { name: 'Largest event' }).click()
  await points.last().click()
  await expect(selector).toHaveValue('us7000ckx5')
  await page.getByLabel('Show median depths').check()
  await expect(chart.locator('.andes-median')).toHaveCount(3)
  await expect(table).toContainText('28.56 km')
  await expect(table).toContainText('189.33 km')
  await selector.selectOption('us7000blm2')
  await expect(page.locator('.andes-event')).toContainText('Centre strip')
  await page.getByRole('button', { name: '69.75° W', exact: true }).click()
  await expect(table).toContainText('34.02 km')
  await expect(page.locator('.andes-event')).toContainText('West strip')
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Download CSV' }).click()
  const csv = (await readFile(await (await download).path(), 'utf8')).trim().split(/\r?\n/)
  expect(csv).toHaveLength(186)
  expect(csv.filter((r) => r.includes('"West",-69.75,5'))).toHaveLength(34)
  expect(csv.find((r) => r.includes('us7000blm2'))).toContain('"West",-69.75,5')
  await page.getByRole('button', { name: '7.0', exact: true }).click()
  await expect(selector).toHaveValue('us7000n05d')
  await expect(selector.locator('option')).toHaveCount(1)
  await expect(page.getByRole('button', { name: 'Next event' })).toBeDisabled()
  await expect(chart.locator('.andes-median')).toHaveCount(1)
  await expect(table.getByText('No events')).toHaveCount(2)
  await page.getByRole('button', { name: /Shallow east/ }).click()
  await expect(selector).toHaveValue('us7000ckx5')
  await page.getByRole('button', { name: 'Reset study' }).click()
  await expect(page.getByLabel('Show median depths')).not.toBeChecked()
  await expect(page.getByRole('button', { name: '70° W', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.getByRole('button', { name: 'Bookmark Beneath the Andes' }).click()
  await page.getByRole('textbox', { name: 'Field notes' }).fill('I found an exception in the east.')
  await page.getByRole('button', { name: 'Mark study complete' }).click()
  await page.goto('./#/progress')
  await page.reload()
  await expect(page.locator('main')).toContainText(
    'Study complete. Revisit your earthquake profile.',
  )
  await expect(page.locator('.quick-links')).toContainText('I found an exception in the east.')
  await page.goto('./#/saved')
  await page.getByRole('button', { name: 'Studies' }).click()
  await expect(page.locator('.quick-links')).toContainText('Beneath the Andes')
})

test('reopen a shared Andes experiment on a small screen without transferring a note', async ({
  page,
  browser,
  baseURL,
}) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', { value: undefined }),
  )
  await page.goto(
    './?token=private#/case/andes?min=4&event=invalid&medians=1&boundary=23&note=private',
  )
  const select = page.getByLabel('Earthquake by UTC date')
  await expect(select).toHaveValue('us7000n05d')
  await expect(page.locator('.andes-controls')).toContainText('185 of 185')
  await expect(page.locator('table')).toContainText('28.56 km')
  await page.getByRole('button', { name: '6.0', exact: true }).click()
  await select.selectOption('us7000blm2')
  await page.getByRole('button', { name: '69.75° W', exact: true }).click()
  await page.getByRole('textbox', { name: 'Field notes' }).fill('I am studying privately.')
  await page.getByRole('button', { name: 'Copy study link' }).click()
  const url = await page.getByLabel('Link to copy').inputValue()
  expect(url).not.toContain('private')
  expect(new URL(url).hash).toBe('#/case/andes?min=6.0&boundary=-69.75&event=us7000blm2&medians=1')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  const peer = await browser.newPage({ baseURL })
  try {
    await peer.goto(url)
    await expect(peer.getByLabel('Earthquake by UTC date')).toHaveValue('us7000blm2')
    await expect(peer.locator('.andes-event')).toContainText('West strip')
    await expect(peer.locator('.andes-controls')).toContainText('20 of 185')
    await expect(peer.getByLabel('Show median depths')).toBeChecked()
    await expect(peer.getByRole('textbox', { name: 'Field notes' })).toHaveValue('')
  } finally {
    await peer.close()
  }
})
