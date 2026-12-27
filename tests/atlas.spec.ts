import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { paths } from '../src/course/paths'
import { cases } from '../src/cases/catalogue'
import { skillIds } from '../src/practice/skills'
import { parseBook } from '../src/course/parse'
import { duration, type FilmId } from '../src/course/films'
import { trips } from '../src/course/trips'
import { landmarks } from '../src/course/places'
import AxeBuilder from '@axe-core/playwright'

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const checkHeading = (page: Page, name: string) =>
  expect(page.getByRole('heading', { level: 1 })).toHaveText(name)

test('all 96 lesson routes open with their own exercise, correct answer and no broken internal destinations', async ({
  page,
}) => {
  test.setTimeout(150000)
  const failures: string[] = []
  page.on('pageerror', (e) => failures.push(e.message))
  const found = new Set<string>()
  const valid = new Set([
    '',
    'plan',
    'glossary',
    'saved',
    'review',
    'progress',
    'labs',
    'atlas',
    'practice',
    ...skillIds.map((id) => 'practice/' + id),
    'case/andes',
    ...cases.map((c) => 'case/' + c.id),
    'community',
    'trips',
    ...trips.map((t) => 'trip/' + t.id),
  ])
  for (const p of paths) {
    for (const type of ['lab', 'path', 'project']) valid.add(type + '/' + p.id)
    const lessons = parseBook(p.id, await readFile('docs/course/' + p.id + '.md', 'utf8'))
    for (const l of lessons) {
      valid.add('lesson/' + l.id)
      await page.goto('./#/lesson/' + l.id)
      await checkHeading(page, l.title)
      const detail = await page.evaluate(() => ({
        question: document.querySelector('.quiz h2')?.textContent,
        exercise: document.querySelector('.task p')?.textContent,
        activity: document.querySelector('.mini-lab > p')?.textContent,
        observation: document.querySelector('.mini-lab details p')?.textContent,
        reading: [...document.querySelectorAll('.reading-section p')].map((p) => p.textContent),
        code: [...document.querySelectorAll('.reading-section code')].map((el) => el.textContent),
        cells: [...document.querySelectorAll('.investigation tbody tr')].map((tr) =>
          [...tr.children].map((td) => td.textContent),
        ),
        steps: [...document.querySelectorAll('.investigation li')].map((li) => ({
          prompt: li.querySelector('p')?.textContent,
          answer: [...li.querySelectorAll('details p')].map((p) => p.textContent),
          open: li.querySelector('details')?.open,
        })),
        destination: document.querySelector('.mini-lab a')?.getAttribute('href'),
        links: [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#/"]')].map((a) =>
          a.hash.slice(2),
        ),
      }))
      expect(detail.question).toBe(l.question)
      expect(detail.exercise).toBe(l.task)
      expect(detail.activity).toBe(l.activity.prompt)
      expect(detail.observation).toBe(l.activity.observation)
      expect(detail.reading).toEqual(l.reading.flatMap((s) => s.paragraphs))
      expect(detail.code).toEqual(l.reading.flatMap((s) => (s.code ? [s.code] : [])))
      expect(detail.cells).toEqual(l.problem.rows)
      expect(detail.steps).toEqual(
        l.problem.steps.map(({ prompt, answer }) => ({ prompt, answer, open: false })),
      )
      expect(detail.destination).toBe('#/' + l.activity.route)
      detail.links.forEach((k) => found.add(k))
      // Exercise every choice without scrolling through each lesson.
      for (const check of [l, l.challenge]) {
        if (!check) continue
        if (check === l.challenge)
          await button(page, 'Try a challenge').evaluate((el: HTMLButtonElement) => el.click())
        await expect(page.locator('.quiz h2')).toHaveText(check.question)
        for (const i of [(check.answer + 1) % 3, (check.answer + 2) % 3, check.answer]) {
          const option = page.locator('.options button').nth(i)
          await expect(option).toContainText(check.choices[i])
          await option.evaluate((el: HTMLButtonElement) => el.click())
          await expect(page.locator('.feedback p')).toHaveText(check.feedback[i])
        }
        await expect(page.locator('.feedback.yes')).toContainText(check.feedback[check.answer])
      }
    }
  }
  await page.goto('./#/progress')
  await expect(page.locator('.record-grid')).toContainText('96/96')
  expect([...found].filter((k) => !valid.has(k))).toEqual([])
  expect(failures).toEqual([])
})

