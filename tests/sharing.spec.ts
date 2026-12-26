import { test, expect } from '@playwright/test'
import { paths } from '../src/course/paths'

test('all 12 experiments reproduce a changed setup in a fresh profile, without journal data', async ({
  page,
  baseURL,
  browser,
}) => {
  test.setTimeout(100000)
  // Exercise the manual copy fallback, independent of operating-system clipboard permissions.
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', { value: undefined }),
  )
  const receiver = await browser.newPage({ baseURL })
  try {
    for (const path of paths) {
      await page.goto('./#/lab/' + path.id)
      const lab = page.locator('.workbench')
      await expect(lab).toBeVisible()
      const original = await lab.innerText()
      await page.getByRole('textbox', { name: 'Field notes' }).fill('private note ' + path.id)
      if (path.id === 'patterns') {
        await page.locator('.pixel-grid button').nth(8).click()
        await page.getByRole('button', { name: 'Queen' }).click()
      } else if (path.id === 'routing') {
        await page.getByLabel('River crossings').selectOption('North closed')
        await page.getByRole('button', { name: 'Trace search' }).click()
        await page.getByRole('button', { name: 'Next step' }).click()
      } else if (path.id === 'people') {
        await page.getByRole('button', { name: 'Rate', exact: true }).click()
        await page.getByRole('slider').first().press('End')
      } else {
        const slider = page.getByRole('slider').first()
        const min = await slider.getAttribute('min')
        await slider.press((await slider.inputValue()) === min ? 'End' : 'Home')
      }
      await expect.poll(() => lab.innerText()).not.toEqual(original)
      const changed = await lab.innerText()
      await page.getByRole('button', { name: 'Copy experiment link' }).click()
      const url = await page.getByLabel('Link to copy').inputValue()
      expect(url).toContain('#/lab/' + path.id + '?')
      expect(url).not.toContain('private')
      await receiver.goto(url)
      await expect
        .poll(() => receiver.locator('.workbench').innerText(), { message: path.id })
        .toBe(changed)
      await expect(receiver.getByRole('textbox', { name: 'Field notes' })).toHaveValue('')
      await receiver.getByRole('button', { name: 'Reset lab' }).click()
      await expect.poll(() => receiver.locator('.workbench').innerText()).toBe(original)
      await expect(receiver).toHaveURL('./#/lab/' + path.id)
    }
  } finally {
    await receiver.close()
  }
})

test('a malformed lab link cannot seed an invalid model or leak unrelated URL values', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', { value: undefined }),
  )
  await page.goto('./#/lab/routing?bridges=wrong&from=X&step=50000&notes=unrelated')
  await expect(page.locator('.stats')).toContainText('12 min')
  await page.getByRole('button', { name: 'Copy experiment link' }).click()
  const link = await page.getByLabel('Link to copy').inputValue()
  expect(link).not.toMatch(/wrong|from=X|50000|notes|unrelated/)
  await page.goto('./#/lab/terrain?cell=-5&scale=-3&view=unknown')
  await expect(page.locator('.stats')).toContainText('353 m')
  await expect(page.locator('.plot polygon')).toHaveCount(1568)
})
