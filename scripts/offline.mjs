// Vite has already finished. List only static assets in the deployment directory.
import { readdirSync, statSync, writeFileSync } from 'node:fs'
const files = readdirSync('dist', { recursive: true })
  .map((name) => name.replaceAll('\\', '/'))
  .filter((name) => statSync('dist/' + name).isFile())
  .filter((name) => !['offline.json', 'course-worker.js', 'social.jpg'].includes(name))
  .sort()
if (!files.includes('index.html') || !files.some((name) => name.endsWith('.js')))
  throw new Error('Build the site first')
const bytes = files.reduce((sum, file) => sum + statSync('dist/' + file).size, 0)
const manifest = { bytes, files: files.map((name) => (name === 'index.html' ? './' : name)) }
writeFileSync('dist/offline.json', JSON.stringify(manifest, null, 2) + '\n')
console.log('Offline package · ' + files.length + ' files · ' + (bytes / 1e6).toFixed(1) + ' MB')
