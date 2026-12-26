// Make README previews from the current SVG labs at a common aspect ratio.
import { chromium } from '@playwright/test'
import { createServer } from 'vite'
const server = await createServer({ server: { host: '127.0.0.1', port: 0 }, logLevel: 'error' })
await server.listen()
try {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({
      reducedMotion: 'reduce',
      viewport: { width: 1360, height: 1024 },
    })
    await page.goto(server.resolvedUrls.local[0])
    await page.addStyleTag({
      content:
        '.workbench .plot {box-sizing:border-box; flex:none; width:720px; height:470px; padding:12px; margin:auto} .workbench .plot>svg{height:100%;width:100%}',
    })
    for (const [name, params] of [
      ['maps', '?center=%5B-15%2C18%5D&a=%5B-46.63%2C-23.55%5D&b=%5B-0.13%2C51.51%5D'],
      ['terrain', ''],
      ['routing', ''],
    ]) {
      await page.goto(server.resolvedUrls.local[0] + '#/lab/' + name + params)
      const plot = page.locator('.workbench .plot')
      await plot.locator('svg').first().waitFor()
      await page.evaluate(() => document.fonts.ready)
      await plot.screenshot({ path: 'docs/images/' + name + '.jpg', type: 'jpeg', quality: 93 })
    }
    await page.goto(server.resolvedUrls.local[0] + '#/case/andes?medians=1')
    const chart = page.locator('.andes-board')
    await chart.waitFor()
    await page.evaluate(() => document.fonts.ready)
    await chart.screenshot({ path: 'docs/images/andes.jpg', type: 'jpeg', quality: 92 })
  } finally {
    await browser.close()
  }
} finally {
  await server.close()
}
