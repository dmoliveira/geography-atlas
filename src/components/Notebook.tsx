import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { Bookmark, Check, Copy, FileDown, NotebookPen, X } from 'lucide-react'
import { blank, decode, STORAGE_KEY, toggle, type RecordBook } from '../progress'
import { lessons, getLesson } from '../course'

type Action = (change: (book: RecordBook) => RecordBook) => void
type Journal = {
  book: RecordBook
  update: Action
  notify: (msg: string) => void
  volatile: boolean
  damaged: boolean
  replace: (book: RecordBook) => void
}
const Context = createContext<Journal | null>(null)
export function useJournal() {
  return useContext(Context)!
}

function load() {
  try {
    const source = localStorage.getItem(STORAGE_KEY)
    return { book: source ? decode(source) : blank(), volatile: false, damaged: false }
  } catch {
    let damaged = false
    try {
      damaged = !!localStorage.getItem(STORAGE_KEY)
    } catch {
      /* Storage is unavailable. */
    }
    return { book: blank(), volatile: true, damaged }
  }
}

export function JournalProvider({ children }: { children: ReactNode }) {
  const [record, setRecord] = useState(load)
  const [notice, notify] = useState('')
  useEffect(() => {
    if (!notice) return
    const id = window.setTimeout(() => notify(''), 2700)
    return () => clearTimeout(id)
  }, [notice])
  useEffect(() => {
    function receive(e: StorageEvent) {
      if (e.key !== STORAGE_KEY || record.volatile) return
      setRecord(load())
    }
    window.addEventListener('storage', receive)
    return () => window.removeEventListener('storage', receive)
  }, [record.volatile])
  const update: Action = (change) => {
    setRecord((before) => ({ ...before, book: change(before.book) }))
  }
  useEffect(() => {
    if (record.damaged) return
    const data = JSON.stringify(record.book)
    try {
      if (localStorage.getItem(STORAGE_KEY) !== data) localStorage.setItem(STORAGE_KEY, data)
    } catch {
      if (!record.volatile) setRecord((prev) => ({ ...prev, volatile: true }))
    }
  }, [record])
  return (
    <Context.Provider
      value={{
        ...record,
        update,
        notify,
        replace: (book) => setRecord({ book, damaged: false, volatile: false }),
      }}
    >
      {record.volatile && (
        <div className="warning" role="alert">
          {record.damaged
            ? 'Your existing browser record could not be read and has been left untouched.'
            : 'Browser storage is unavailable or full.'}{' '}
          Changes are temporary.{' '}
          <a href="#/progress">{record.damaged ? 'Recover your data' : 'Download a backup'}</a>{' '}
          before leaving.
        </div>
      )}
      {children}
      <div className={'notice ' + (notice ? 'shown' : '')} role="status">
        {notice && (
          <>
            <Check size={17} />
            {notice}
            <button className="bare" aria-label="Dismiss" onClick={() => notify('')}>
              <X size={15} />
            </button>
          </>
        )}
      </div>
    </Context.Provider>
  )
}

export const courseKeys = lessons.map((l) => 'lesson/' + l.id)
export function resume(book: RecordBook) {
  const last = getLesson(book.last.split('/')[1])
  if (last && !book.done.includes('lesson/' + last.id)) return 'lesson/' + last.id
  const start = last ? lessons.indexOf(last) + 1 : 0
  const next = [...courseKeys.slice(start), ...courseKeys.slice(0, start)].find(
    (k) => !book.done.includes(k),
  )
  return next ?? 'progress'
}
export function Save({
  id,
  name,
  compact = true,
}: {
  id: string
  name: string
  compact?: boolean
}) {
  const { book, update, notify } = useJournal()
  const saved = book.saved.includes(id)
  const label = (saved ? 'Remove bookmark for ' : 'Bookmark ') + name
  return (
    <button
      title={label}
      className={compact ? 'icon save' : 'btn line'}
      aria-label={compact ? label : (saved ? 'Saved' : 'Save') + ' · ' + label}
      aria-pressed={saved}
      onClick={() => {
        update((s) => ({ ...s, saved: toggle(s.saved, id) }))
        notify(saved ? 'Removed from bookmarks' : 'Saved to bookmarks')
      }}
    >
      <Bookmark
        size={compact ? 18 : 17}
        strokeWidth={1.85}
        fill={saved ? 'currentColor' : 'none'}
      />
      {!compact && (saved ? 'Saved' : 'Save')}
    </button>
  )
}
export function Note({
  id,
  prompt = 'What did you notice? Record your reasoning or sketch your next test.',
}: {
  id: string
  prompt?: string
}) {
  const { book, update, volatile } = useJournal()
  const value = book.notes[id] ?? ''
  return (
    <section
      className="note panel"
      id={id.startsWith('lesson/') ? 'lesson-notes' : undefined}
      tabIndex={id.startsWith('lesson/') ? -1 : undefined}
    >
      <label htmlFor={'note-' + id} className="strong flex">
        <NotebookPen size={20} /> Field notes
      </label>
      <textarea
        id={'note-' + id}
        placeholder={prompt}
        maxLength={12000}
        rows={5}
        value={value}
        onChange={(e) => {
          const text = e.currentTarget.value
          update((s) => {
            const notes = { ...s.notes }
            if (text) notes[id] = text
            else delete notes[id]
            return { ...s, notes }
          })
        }}
      />
      <div className="paper-note">{value}</div>
      <small>
        {volatile ? 'Session only' : value ? 'Saved in this browser' : 'Private to this browser'} ·{' '}
        {value.length.toLocaleString()} / 12,000
      </small>
    </section>
  )
}
export function download(name: string, value: string, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([value], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 3000)
}
export function CSV({
  name,
  rows,
  label = 'Download CSV',
}: {
  name: string
  rows: (number | string)[][]
  label?: string
}) {
  return (
    <button
      className="textlink"
      onClick={() =>
        download(
          'terralab-' + name + '.csv',
          rows
            .map((row) =>
              row
                .map((cell) =>
                  typeof cell === 'string' ? '"' + cell.replaceAll('"', '""') + '"' : String(cell),
                )
                .join(','),
            )
            .join('\r\n') + '\r\n',
          'text/csv;charset=utf-8',
        )
      }
    >
      <FileDown size={16} /> {label}
    </button>
  )
}
export function CopyLink({
  link = location.href,
  label = 'Copy link',
}: {
  link?: string | (() => string)
  label?: string
}) {
  const { notify } = useJournal()
  const [manual, show] = useState('')
  return (
    <>
      <button
        className="textlink"
        onClick={async () => {
          const url = typeof link === 'string' ? link : link()
          try {
            await navigator.clipboard.writeText(url)
            show('')
            notify('Link copied')
          } catch {
            show(url)
          }
        }}
      >
        <Copy size={16} />
        {label}
      </button>
      {manual && (
        <input
          readOnly
          aria-label="Link to copy"
          onFocus={(e) => e.currentTarget.select()}
          value={manual}
        />
      )}
    </>
  )
}
