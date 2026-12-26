import { useEffect, useState } from 'react'
import { CloudDownload, RefreshCw, Trash2 } from 'lucide-react'

const root = new URL('./', location.href).href
const script = new URL('course-worker.js', root).href
const cacheName = 'terralab-files-v1:' + root
const marker = new URL('offline.json', root).href
type Copy = { savedAt: number; bytes: number }
async function registration() {
  const candidate = await navigator.serviceWorker.getRegistration(root)
  if (candidate?.scope !== root) return
  const existing = candidate.active ?? candidate.installing ?? candidate.waiting
  if (existing && existing.scriptURL !== script) throw Error('Scope already in use.')
  return candidate
}
async function savedCopy(): Promise<Copy | null> {
  if (!(await registration())) return null
  const item = await caches.match(marker, { cacheName })
  return item ? await item.json() : null
}
async function saveOffline(): Promise<Copy> {
  const res = await fetch(marker, { cache: 'no-store' })
  if (!res.ok) throw Error('Offline list unavailable')
  const { bytes, files } = await res.json()
  if (
    !Array.isArray(files) ||
    !files.includes('./') ||
    files.length > 250 ||
    !Number.isSafeInteger(bytes) ||
    bytes < 1 ||
    files.some((key) => typeof key !== 'string' || !new URL(key, root).href.startsWith(root))
  )
    throw Error('Invalid file list')
  const previous = await registration()
  const cache = await caches.open(cacheName)
  const requests = files.map(
    (file) => new Request(new URL(file, root), { cache: 'reload', mode: 'same-origin' }),
  )
  let worker: ServiceWorkerRegistration | undefined
  let timer: number | undefined
  try {
    // A single batch preserves the previous files if an asset cannot be fetched.
    await cache.addAll(requests)
    worker = previous ?? (await navigator.serviceWorker.register(script, { scope: root }))
    const active = await Promise.race([
      navigator.serviceWorker.ready,
      new Promise<never>((_, fail) => {
        timer = window.setTimeout(() => fail(Error('Activation timed out')), 20000)
      }),
    ])
    if (active.scope !== root || active.active?.scriptURL !== script)
      throw Error('Offline reader unavailable')
    const copy = { savedAt: Date.now(), bytes }
    await cache.put(marker, new Response(JSON.stringify(copy)))
    const valid = new Set([marker, ...requests.map((request) => request.url)])
    for (const cached of await cache.keys()) if (!valid.has(cached.url)) await cache.delete(cached)
    return copy
  } catch (error) {
    // Avoid leaving a partial download or a worker behind on first installation.
    if (!previous && !(await cache.match(marker))) {
      await worker?.unregister()
      await caches.delete(cacheName)
    }
    throw error
  } finally {
    window.clearTimeout(timer)
  }
}
export function Offline() {
  const [copy, setCopy] = useState<Copy | null>(null)
  const [busy, setBusy] = useState(false)
  const [state, setState] = useState('')
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator) || !('caches' in window)) return
    savedCopy()
      .then((c) => {
        setCopy(c)
        setReady(true)
      })
      .catch(() => setState('Offline storage is unavailable in this browser.'))
  }, [])
  async function run(remove: boolean) {
    if (busy) return
    setBusy(true)
    setState(remove ? 'Removing downloaded files…' : 'Downloading the course. Keep this tab open…')
    try {
      if (remove) {
        const worker = await registration()
        await worker?.unregister()
        await caches.delete(cacheName)
        setCopy(null)
        setState('Offline copy removed. Your learning record is unchanged.')
      } else {
        setCopy(await saveOffline())
        setState('Ready to study offline.')
      }
    } catch {
      setState(
        remove
          ? 'Could not remove the files. Check site storage in browser settings.'
          : 'The copy could not be saved. Check your connection and available browser storage, then try again.',
      )
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="panel transfers" aria-label="Offline study">
      <h2 className="minor">Take the course offline</h2>
      <p>
        Keep lessons, maps, exercises and media in this browser. Refresh your copy online for
        updates. Use a regular window, as private browsing can erase the copy when you close it.
        External readings, discussions and some speech voices need a connection.
      </p>
      {copy && (
        <p className="meta">
          Saved {new Date(copy.savedAt).toLocaleDateString()} · {(copy.bytes / 1e6).toFixed(1)} MB
        </p>
      )}
      {ready ? (
        <div className="actions">
          <button className="btn line" onClick={() => run(false)} disabled={busy}>
            {copy ? (
              <>
                <RefreshCw size={16} />
                Refresh offline copy
              </>
            ) : (
              <>
                <CloudDownload size={17} />
                Save offline · ~16 MB
              </>
            )}
          </button>
          {copy && (
            <button className="textlink danger" onClick={() => run(true)} disabled={busy}>
              <Trash2 size={15} />
              Remove offline copy
            </button>
          )}
        </div>
      ) : (
        !state && (
          <p className="meta">
            Offline copies require the published site and a browser that allows site storage.
          </p>
        )
      )}
      <p role="status" className="meta">
        {state}
      </p>
    </section>
  )
}