test('each lab changes its model, exports the data and resets', async ({ page }) => {
  test.setTimeout(100000)
  for (const p of paths) {
    await page.goto('./#/lab/' + p.id)
    await checkHeading(page, p.lab)
    const plot = page.locator('.plot')
    await expect(plot).toBeVisible()
    const lab = page.locator('.workbench')
    const values = page.locator('.stats')
    await expect(values).toBeVisible()
    const initial = await values.innerText()
    const before = await lab.innerText()
    if (p.id === 'patterns') await button(page, 'Constant').click()
    else if (p.id === 'routing')
      await page.getByLabel('River crossings').selectOption('North closed')
    else {
      const slider = page.getByRole('slider').first()
      const left = await slider.getAttribute('min')
      await slider.press((await slider.inputValue()) === left ? 'End' : 'Home')
    }
    await expect.poll(() => lab.innerText(), { message: p.id }).not.toEqual(before)
    await expect(values).not.toContainText('NaN')
    const d = page.waitForEvent('download')
    await button(page, 'Download CSV').click()
    const csv = await readFile(await (await d).path(), 'utf8')
    expect(csv).not.toMatch(/NaN|Infinity|undefined/)
    expect(csv.split(/\r?\n/).filter(Boolean).length).toBeGreaterThan(1)
    await button(page, 'Reset lab').click()
    await expect.poll(() => values.innerText()).toEqual(initial)
    await button(page, 'Mark lab complete').click()
    await expect(button(page, 'Lab complete · Undo')).toBeVisible()
  }
  await page.goto('./#/progress')
  await expect(page.locator('.record-grid')).toContainText('12/12Labs')
})

test('change the viewpoint, measure a crossing, trace a route and close bridges', async ({
  page,
}) => {
  await page.goto('./#/lab/maps')
  const world = page.locator('.world')
  await expect(world).toBeVisible()
  const d = () =>
    world.locator('path').evaluateAll((elements) =>
      elements
        .map((e) => e.getAttribute('d'))
        .join('')
        .slice(0, 25000),
    )
  const first = await d()
  const box = (await world.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.42, { steps: 5 })
  await page.mouse.up()
  await expect.poll(d).not.toEqual(first)
  await page.getByLabel('Jump to a place').selectOption('Quito')
  await expect(page.locator('.stats')).toContainText('Ecuador')
  const km = await page.locator('.stats strong').first().textContent()
  for (const name of ['Mercator', 'Equal Earth']) {
    await button(page, name).click()
    await expect(world).toHaveAttribute('aria-label', new RegExp(name))
    await expect(page.locator('.stats strong').first()).toHaveText(km!)
  }
  await button(page, 'Mercator').click()
  // The Greenland comparison needs the north coast, above 83° N, inside the crop.
  const greenland = world.locator('path').filter({ hasText: /^Greenland$/ })
  expect(await greenland.evaluate((p: SVGGraphicsElement) => p.getBBox().y)).toBeGreaterThan(15)
  await page.goto('./#/lab/routing')
  await expect(page.locator('.stats')).toContainText('12 min')
  await button(page, 'Trace search').click()
  await button(page, 'Next step').click()
  await expect(page.locator('.caption')).toContainText('Settled · A')
  await page.getByLabel('River crossings').selectOption('North closed')
  await expect(page.locator('.stats')).toContainText('13 min')
  await page.getByLabel('River crossings').selectOption('Both closed')
  await expect(page.locator('.stats')).toContainText('No route')
})

