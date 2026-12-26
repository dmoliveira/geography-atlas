// The learner chooses when to save or refresh a copy from My progress.
// Never cache personal records, other projects on this origin or external URLs.
const root = self.registration.scope
const cacheName = 'terralab-files-v1:' + root

self.addEventListener('install', (event) => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

async function partial(response, range) {
  // Media players request individual byte ranges when seeking in a cached file.
  const match = /^bytes=(\d*)-(\d*)$/.exec(range)
  if (!match || (!match[1] && !match[2])) return response
  const data = await response.arrayBuffer()
  const length = data.byteLength
  const suffix = !match[1]
  const start = suffix ? Math.max(0, length - Number(match[2])) : Number(match[1])
  const end = suffix || !match[2] ? length - 1 : Math.min(Number(match[2]), length - 1)
  if (start > end || start >= length) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + length } })
  }
  return new Response(data.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': response.headers.get('Content-Type') || 'application/octet-stream',
      'Accept-Ranges': 'bytes',
      'Content-Length': String(end - start + 1),
      'Content-Range': 'bytes ' + start + '-' + end + '/' + length,
    },
  })
}

async function serve(request, url) {
  const shell = url.href === root || url.href === root + 'index.html'
  // Hashed code and fonts are immutable. Serve saved films locally so scrubbing
  // through a video doesn't keep fetching over a slow connection.
  const cacheFirst =
    !self.navigator.onLine ||
    url.href.startsWith(root + 'assets/') ||
    url.href.startsWith(root + 'media/')
  async function local() {
    const stored = await caches.match(shell ? root : url.href, { cacheName })
    if (!stored) return
    if (request.headers.has('Range')) return partial(stored, request.headers.get('Range'))
    return stored
  }
  if (cacheFirst) {
    const copy = await local()
    if (copy) return copy
  }
  let result
  try {
    result = await fetch(request)
    if (result.ok || result.type === 'opaqueredirect' || result.status === 416) return result
  } catch {
    /* A network miss is normal during offline study. */
  }
  return (await local()) ?? result ?? Response.error()
}

self.addEventListener('fetch', (event) => {
  const request = event.request
  const url = new URL(request.url)
  url.hash = ''
  if (
    request.method !== 'GET' ||
    !url.href.startsWith(root) ||
    url.search ||
    url.href === root + 'offline.json' ||
    url.href === root + 'course-worker.js'
  )
    return
  event.respondWith(serve(request, url))
})
