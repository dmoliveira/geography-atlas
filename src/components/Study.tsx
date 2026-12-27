import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  ChevronRight,
  FileDown,
  Flag,
  FlaskConical,
  FolderOpen,
  MessageCircleQuestion,
  MessagesSquare,
  NotebookPen,
  Route,
  Search,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react'
import {
  artwork,
  glossary,
  findPath,
  inPath,
  level,
  lessons,
  pad,
  paths,
  submissions,
  repo,
  year,
  discussions,
  getLesson,
  type Lesson,
} from '../course'
import { normal } from '../course/terms'
import { lessonText } from '../course/parse'
import { trips } from '../course/trips'
import { landmarks } from '../course/places'
import { skills, skillIds } from '../practice/skills'
import { blank, completion, decode, STORAGE_KEY, type RecordBook } from '../progress'
import { CopyLink, courseKeys, download, resume, Save, useJournal } from './Notebook'
import { Bar, ButtonLink, Crumbs, Intro, Modal, PublicLink, Status } from './Shared'
import { Quiz } from './Learning'
import { Offline } from './Offline'
import { andes, cases } from '../cases/catalogue'

type Item = { id: string; title: string; label: string; detail: string }
const entries: Item[] = [
  {
    id: 'glossary',
    title: 'Geography glossary',
    label: 'Reference',
    detail: 'definitions vocabulary words examples practise five terms',
  },
  ...glossary.map((t) => ({
    id: 'glossary?term=' + t.lesson,
    title: t.name,
    label: 'Glossary · ' + findPath(t.path)!.title,
    detail: t.meaning + ' ' + t.example,
  })),
  {
    id: 'case/andes',
    title: andes.title,
    label: 'Regional study',
    detail: andes.question + ' ' + andes.topics,
  },
  ...cases.map((c) => ({
    id: 'case/' + c.id,
    title: c.title,
    label: 'Climate study · Year ' + c.year,
    detail: c.question + ' ' + c.topics,
  })),
  ...paths.map((p) => ({
    id: 'path/' + p.id,
    title: p.title,
    label: 'Learning path',
    detail: p.description + ' ' + level(p.id),
  })),
  ...lessons.map((l) => ({
    id: 'lesson/' + l.id,
    title: l.title,
    label: findPath(l.path)!.title,
    detail: [lessonText(l), l.question, l.challenge.question].join(' '),
  })),
  ...paths.flatMap((p) => [
    {
      id: 'lab/' + p.id,
      title: p.lab,
      label: p.type + ' lab',
      detail: p.investigation + ' ' + p.question,
    },
    {
      id: 'project/' + p.id,
      title: p.project,
      label: 'Field project',
      detail: [p.brief, submissions[p.id].title, ...submissions[p.id].paragraphs].join(' '),
    },
  ]),
  {
    id: 'practice',
    title: 'Calculation practice',
    label: 'Practice',
    detail: 'Questions new values programs maths JavaScript',
  },
  ...skillIds.map((k) => ({
    id: 'practice/' + k,
    title: skills[k],
    label: 'Practice · ' + getLesson(k)!.title,
    detail: 'calculations numbers problems',
  })),
  ...trips.map((t) => ({
    id: 'trip/' + t.id,
    title: t.title,
    label: 'Field trip',
    detail: t.story + ' ' + t.sound,
  })),
  {
    id: 'plan',
    title: 'Study plan',
    label: 'Guide',
    detail: 'Years core applied advanced student curriculum',
  },
  {
    id: 'atlas',
    title: 'World atlas',
    label: 'Practice',
    detail: 'Regions places countries oceans cities geography challenge',
  },
  {
    id: 'trips',
    title: 'Sounds from the ice',
    label: 'Audio',
    detail: 'Glacier recordings sound library landscape video field trips',
  },
  {
    id: 'progress',
    title: 'My progress',
    label: 'Notebook',
    detail: 'Notes export import backup review offline download',
  },
  {
    id: 'review',
    title: 'Recall practice',
    label: 'Practice',
    detail: 'Spaced review quiz mixed questions',
  },
  {
    id: 'labs',
    title: 'Interactive labs',
    label: 'Tools',
    detail: 'Experiments simulation csv data',
  },
  { id: 'saved', title: 'Bookmarks', label: 'Notebook', detail: 'Saved lessons and projects' },
  {
    id: 'community',
    title: 'Community',
    label: 'Discussions',
    detail: 'Share Q&A ideas github support donation',
  },
]
const lookup = new Map(entries.map((item) => [item.id, item]))
// The chapters are static. Index the reading once, before the first search.
const searchable = new Map(
  entries.map((item) => [item.id, normal(item.title + ' ' + item.label + ' ' + item.detail)]),
)
function Links({
  items,
  remove = false,
  close,
  notes = false,
}: {
  items: Item[]
  remove?: boolean
  close?: () => void
  notes?: boolean
}) {
  const { book } = useJournal()
  return (
    <div className="quick-links">
      {items.map((item) => (
        <div className="quick-row" key={item.id}>
          <a href={'#/' + item.id} onClick={close}>
            <div>
              <small>{item.label}</small>
              <strong>{item.title}</strong>
              {notes && <p>{book.notes[item.id]}</p>}
            </div>
            {!remove && <ChevronRight size={17} />}
          </a>
          {remove && <Save id={item.id} name={item.title} />}
        </div>
      ))}
    </div>
  )
}
export function SearchDialog({ close }: { close: () => void }) {
  const [q, set] = useState('')
  const [areas, setAreas] = useState<Item[]>([])
  useEffect(() => {
    let active = true
    import('../labs/borders')
      .then(({ sortedBorders }) => {
        if (active)
          setAreas(
            sortedBorders.map((c) => ({
              id: 'atlas?' + new URLSearchParams({ area: c.name }),
              title: c.name,
              label: 'Borders',
              detail: 'country territory neighbours',
            })),
          )
      })
      .catch(() => {
        /* Course search remains useful if the atlas has not loaded. */
      })
    return () => {
      active = false
    }
  }, [])
  const places = landmarks.map(([, , title, label, detail]) => ({
    id: 'atlas?' + new URLSearchParams({ place: title }),
    title,
    label: 'Atlas · ' + label,
    detail,
  }))
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    ref.current?.focus()
  }, [])
  const terms = normal(q).split(' ').filter(Boolean)
  const matches = terms.length
    ? [...entries, ...places, ...areas]
        .map((item) => ({
          item,
          score: terms.reduce(
            (n, term) =>
              n +
              (normal(item.title) === normal(q)
                ? 6
                : normal(item.title).includes(term)
                  ? 3
                  : normal(item.label).includes(term)
                    ? 2
                    : 0),
            0,
          ),
        }))
        .filter(({ item }) =>
          terms.every((term) =>
            (
              searchable.get(item.id) ?? normal(item.title + ' ' + item.label + ' ' + item.detail)
            ).includes(term),
          ),
        )
        .sort((a, b) => b.score - a.score)
        .map((row) => row.item)
    : [
        'plan',
        'atlas',
        'glossary',
        'lesson/maps-02',
        'lab/terrain',
        'lab/routing',
        'trips',
        'progress',
      ].map((k) => lookup.get(k)!)
  return (
    <Modal label="Search TerraLab" onClose={close}>
      <h2>Search TerraLab</h2>
      <form
        className="search-input"
        onSubmit={(e) => {
          e.preventDefault()
          if (matches.length) {
            location.hash = '/' + matches[0].id
            close()
          }
        }}
      >
        <Search size={20} />
        <input
          ref={ref}
          type="search"
          aria-label="Search the course"
          value={q}
          placeholder="Search lessons, labs and projects…"
          onChange={(e) => set(e.target.value)}
        />
      </form>
      <div className="meta" role="status">
        {terms.length ? matches.length + ' results' : 'Quick links'}
      </div>
      {matches.length ? (
        <Links items={matches} close={close} />
      ) : (
        <p>No matches. Try “river”, “raster” or “slope”.</p>
      )}
    </Modal>
  )
}
function itemsFor(keys: string[]) {
  return keys.map((k) => lookup.get(k)).filter((x): x is Item => !!x)
}
export function Saved() {
  const { book } = useJournal()
  const saved = itemsFor([...book.saved].reverse())
  const [filter, set] = useState('All')
  const opts = ['All', 'Paths', 'Lessons', 'Labs', 'Projects', 'Trips', 'Studies']
  const visible = saved.filter(
    (item) =>
      filter === 'All' ||
      item.id.startsWith((filter === 'Studies' ? 'case' : filter.slice(0, -1).toLowerCase()) + '/'),
  )
  return (
    <div className="wrap sub-page narrow">
      <Crumbs links={[['Bookmarks', '']]} />
      <Intro title="Bookmarks" kicker="Your library">
        Save a path for later or keep a favourite experiment close by.
      </Intro>
      {!saved.length ? (
        <div className="empty panel">
          <Bookmark />
          <h2>Start your collection</h2>
          <p>Use the bookmark button on a path, lesson, lab, project, field trip or study.</p>
          <ButtonLink href="#/">Explore paths</ButtonLink>
        </div>
      ) : (
        <>
          <div className="tags">
            {opts.map((o) => (
              <button className="tag" key={o} aria-pressed={filter === o} onClick={() => set(o)}>
                {o}
              </button>
            ))}
          </div>
          <div className="panel">
            {visible.length ? (
              <Links items={visible} remove />
            ) : (
              <p>No bookmarks in this category yet.</p>
            )}
          </div>
        </>
      )}
    </div>
  )
}
function Transfers() {
  const { book, replace, notify, damaged } = useJournal()
  const input = useRef<HTMLInputElement>(null)
  const [staged, stage] = useState<RecordBook | null>(null)
  const [error, setError] = useState('')
  const [reset, setReset] = useState(false)
  async function importFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.currentTarget.files?.[0]
    e.currentTarget.value = ''
    if (!file) return
    try {
      setError('')
      if (file.size > 12_000_000) throw Error('This file is too large for a TerraLab backup.')
      const parsed = decode(await file.text())
      const keys = [
        ...parsed.saved,
        ...parsed.done,
        ...Object.keys(parsed.notes),
        ...Object.keys(parsed.reviews),
        ...Object.keys(parsed.attempts),
        ...Object.keys(parsed.practice),
        ...(parsed.last ? [parsed.last] : []),
      ]
      if (
        keys.some((k) => !lookup.has(k)) ||
        parsed.milestones.some((k) => !lookup.has(k.slice(0, k.lastIndexOf('/'))))
      )
        throw Error('This file refers to unavailable course items. Nothing was changed.')
      stage(parsed)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cannot read this file.')
    }
  }
  function exportFile() {
    download(
      'terralab-backup-' + new Date().toISOString().slice(0, 10) + '.json',
      JSON.stringify(book, null, 2),
      'application/json',
    )
  }
  function transfer() {
    replace(staged ?? blank())
    setError('')
    notify(staged ? 'Backup restored' : 'Progress reset')
    stage(null)
    setReset(false)
  }
  return (
    <div className="panel transfers" id="backup">
      <h2 className="minor">Your data</h2>
      {damaged && (
        <div className="stack">
          <p>
            Your old record is unreadable. Keep the original file for recovery. Importing a backup
            or confirming a reset will overwrite that record and resume saving.
          </p>
          <button
            className="textlink"
            onClick={() => {
              try {
                const raw = localStorage.getItem(STORAGE_KEY)
                if (raw) download('terralab-recovery.txt', raw)
                else setError('The original record is no longer available.')
              } catch {
                setError('The browser will not grant access to your record.')
              }
            }}
          >
            <FileDown size={16} />
            Download original record
          </button>
        </div>
      )}
      <p>
        Progress, bookmarks and notes live in this browser. Download a backup before clearing
        browser data or switching devices. Keep it private.
      </p>
      <div className="actions">
        <button className="btn primary" onClick={exportFile}>
          <FileDown size={16} />
          Download backup
        </button>
        <button className="btn line" onClick={() => input.current?.click()}>
          <Upload size={16} />
          Import backup
        </button>
      </div>
      <input type="file" ref={input} accept=".json,application/json" hidden onChange={importFile} />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button className="textlink danger" onClick={() => setReset(true)}>
        <Trash2 size={15} />
        Reset local data
      </button>
      {(staged || reset) && (
        <Modal
          label={reset ? 'Reset local data' : 'Import backup'}
          onClose={() => {
            stage(null)
            setReset(false)
          }}
        >
          <h2>{reset ? 'Reset this browser?' : 'Restore this backup?'}</h2>
          {staged && (
            <p>
              File contents include {staged.done.length} completed items, {staged.saved.length}{' '}
              bookmarks and {Object.keys(staged.notes).length} notes.
            </p>
          )}
          <p>
            This will {reset ? 'erase' : 'replace'} your current notes, reviews, progress and
            bookmarks. Download your current backup first to keep a copy.
            {damaged && ' This will also replace the unreadable original record.'}
          </p>
          <div className="actions">
            <button className="btn line" onClick={exportFile}>
              Download current data
            </button>
            <button className="btn primary" onClick={transfer}>
              {reset ? 'Erase local data' : 'Replace with backup'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
function dueNow(book: RecordBook) {
  return lessons
    .filter((l) => book.reviews['lesson/' + l.id]?.due <= Date.now())
    .sort((a, b) => book.reviews['lesson/' + a.id].due - book.reviews['lesson/' + b.id].due)
}
export function Review() {
  const { book } = useJournal()
  const [queue] = useState(() => dueNow(book))
  const [index, set] = useState(0)
  const [practice, setPractice] = useState<Lesson[]>([])
  const items = practice.length ? practice : queue,
    l = items[index]
  return (
    <div className="wrap sub-page narrow">
      <Crumbs
        links={[
          ['My progress', 'progress'],
          ['Review', ''],
        ]}
      />
      {l ? (
        <>
          <Intro kicker={'Question ' + (index + 1) + ' of ' + items.length} title="Recall practice">
            {findPath(l.path)?.title} · {l.title}
          </Intro>
          <Quiz key={l.id} lesson={l} review />
          <div className="between foot-actions">
            <a className="textlink" href={'#/lesson/' + l.id}>
              Revisit lesson
            </a>
            <button className="btn primary" onClick={() => set(index + 1)}>
              {index === items.length - 1 ? 'Finish session' : 'Next question'}
              <ArrowRight size={16} />
            </button>
          </div>
        </>
      ) : (
        <>
          <Intro
            title={items.length ? 'Session finished' : 'No reviews due'}
            kicker="Recall practice"
          >
            Correct answers return at longer intervals. Unanswered reviews stay due. Missed reviews
            return in ten minutes.
          </Intro>
          <div className="actions">
            <ButtonLink href="#/progress">My progress</ButtonLink>
            <button
              className="btn line"
              onClick={() => {
                const pool = [...lessons]
                for (let i = pool.length - 1; i > 0; i--) {
                  const j = Math.floor(Math.random() * (i + 1))
                  ;[pool[i], pool[j]] = [pool[j], pool[i]]
                }
                setPractice(pool.slice(0, 5))
                set(0)
              }}
            >
              Try five mixed questions
            </button>
          </div>
        </>
      )}
    </div>
  )
}
export function Progress() {
  const { book } = useJournal()
  const { count, total, percent } = completion(book, courseKeys)
  const notes = itemsFor(
    Object.keys(book.notes)
      .filter((k) => book.notes[k]?.trim())
      .reverse(),
  )
  // Wake an open progress page when its next scheduled question is ready.
  const [tick, rerender] = useState(0)
  const due = dueNow(book).length
  useEffect(() => {
    const now = Date.now()
    const upcoming = Math.min(
      ...Object.values(book.reviews)
        .map((r) => r.due)
        .filter((t) => t > now),
    )
    if (!Number.isFinite(upcoming)) return
    const refresh = () => rerender((n) => n + 1)
    const id = window.setTimeout(refresh, Math.min(86400000, upcoming - now + 30))
    window.addEventListener('focus', refresh)
    return () => {
      window.clearTimeout(id)
      window.removeEventListener('focus', refresh)
    }
  }, [book.reviews, tick])
  const next = resume(book),
    done = next === 'progress'
  const soon = Object.values(book.reviews)
    .map((r) => r.due)
    .sort((a, b) => a - b)[0]
  return (
    <div className="wrap sub-page">
      <Crumbs links={[['My progress', '']]} />
      <Intro
        title="My progress"
        kicker="Learning journal"
        actions={
          <ButtonLink href={done ? '#/review' : '#/' + next}>
            {done ? 'Review lessons' : book.last ? 'Continue learning' : 'Start learning'}
          </ButtonLink>
        }
      >
        {count
          ? 'You’ve completed ' + count + ' of ' + total + ' lessons.'
          : 'Answer a lesson’s quick check correctly to complete it. Work at your own pace.'}
      </Intro>
      <div className="record-grid">
        {[
          [count + '/96', 'Lessons', BookOpen],
          [
            completion(
              book,
              paths.map((p) => 'lab/' + p.id),
            ).count + '/12',
            'Labs',
            FlaskConical,
          ],
          [
            completion(
              book,
              paths.map((p) => 'project/' + p.id),
            ).count + '/12',
            'Projects',
            Flag,
          ],
          [notes.length, 'Field notes', NotebookPen],
        ].map(([v, t, Icon]) => {
          const Mark = Icon as typeof BookOpen
          return (
            <div className="panel" key={String(t)}>
              <Mark />
              <b>{String(v)}</b>
              <span>{String(t)}</span>
            </div>
          )
        })}
      </div>
      <div className="split-page">
        <div className="stack">
          <section className="panel">
            <div className="between">
              <h2 className="minor">Course progress</h2>
              <strong>{percent}%</strong>
            </div>
            <Bar value={percent} />
            <a className="textlink" href="#/plan">
              View the three-year plan <ArrowRight size={16} />
            </a>
            <div className="progress-links">
              {paths.map((p) => {
                const key = 'lesson/' + p.id + '-'
                const n = book.done.filter((k) => k.startsWith(key)).length
                return (
                  <a href={'#/path/' + p.id} key={p.id}>
                    <img width="57" height="42" src={artwork(p.id)} alt="" />
                    <div>
                      <strong>{p.title}</strong>
                      <small>
                        {['lab', 'project']
                          .filter((s) => book.done.includes(s + '/' + p.id))
                          .map((s) => s + ' complete')
                          .join(' · ') || level(p.id)}
                      </small>
                    </div>
                    <span>{n} / 8</span>
                    <ChevronRight size={16} />
                  </a>
                )
              })}
            </div>
          </section>
          <section className="panel">
            <h2 className="minor">Field notes</h2>
            {notes.length ? (
              <>
                <Links items={notes} notes />
                <button
                  className="textlink"
                  onClick={() =>
                    download(
                      'terralab-notes.md',
                      notes
                        .map((item) => '## ' + item.title + '\n\n' + book.notes[item.id])
                        .join('\n\n'),
                    )
                  }
                >
                  <FileDown size={16} />
                  Download notes
                </button>
              </>
            ) : (
              <p>Notes from lessons, labs and projects appear here as you type.</p>
            )}
          </section>
        </div>
        <aside className="stack">
          <div className="panel pale">
            <span className="kicker">Spaced practice</span>
            <h2 className="minor">
              {due ? due + ' review' + (due === 1 ? '' : 's') + ' due' : 'No reviews due'}
            </h2>
            <p>
              {!due && soon
                ? 'Next review on ' + new Date(soon).toLocaleString() + '.'
                : 'Review after a day, a week, a month, three months, six months and then annually.'}
            </p>
            <ButtonLink href="#/review">{due ? 'Start review' : 'Practice quiz'}</ButtonLink>
          </div>
          <div className="panel">
            <span className="kicker">Calculation practice</span>
            <h2 className="minor">
              {skillIds.filter((k) => book.practice['lesson/' + k] > 0).length} of {skillIds.length}{' '}
              skills solved
            </h2>
            <p>
              Work with new inputs, check the units and take the JavaScript with you. Calculations
              are separate from lesson completion.
            </p>
            <ButtonLink
              href={
                '#/practice/' + (skillIds.find((k) => !book.practice['lesson/' + k]) ?? skillIds[0])
              }
            >
              Practise calculations
            </ButtonLink>
          </div>
          <div className="panel">
            <span className="kicker">Climate across cities</span>
            <h2 className="minor">
              {cases.filter((c) => book.done.includes('case/' + c.id)).length} of 3 studies complete
            </h2>
            <p>Return to the same 24 places each year with a new question.</p>
            <ButtonLink
              href={
                '#/case/' + (cases.find((c) => !book.done.includes('case/' + c.id)) ?? cases[0]).id
              }
            >
              Open climate study
            </ButtonLink>
          </div>
          <div className="panel">
            <span className="kicker">Regional study</span>
            <h2 className="minor">{andes.title}</h2>
            <p>
              {book.done.includes('case/andes')
                ? 'Study complete. Revisit your earthquake profile.'
                : 'Compare surface locations with depths in 185 earthquake records.'}
            </p>
            <ButtonLink href="#/case/andes">Open Andes study</ButtonLink>
          </div>
          <Transfers />
          <Offline />
          <ButtonLink kind="line" href="#/saved">
            Bookmarks ({book.saved.length})
          </ButtonLink>
        </aside>
      </div>
    </div>
  )
}
export function Plan() {
  const { book } = useJournal()
  return (
    <div className="wrap sub-page">
      <Crumbs links={[['Study plan', '']]} />
      <Intro kicker="3 years · 108 study weeks" title="A route through geography">
        Take one lesson per week. Predict an answer, test it in a lab and record what surprised you.
        Spend the ninth week of each path making something another person can check.
      </Intro>
      <div className="grid-cards plan-grid">
        {['Read the Earth', 'Measure the Earth', 'Design with geography'].map((title, i) => (
          <section className="panel" key={title}>
            <span className="kicker">
              Year {i + 1} · {['Core', 'Applied', 'Advanced'][i]}
            </span>
            <h2 className="minor">{title}</h2>
            <p>
              {
                [
                  'Begin with everyday maps and arithmetic. Explain how landscape, climate and settlement interact.',
                  'Bring percentages, coordinates and a spreadsheet. Build and evaluate your own small geographic datasets.',
                  'Bring algebra and basic programming or pseudocode. Test design decisions across networks and surfaces.',
                ][i]
              }
            </p>
            <div className="plan-list">
              {paths
                .filter((p) => year(p.id) === i + 1)
                .map((p, j) => (
                  <a href={'#/path/' + p.id} key={p.id}>
                    <small>
                      Weeks {j * 9 + 1}–{j * 9 + 9}
                    </small>
                    <b>{p.title}</b>
                    <Status
                      done={
                        book.done.includes('project/' + p.id) &&
                        inPath(p.id).every((l) => book.done.includes('lesson/' + l.id))
                      }
                      n={pad(j + 1)}
                    />
                  </a>
                ))}
              {i === 0 && (
                <a href="#/case/andes">
                  <small>Regional study · USGS data</small>
                  <b>{andes.title}</b>
                  <Status done={book.done.includes('case/andes')} n="★" />
                </a>
              )}
              <a href={'#/case/' + cases[i].id}>
                <small>Year-end study · NASA data</small>
                <b>{cases[i].title}</b>
                <Status done={book.done.includes('case/' + cases[i].id)} n="★" />
              </a>
            </div>
          </section>
        ))}
      </div>
      <div className="block split-page">
        <div className="panel">
          <h2 className="minor">A week in two sessions</h2>
          <p>
            <b>Session one · 20–30 minutes.</b> Read or listen. Work through the example, then use
            Try it to solve a new problem. Compare your approach with the worked answer.
          </p>
          <p>
            <b>Session two · 30–60 minutes.</b> Choose Explore to test a prediction. Then use Apply
            to work through three questions with a new set of data. Check each step, write a field
            note and finish the quick check. Choose Try a challenge for a second question. The two
            questions alternate in scheduled reviews.
          </p>
          <p>
            In week nine, open See a worked submission on the project page. Try to reproduce a
            result, then revise your own project using a classmate’s feedback. At the end of the
            year, compare the four projects.
          </p>
          <ButtonLink href="#/lesson/maps-01">First lesson</ButtonLink>
        </div>
        <aside className="panel pale">
          <Route size={28} />
          <h2 className="minor">Choose a shorter route</h2>
          <p>
            <b>Computer science.</b> <a href="#/path/maps">Coordinates</a> →{' '}
            <a href="#/path/gis">GIS</a> → <a href="#/path/patterns">spatial statistics</a> →{' '}
            <a href="#/path/routing">routing</a> → <a href="#/path/databases">databases</a>.
          </p>
          <p>
            <b>Engineering.</b> <a href="#/lesson/maps-05">Contours</a> →{' '}
            <a href="#/path/climate">weather</a> → <a href="#/path/survey">surveying</a> →{' '}
            <a href="#/path/terrain">terrain</a> → <a href="#/path/design">site selection</a>.
          </p>
          <p>
            <b>New to geography.</b> Take year one in order and visit the{' '}
            <a href="#/atlas">world atlas</a> after each lesson.
          </p>
          <CopyLink />
        </aside>
      </div>
    </div>
  )
}
export function Community() {
  const { book } = useJournal()
  const pick = findPath(getLesson(book.last.split('/')[1])?.path ?? 'maps') ?? paths[0]
  return (
    <div className="wrap sub-page">
      <Crumbs links={[['Community', '']]} />
      <Intro
        title="Community"
        kicker="GitHub Discussions"
        actions={
          <PublicLink className="btn primary" href={discussions}>
            Browse discussions
          </PublicLink>
        }
      >
        Share a map, compare a result or help another learner get unstuck. Anyone can read the
        public discussion board. You’ll need a GitHub account to post.
      </Intro>
      <div className="grid-cards community-cards">
        {(
          [
            [
              MessageCircleQuestion,
              'Ask a question',
              'Tell us what you expected, which values you tried and what surprised you.',
              'Q&A',
              'q-a',
            ],
            [
              FolderOpen,
              'Show your work',
              'Use Copy experiment link under a lab, add your method and one limitation, then invite someone to reproduce a number.',
              'Show and tell',
              'show-and-tell',
            ],
            [
              Sparkles,
              'Propose an idea',
              'Suggest a region to explore or describe a new experiment others could try.',
              'Ideas',
              'ideas',
            ],
          ] as const
        ).map(([Icon, title, body, name, url]) => (
          <article className="panel" key={url}>
            <Icon size={29} />
            <h2 className="minor">{title}</h2>
            <p>{body}</p>
            <PublicLink href={discussions + '/categories/' + url}>{name}</PublicLink>
          </article>
        ))}
      </div>
      <section className="block split-page">
        <div className="panel pale">
          <span className="kicker flex">
            <MessagesSquare size={16} />
            Discussion prompt · {pick.title}
          </span>
          <h2>{pick.question}</h2>
          <p>{pick.investigation}</p>
          <div className="actions">
            <a className="btn line" href={'#/lab/' + pick.id}>
              Run the lab
            </a>
            <PublicLink
              className="btn primary"
              href={
                discussions +
                '/new?category=show-and-tell&title=' +
                encodeURIComponent(pick.lab + ' — ')
              }
            >
              Draft a post
            </PublicLink>
          </div>
        </div>
        <div className="panel">
          <h2 className="minor flex">
            <Check size={17} />
            Before sharing
          </h2>
          <p>
            Use fictional or public data. Remove home coordinates, names and private traces. Credit
            your sources, challenge ideas kindly and include a description with each map.
          </p>
          <PublicLink href={repo + '/blob/main/CONTRIBUTING.md'}>
            Contribute a lesson or correction
          </PublicLink>
        </div>
      </section>
    </div>
  )
}
