import { useRef, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Download,
  FlaskConical,
  Lightbulb,
  RefreshCw,
  Shuffle,
} from 'lucide-react'
import { artwork, findPath, getLesson, level, paths, repo } from '../course'
import { Crumbs, Intro, PublicLink, Bar } from '../components/Shared'
import { useJournal, download, CopyLink } from '../components/Notebook'
import { skillIds, skills, practiceFor, type Skill } from './skills'
import { grade, problem } from './problems'
import './practice.css'

const programs = import.meta.glob('../../examples/*.mjs', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>
function Challenge({ id, n, next }: { id: Skill; n: number; next: () => void }) {
  const { update } = useJournal()
  const q = problem(id, n),
    path = getLesson(id)!.path
  const key = 'lesson/' + id
  const [input, setInput] = useState('')
  const [status, setStatus] = useState<ReturnType<typeof grade> | 'empty' | 'revealed'>('empty')
  const [hint, setHint] = useState(false)
  const [showCode, toggleCode] = useState(false)
  const solved = status === 'correct'
  const finished = solved || status === 'revealed'
  const field = useRef<HTMLInputElement>(null)
  const filename = 'terralab-' + id + '.mjs'
  const program =
    programs['../../examples/' + path + '.mjs'] +
    '\n// ' +
    skills[id] +
    ' · example ' +
    (n + 1) +
    '\nconsole.log(' +
    q.call +
    ')\n'
  const feedback = {
    high: 'Your answer is high.',
    low: 'Your answer is low.',
    invalid: 'Enter a number without units or thousands separators.',
    empty: '',
    revealed: '',
    correct: '',
  }[status]
  function submit(e: FormEvent) {
    e.preventDefault()
    if (finished) return
    const outcome = grade(input, q)
    setStatus(outcome)
    if (outcome === 'correct') {
      update((b) => ({ ...b, practice: { ...b.practice, [key]: (b.practice[key] ?? 0) + 1 } }))
    } else field.current?.select()
  }
  return (
    <article className="practice-card panel" aria-label={skills[id]}>
      <div
        className="problem-banner"
        style={{
          backgroundImage:
            'linear-gradient(90deg,#042d2ced 0%,#042d2cde 48%,#042d2c70 100%),url(' +
            artwork(path) +
            ')',
        }}
      >
        <div className="kicker">
          {level(path)} · Example {n + 1}
        </div>
        <h2>{skills[id]}</h2>
      </div>
      <div className="problem-body">
        <p className="problem-question">{q.question}</p>
        <dl className="observations">
          {q.data.map(([label, v, unit]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {v.toLocaleString('en')} {unit && <span>{unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
        <form onSubmit={submit} className="numeric">
          <label htmlFor="number">Your answer</label>
          <div className="number-row">
            <div className="answer-slot">
              <input
                ref={field}
                id="number"
                inputMode="decimal"
                autoComplete="off"
                aria-describedby="precision"
                value={input}
                maxLength={30}
                readOnly={finished}
                onChange={(e) => {
                  setInput(e.currentTarget.value)
                  setStatus('empty')
                }}
              />
              <span>{q.unit}</span>
            </div>
            {!finished ? (
              <button className="btn primary">
                Check answer
                <ArrowRight size={17} />
              </button>
            ) : (
              <button className="btn primary" type="button" onClick={next}>
                New numbers
                <RefreshCw size={16} />
              </button>
            )}
          </div>
          <div className="between">
            <small id="precision">
              {q.digits === 0
                ? 'Use a whole number.'
                : 'Round to ' +
                  q.digits +
                  ' decimal place' +
                  (q.digits === 1 ? '' : 's') +
                  ' or use more precision.'}
            </small>
            {!finished &&
              [
                'land-06',
                'climate-01',
                'climate-05',
                'people-02',
                'survey-04',
                'survey-05',
                'sensing-04',
              ].includes(id) && (
                <button
                  type="button"
                  className="textlink"
                  onClick={() => {
                    setInput(input.startsWith('-') ? input.slice(1) : '-' + input)
                    setStatus('empty')
                    field.current?.focus()
                  }}
                >
                  ± Change sign
                </button>
              )}
          </div>
        </form>
        <div aria-live="polite">
          {feedback && (
            <p className="number-feedback">
              {feedback} {status !== 'invalid' && 'Try again or open the hint.'}
            </p>
          )}
          {finished ? (
            <section className="calculation">
              <h3 className="flex">
                {solved && <CheckCircle2 size={21} />}
                {solved ? 'Correct' : 'Worked solution'} ·{' '}
                {q.printed.toLocaleString('en', { maximumFractionDigits: q.digits })} {q.unit}
              </h3>
              <p>{q.working}</p>
              <small>
                {solved
                  ? 'Added to your practice count.'
                  : 'Revealed answers do not count as solved. Try a new example when you’re ready.'}
              </small>
            </section>
          ) : (
            hint && <p className="number-hint">{q.hint}</p>
          )}
        </div>
        {!finished && (
          <div className="actions number-help">
            <button className="textlink" aria-expanded={hint} onClick={() => setHint(!hint)}>
              <Lightbulb size={16} />
              {hint ? 'Hide hint' : 'Show hint'}
            </button>
            <button className="textlink" onClick={() => setStatus('revealed')}>
              Reveal solution
            </button>
            <button className="textlink" onClick={next}>
              <RefreshCw size={15} />
              New numbers
            </button>
          </div>
        )}
        {finished && (
          <div className="program">
            <button
              className="textlink"
              aria-expanded={showCode}
              onClick={() => toggleCode(!showCode)}
            >
              <Code2 size={19} />
              {showCode ? 'Hide JavaScript' : 'See the JavaScript'}
            </button>
            {showCode && (
              <>
                <p>
                  These are the functions used to check this path’s answers. The last line runs this
                  example. Change one input and predict what the program will print.
                </p>
                <pre tabIndex={0} aria-label="JavaScript example">
                  <code>{program}</code>
                </pre>
                <div className="actions">
                  <button
                    className="btn line"
                    onClick={() => download(filename, program, 'text/javascript;charset=utf-8')}
                  >
                    <Download size={16} />
                    Download JavaScript
                  </button>
                  <PublicLink href={repo + '/tree/main/examples'}>All examples</PublicLink>
                </div>
                <p>
                  Run with Node.js using <code>node {filename}</code>. The program prints the
                  unrounded result.
                </p>
              </>
            )}
          </div>
        )}
        <div className="setup-link">
          <CopyLink
            label="Copy question link"
            link={location.origin + location.pathname + '#/practice/' + id + '?n=' + n}
          />
          <small>Shares these inputs without your answer.</small>
        </div>
      </div>
    </article>
  )
}
export default function Practice({ id }: { id: Skill }) {
  const { book } = useJournal()
  const query = new URLSearchParams(location.hash.split('?')[1])
  const count = (key: string) => book.practice['lesson/' + key] ?? 0
  const [n, change] = useState(() => {
    const raw = query.get('n')
    return raw && /^\d{1,6}$/.test(raw) ? Number(raw) : count(id) % 1000000
  })
  const l = getLesson(id)!,
    p = findPath(l.path)!
  const done = skillIds.filter((key) => count(key) > 0).length
  const total = skillIds.reduce((s, k) => s + count(k), 0)
  const go = (key: string) => {
    location.hash = '/practice/' + key
  }
  const next = skillIds[(skillIds.indexOf(id) + 1) % skillIds.length]
  return (
    <div className="wrap sub-page">
      <Crumbs links={[['Practice', '']]} />
      <Intro
        title="Calculation practice"
        kicker="24 skills · New values on demand"
        actions={
          <button
            className="btn line"
            onClick={() => {
              const pool = skillIds.filter((key) => key !== id)
              go(pool[Math.floor(Math.random() * pool.length)])
            }}
          >
            <Shuffle size={17} />
            Surprise me
          </button>
        }
      >
        Choose a skill, work through the numbers and check your answer. After solving, explore the
        JavaScript behind the calculation.
      </Intro>
      <div className="practice-select">
        <label className="vlabel">
          Learning path
          <select value={p.id} onChange={(e) => go(practiceFor(e.target.value)[0])}>
            {paths.map((t) => (
              <option value={t.id} key={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </label>
        <label className="vlabel">
          Skill
          <select value={id} onChange={(e) => go(e.target.value)}>
            {practiceFor(p.id).map((k) => (
              <option key={k} value={k}>
                {skills[k]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="split-page practice-grid">
        <Challenge id={id} key={n} n={n} next={() => change((n + 1) % 1000000)} />
        <aside className="stack">
          <section className="panel">
            <span className="kicker">Practice record</span>
            <h2 className="minor">
              {done} of {skillIds.length} skills solved
            </h2>
            <Bar value={Math.round((100 * done) / skillIds.length)} />
            <p>
              {count(id)} solved for this skill · {total} in all
            </p>
            <a href="#/progress" className="textlink">
              My progress
              <ArrowRight size={16} />
            </a>
          </section>
          <section className="panel pale stack">
            <span className="kicker">Related material</span>
            <a href={'#/lesson/' + id} className="textlink">
              <BookOpen size={17} />
              {l.title}
            </a>
            <a href={'#/lab/' + l.path} className="textlink">
              <FlaskConical size={17} />
              {p.lab}
            </a>
            <a href="#/review" className="textlink">
              <RefreshCw size={16} />
              Review questions
            </a>
          </section>
          <a href={'#/practice/' + next} className="btn line">
            Next skill
            <ArrowRight size={17} />
          </a>
        </aside>
      </div>
    </div>
  )
}
