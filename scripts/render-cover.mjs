import { chromium } from '@playwright/test'
import { createServer } from 'vite'
const server = await createServer({ server: { host: '127.0.0.1', port: 0 }, logLevel: 'error' })
await server.listen()
try {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    await page.goto(server.resolvedUrls.local[0] + 'scripts/cover.html')
    await page.waitForSelector('html[data-ready]')
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(Array.from(document.images, (img) => img.decode()))
    })
    for (const [width, height, path] of [
      [1620, 540, 'docs/images/terralab.jpg'],
      [1200, 630, 'public/social.jpg'],
    ]) {
      await page.setViewportSize({ width, height })
      await page.screenshot({ path, type: 'jpeg', quality: 94 })
    }
  } finally {
    await browser.close()
  }
} finally {
  await server.close()
}
