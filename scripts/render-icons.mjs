// Raster app icons come from the same small vector used in the masthead.
import { readFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'
const logo = await readFile('public/mark.svg', 'utf8')
const b = await chromium.launch()
try {
  const p = await b.newPage()
  await p.setContent(
    '<style>body{margin:0;background:#f9faf6;display:grid;place-items:center;height:100vh}svg{width:88vw}</style>' +
      logo,
  )
  for (const size of [180, 192, 512]) {
    await p.setViewportSize({ width: size, height: size })
    await p.screenshot({ path: 'public/icon-' + size + '.png' })
  }
} finally {
  await b.close()
}
