import { test, expect } from '@playwright/test'

type ReadState = {
  log: string[]
  read: string[]
  end: () => void
  fail: () => void
  reject: boolean
}
declare global {
  interface Window {
    testVoice: ReadState
  }
}

test('read-aloud controls prefer a local voice, respect speed, stop on navigation and handle unavailable speech', async ({
  page,
}) => {
  // This checks the reader contract. A headless browser cannot certify that a
  // particular operating-system voice is installed or intelligible.
  await page.addInitScript(() => {
    const state: ReadState = { log: [], read: [], end: () => {}, fail: () => {}, reject: false }
    window.testVoice = state
    Object.defineProperty(window, 'SpeechSynthesisUtterance', {
      value: class {
        text: string
        constructor(text: string) {
          this.text = text
        }
      },
    })
    Object.defineProperty(window, 'speechSynthesis', {
      value: {
        getVoices: () => [
          { lang: 'en-GB', localService: false, name: 'remote' },
          { lang: 'en-AU', localService: true, name: 'local' },
        ],
        speak: (u: SpeechSynthesisUtterance) => {
          if (state.reject) throw new Error('Speech not available')
          state.log.push(u.voice?.name + ' ' + u.rate)
          state.read.push(u.text)
          state.end = () => u.onend?.(new Event('end') as SpeechSynthesisEvent)
          state.fail = () => u.onerror?.(new Event('error') as SpeechSynthesisErrorEvent)
        },
        resume: () => state.log.push('resume'),
        pause: () => state.log.push('pause'),
        cancel: () => state.log.push('cancel'),
      },
    })
  })
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await page.goto('./#/lesson/maps-01')
  await page.getByRole('textbox', { name: 'Field notes' }).fill('PRIVATE RECORD')
  await page.getByLabel('Reading speed').selectOption('1.25')
  await button('Listen').click()
  await button('Pause').click()
  await button('Resume').click()
  expect(await page.evaluate(() => window.testVoice.log)).toEqual([
    'resume',
    'local 1.25',
    'pause',
    'resume',
  ])
  const spoken = await page.evaluate(() => {
    const state = window.testVoice
    for (let i = 0; i < 300; i++) {
      const before = state.read.length
      state.end()
      if (state.read.length === before) break
    }
    return state.read
  })
  expect(spoken[0]).toContain('Reading your first map')
  expect(spoken.join(' ')).toContain('Try it.')
  expect(spoken.join(' ')).toContain('The question behind the map.')
  expect(spoken.join(' ')).toContain('From, Stop. To, Fence. Length, 40 m.')
  expect(spoken.join(' ')).toContain('Revise the map.')
  expect(spoken.join(' ')).not.toContain('The shortest recorded walk')
  expect(spoken.join(' ')).not.toContain('PRIVATE RECORD')
  expect(spoken.every((s) => s.length < 160)).toBe(true)
  await button('Listen').click()
  await button('Stop reading').click()
  await button('Listen').click()
  await page.goto('./#/lesson/maps-02')
  await expect(button('Listen')).toBeVisible()
  expect(await page.evaluate(() => window.testVoice.log.filter((x) => x === 'cancel').length)).toBe(
    2,
  )
  await button('Listen').click()
  await page.evaluate(() => window.testVoice.fail())
  await expect(page.getByText(/No working speech voice/)).toBeVisible()
  await page.evaluate(() => {
    window.testVoice.reject = true
  })
  await button('Listen').click()
  await expect(button('Listen')).toBeVisible()
  await expect(page.getByText(/No working speech voice/)).toBeVisible()
})

test('a missing speech engine leaves lesson and film text readable', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'speechSynthesis', { value: undefined }),
  )
  await page.goto('./#/lesson/maps-01')
  await expect(page.getByText(/Read-aloud needs/)).toBeVisible()
  await expect(page.locator('article.prose')).toContainText('Imagine arriving')
  await page.goto('./#/trip/alpine')
  await page.locator('.transcript summary').click()
  await expect(page.locator('.transcript')).toContainText('Read-aloud needs')
  await expect(page.locator('.transcript p').first()).toBeVisible()
})
