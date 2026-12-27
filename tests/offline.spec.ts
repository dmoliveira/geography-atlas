import { test, expect } from '@playwright/test'

test('optional download supports a fresh offline page, media seeking, notes and safe removal', async ({
  playwright,
  baseURL,
  browserName,
}) => {
  test.setTimeout(145000)
  // Private WebKit contexts clear their cache as soon as the last tab closes.
  // Use a temporary disk profile, discarded on close, like a student's regular browser.
  const context = await playwright[browserName].launchPersistentContext('', { baseURL })
  try {
    const page = await context.newPage()
    await page.goto('./#/progress')
    const offline = page.getByRole('region', { name: 'Offline study' })
    await expect(offline).toBeVisible()
    const enabled = await page.evaluate(() => 'serviceWorker' in navigator && 'caches' in window)
    if (!enabled) {
      await expect(offline).toContainText('Offline copies require')
      return
    }
    // Each test is isolated. Visiting the progress page must not enrol anyone.
    expect(
      await page.evaluate(async () => !!(await navigator.serviceWorker.getRegistration())),
    ).toBe(false)
    const save = offline.getByRole('button', { name: /Save offline/ })
    await save.click()
    await expect(offline).toContainText('Ready to study offline.', { timeout: 65000 })
    await expect(offline.getByRole('button', { name: 'Refresh offline copy' })).toBeVisible()
    // Check the worker's response to a raw byte request separately from native
    // video playback. Firefox's simulated offline mode blocks no-store fetches.
    await page.evaluate(async () => {
      if (!navigator.serviceWorker.controller)
        await new Promise<void>((resolve) =>
          navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), {
            once: true,
          }),
        )
    })
    const range = await page.evaluate(async () => {
      const blocks = []
      for (const part of ['bytes=30-99', 'bytes=-10', 'bytes=999999999-']) {
        const res = await fetch('./media/alpine.mp4', {
          headers: { Range: part },
          cache: 'no-store',
        })
        blocks.push([res.status, (await res.arrayBuffer()).byteLength])
      }
      return blocks
    })
    expect(range).toEqual([
      [206, 70],
      [206, 10],
      [416, 0],
    ])
    await page.close()
    await context.setOffline(true)
    const tab = await context.newPage()
    try {
      await tab.goto('./#/atlas?area=Brazil&to=Ecuador')
      await expect(tab.locator('.knobs')).toContainText('2 border steps')
      await tab.goto('./#/glossary?term=climate-03')
      await expect(tab.locator('.term-dictionary')).toContainText('Albedo')
      await tab.goto('./#/lesson/maps-01')
      await expect(tab.locator('.campus')).toBeVisible()
      await expect(tab.locator('.investigation table')).toContainText('East gate')
      await tab.getByText('Check step 2', { exact: true }).click()
      await expect(tab.locator('.investigation details[open]')).toContainText('115 m')
      await tab.getByRole('textbox', { name: 'Field notes' }).fill('From my offline copy')
      await tab.goto('./#/practice/design-04')
      await expect(tab.locator('.problem-banner')).toContainText('Balancing two priorities')
      await tab.goto('./#/lab/routing?bridges=North+closed')
      await expect(tab.locator('.stats')).toContainText('13 min')
      await tab.goto('./#/case/andes?medians=1')
      await expect(tab.getByRole('table', { name: 'Depth by longitude strip' })).toContainText(
        '189.33 km',
      )
      await tab.goto('./#/case/windows')
      await expect(tab.locator('.city-results')).toContainText('Dec–Feb')
      await tab.goto('./#/trip/alpine')
      await expect(tab.locator('video')).toBeVisible()

      const info = await tab.locator('video').evaluate(async (video: HTMLVideoElement) => {
        video.muted = true
        await video.play()
        video.currentTime = 12
        await new Promise<void>((resolve) =>
          video.addEventListener('seeked', () => resolve(), { once: true }),
        )
        video.pause()
        return [video.duration, video.currentTime]
      })
      expect(info[0]).toBeCloseTo(33, 0)
      expect(info[1], browserName).toBeGreaterThanOrEqual(11.9)
      await tab.goto('./#/progress')
      const panel = tab.getByRole('region', { name: 'Offline study' })
      await panel.getByRole('button', { name: 'Refresh offline copy' }).click()
      await expect(panel).toContainText('could not be saved')
      await expect(panel.getByRole('button', { name: 'Remove offline copy' })).toBeVisible()
    } finally {
      await context.setOffline(false)
    }
    await tab.goto('./#/progress')
    const copy = tab.getByRole('region', { name: 'Offline study' })
    await copy.getByRole('button', { name: 'Refresh offline copy' }).click()
    await expect(copy).toContainText('Ready to study offline.', { timeout: 65000 })
    await copy.getByRole('button', { name: 'Remove offline copy' }).click()
    await expect(copy).toContainText('Offline copy removed')
    await tab.reload()
    await expect(tab.locator('.quick-links')).toContainText('From my offline copy')
    await expect(copy.getByRole('button', { name: /Save offline/ })).toBeVisible()
    expect(
      await tab.evaluate(async () =>
        (await caches.keys()).filter((k) => k.startsWith('terralab-files-')),
      ),
    ).toEqual([])
  } finally {
    await context.close()
  }
})