test('the overlay exposes missed area and the SQL download matches the tested file', async ({
  page,
}) => {
  await page.goto('./#/lab/gis?coverage=Overlap&radius=250&cell=100%20m')
  await expect(page.locator('.stats')).toContainText('2 / 8')
  await expect(page.locator('.stats')).toContainText('0 ha')
  await expect(page.getByText(/no cell centre lies/)).toBeVisible()
  await page.getByText('Check the area estimate', { exact: true }).click()
  await expect(page.locator('.knobs details')).toContainText('2.0438 ha')
  await button(page, '20 m').click()
  await expect(page.locator('.stats')).toContainText('1.92 ha')
  await expect(page.getByText(/no cell centre lies/)).toHaveCount(0)
  await page.goto('./#/lab/databases')
  const d = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download SQL exercise' }).click()
  expect(await readFile(await (await d).path(), 'utf8')).toEqual(
    await readFile('examples/spatial-search.sql', 'utf8'),
  )
})
test('terrain contours use elevations and D8 uses unexaggerated distances', async ({ page }) => {
  await page.goto('./#/lesson/terrain-03')
  await button(page, 'Run experiment here').click()
  await button(page, 'Plan').click()
  const map = page.locator('.contours')
  const layers = map.locator('path')
  const signature = () => layers.evaluateAll((paths) => paths.map((path) => path.getAttribute('d')))
  await expect(layers).toHaveCount(7)
  await expect(map.locator('text')).toHaveText(['100', '200', '300', '400'])
  const original = await signature()
  const source = page.locator('.stats')
  await expect(source).toContainText('353 m')
  await expect(source).toContainText('183 m')
  await page.getByRole('slider', { name: 'Light direction' }).press('Home')
  expect(await signature()).toEqual(original)
  await button(page, '25 m').click()
  await expect(layers).toHaveCount(14)
  await button(page, 'Off').click()
  await expect(map).toHaveCount(0)
  await page.getByText('Check the first step', { exact: true }).click()
  const table = page.getByRole('table', { name: 'D8 neighbours at the source' })
  await expect(table.locator('tbody tr')).toHaveCount(8)
  await expect(table.locator('tr').filter({ hasText: '→ E' })).toContainText('56%')
  await button(page, 'Relief').click()
  await page.getByRole('slider', { name: 'Vertical exaggeration' }).press('End')
  await expect(source).toContainText('183 m')
  await page.getByRole('slider', { name: 'Source column' }).press('Home')
  await expect(page.getByText(/grid edge\. The trace stops/)).toBeVisible()
})

test('world atlas filters regions, rotates and quizzes without revealing the name', async ({
  page,
}) => {
  await page.goto('./#/atlas')
  await expect(page.getByLabel('Atlas entry').locator('option')).toHaveCount(landmarks.length)
  await page.getByRole('combobox', { name: 'Region' }).selectOption('South America')
  await button(page, 'Next place').click()
  await expect(page.locator('.knobs h2')).toHaveText('Andes')
  await button(page, 'Centre on A').click()
  await expect(page.locator('.world')).toHaveAttribute('aria-label', /Globe/)
  await button(page, 'Quiz').click()
  const answers = page.locator('.options button')
  await expect(answers).toHaveCount(4)
  await answers.first().click()
  await expect(page.locator('.options .right')).toHaveCount(1)
  await button(page, 'Next place').click()
  await expect(page.locator('.options .right')).toHaveCount(0)
  await expect(page.locator('.knobs')).toContainText(/Score · [01] \/ 1/)
})

test('search reaches mapped places and the atlas counts borders, including disconnected areas', async ({
  page,
}) => {
  await page.goto('./')
  await button(page, 'Search').click()
  const input = page.getByRole('searchbox')
  await input.fill('Brazil')
  await page.getByRole('dialog').getByRole('link', { name: 'Borders Brazil' }).click()
  const start = page.getByRole('combobox', { name: 'Starting area' })
  await expect(start).toHaveValue('Brazil')
  await expect(start.locator('option')).toHaveCount(177)
  await expect(page.locator('.neighbours button')).toHaveCount(10)
  await expect(button(page, 'France')).toBeVisible()
  const destination = page.getByRole('combobox', { name: 'Find the fewest border steps to' })
  await destination.selectOption('Ecuador')
  await expect(page.locator('.knobs')).toContainText('2 border steps')
  await destination.selectOption('Japan')
  await expect(page.locator('.knobs')).toContainText('No shared-border chain')
  await button(page, 'Show all neighbours').click()
  await button(page, 'Peru').click()
  await expect(start).toHaveValue('Peru')
  await button(page, 'Centre on area').click()
  await expect(page.getByRole('slider', { name: 'Globe zoom' })).toBeVisible()
  await button(page, 'Search').click()
  await input.fill('Amazon Basin')
  await input.press('Enter')
  await expect(page.locator('.knobs h2')).toHaveText('Amazon Basin')
})

