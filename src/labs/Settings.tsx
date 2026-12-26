import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react'
import { CopyLink } from '../components/Notebook'
import { encode, parseSetting, experimentURL, type Check } from './parameters'
import type { PathId } from '../course'

type Run = { initial: URLSearchParams; current: URLSearchParams }
const Context = createContext<Run | null>(null)
export function useSetting<T>(name: string, initial: T, allow: Check) {
  const run = useContext(Context)!
  const [value, set] = useState<T>(() => parseSetting(run.initial.get(name), initial, allow))
  useLayoutEffect(() => {
    if (value !== null) run.current.set(name, encode(value))
    else run.current.delete(name)
    return () => {
      run.current.delete(name)
    }
  }, [name, run, value])
  return [value, set] as const
}

export function Settings({ id, children }: { id: PathId; children: ReactNode }) {
  const [run] = useState<Run>(() => {
    const prefix = '#/lab/' + id + '?'
    const query =
      location.hash.startsWith(prefix) && location.hash.length <= 2500
        ? location.hash.slice(prefix.length)
        : ''
    return { initial: new URLSearchParams(query), current: new URLSearchParams() }
  })
  return (
    <Context.Provider value={run}>
      {children}
      <div className="setup-link">
        <CopyLink
          label="Copy experiment link"
          link={() => experimentURL(location.href, id, run.current)}
        />
        <small>
          {id === 'maps'
            ? 'Includes both markers and the map view. Check coordinates before sharing.'
            : 'Includes the current settings. Notes and progress stay private.'}
        </small>
      </div>
    </Context.Provider>
  )
}
