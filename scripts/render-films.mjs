// Run after installing Chromium for Playwright. ffmpeg needs libx264, libvpx-vp9 and libopus.
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import { chromium } from '@playwright/test'
import { createServer } from 'vite'
const server = await createServer({ server: { host: '127.0.0.1', port: 0 }, logLevel: 'error' })
await server.listen()
const browser = await chromium.launch()
try {
  const tab = await browser.newPage()
  tab.on('pageerror', (err) => console.error(err.message))
  await tab.goto(server.resolvedUrls.local[0] + 'scripts/films.html')
  await tab.waitForFunction(() => !!window.cuts)
  const cuts = await tab.evaluate(() => window.cuts)
  const fps = 24
  const stamp = (t) => '00:00:' + String(t).padStart(2, '0') + '.000'
  for (const [id, shots] of Object.entries(cuts)) {
    if (process.argv.length > 2 && !process.argv.slice(2).includes(id)) continue
    const length = shots.reduce((sum, s) => sum + s[0], 0)
    const prefix = 'public/media/' + id
    let offset = 0
    const captions = shots.map(([dt, title]) => {
      const start = offset
      offset += dt
      return (
        stamp(start) +
        ' --> ' +
        stamp(offset) +
        '\n' +
        title +
        (id === 'alpine'
          ? start === 0
            ? ' [Ice cracking and splashing]'
            : ' [Glacier rumble and water]'
          : '')
      )
    })
    writeFileSync(prefix + '.vtt', 'WEBVTT\n\n' + captions.join('\n\n') + '\n')
    const stream = spawn(
      'ffmpeg',
      [
        '-v',
        'error',
        '-y',
        '-f',
        'image2pipe',
        '-framerate',
        String(fps),
        '-c:v',
        'mjpeg',
        '-i',
        'pipe:0',
        ...(id === 'alpine'
          ? ['-i', 'public/media/ice.mp3', '-c:a', 'aac', '-b:a', '128k']
          : ['-an']),
        '-c:v',
        'libx264',
        '-preset',
        'fast',
        '-crf',
        '20',
        '-pix_fmt',
        'yuv420p',
        '-movflags',
        '+faststart',
        '-t',
        String(length),
        prefix + '.mp4',
        ...(id === 'alpine' ? ['-c:a', 'libopus', '-b:a', '96k'] : ['-an']),
        '-c:v',
        'libvpx-vp9',
        '-row-mt',
        '1',
        '-threads',
        '4',
        '-speed',
        '4',
        '-b:v',
        '0',
        '-crf',
        '30',
        '-pix_fmt',
        'yuv420p',
        '-t',
        String(length),
        prefix + '.webm',
      ],
      { stdio: ['pipe', 'ignore', 'inherit'] },
    )
    const closed = once(stream, 'close')
    try {
      for (let f = 0; f < length * fps; f++) {
        const frame = await tab.evaluate(([id, t]) => window.renderFilm(id, t), [id, f / fps])
        if (!stream.stdin.write(Buffer.from(frame, 'base64'))) await once(stream.stdin, 'drain')
      }
    } finally {
      stream.stdin.end()
    }
    if ((await closed)[0] !== 0) throw Error('Video encode failed for ' + id)
    console.log(id, length + ' s', length * fps + ' frames')
  }
} finally {
  await browser.close()
  await server.close()
}