test('the films, transcripts, timed text and all recordings are playable', async ({ page }) => {
  test.setTimeout(80000)
  for (const id of ['intro', ...trips.map((t) => t.id)] as FilmId[]) {
    await page.goto(id === 'intro' ? './#/trips' : './#/trip/' + id)
    const video = page.locator('video')
    await expect(video.locator('source').first()).toHaveAttribute('src', './media/' + id + '.mp4')
    await expect(video.locator('source').last()).toHaveAttribute('src', './media/' + id + '.webm')
    await expect(page.locator('.transcript summary')).toBeVisible()
    await page.locator('.transcript summary').click()
    await expect(page.locator('.transcript p').first()).toBeVisible()
    const sizes = await page.locator('video,audio').evaluateAll(async (list) => {
      return Promise.all(
        list.map(async (element) => {
          const media = element as HTMLMediaElement
          media.muted = true
          if (media instanceof HTMLVideoElement) media.textTracks[0].mode = 'hidden'
          await media.play()
          media.pause()
          return [media.duration, media instanceof HTMLVideoElement ? media.videoWidth : 0]
        }),
      )
    })
    const movie = sizes.find(([, width]) => width > 0)
    expect(movie?.[0]).toBeCloseTo(duration(id), 0)
    expect(movie?.[1]).toBe(1280)
    if (id === 'intro') {
      expect(sizes).toHaveLength(4)
      const audio = sizes.filter(([, width]) => width === 0)
      expect(audio).toHaveLength(3)
      for (const [i, [length]] of audio.entries()) expect(length).toBeCloseTo([33, 33, 16][i], 0)
    }
    await expect
      .poll(() => video.evaluate((node: HTMLVideoElement) => node.textTracks[0].cues?.length ?? 0))
      .toBeGreaterThan(0)
  }
})

test('the open-format film alternatives decode in Chromium', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Dedicated WebM fallback check.')
  await page.goto('./#/trips')
  await page.locator('video').waitFor()
  for (const id of ['intro', ...trips.map((t) => t.id)] as FilmId[]) {
    const info = await page.evaluate(async (id) => {
      const video = document.createElement('video')
      video.muted = true
      video.src = './media/' + id + '.webm'
      await video.play()
      video.pause()
      return [video.duration, video.videoWidth]
    }, id)
    expect(info[0]).toBeCloseTo(duration(id), 0)
    expect(info[1]).toBe(1280)
  }
})

test('representative routes meet automated WCAG checks and fit a narrow display', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'Run the automated accessibility scan once.')
  test.setTimeout(130000)
  const routes = [
    '',
    'path/maps',
    'lesson/maps-01',
    'project/maps',
    'labs',
    'trips',
    'trip/alpine',
    'atlas',
    'atlas?area=Brazil',
    'practice',
    'glossary',
    'case/seasons',
    'case/windows',
    'case/water',
    'case/andes',
    'community',
    'saved',
    'progress',
    'plan',
    'review',
    ...paths.map((p) => 'lab/' + p.id),
  ]
  for (const url of routes) {
    await page.goto('./#/' + url)
    await page
      .locator(
        url.startsWith('lab/')
          ? '.plot'
          : url === 'practice'
            ? '.numeric'
            : url.startsWith('atlas')
              ? '.world'
              : 'h1',
      )
      .waitFor()
    await page.evaluate(() => document.fonts.ready)
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect
      .soft(
        result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
        url,
      )
      .toEqual([])
    await page.setViewportSize({ width: 320, height: 796 })
    expect
      .soft(await page.evaluate(() => document.documentElement.scrollWidth), url)
      .toBeLessThanOrEqual(320)
    await page.setViewportSize({ width: 1360, height: 920 })
  }
})
