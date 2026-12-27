import { lazy, Suspense, useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Check,
  CircleHelp,
  Calculator,
  FlaskConical,
  Flag,
  MapPinned,
  PencilLine,
  Printer,
  RotateCcw,
  Lightbulb,
  MessagesSquare,
  BadgeCheck,
  ScrollText,
} from 'lucide-react'
import {
  artwork,
  findPath,
  inPath,
  lessons,
  level,
  ordinal,
  pad,
  paths,
  submissions,
  year,
  discussions,
  type Lesson,
  type Path,
} from '../course'
import { answer, completion, setComplete, toggle } from '../progress'
import { Bar, ButtonLink, Crumbs, Intro, MetaTime, PublicLink, Sources, Status } from './Shared'
import { useJournal, Note, Save, CopyLink } from './Notebook'
import { Listen } from './Listen'
import { SessionLinks, Reading, Investigation, DataTable } from './Investigation'
import { lessonText } from '../course/parse'
import { LessonGlossary } from './Glossary'
import { Campus } from './Campus'
import { skills, skillFor, practiceFor } from '../practice/skills'
const Experiment = lazy(() => import('../labs'))

function PathProgress({ path: p }: { path: Path }) {
  const { book } = useJournal()
  const { count, total, percent } = completion(
    book,
    inPath(p.id).map((l) => 'lesson/' + l.id),
  )
  return (
    <div className="path-percent">
      <div className="between">
        <strong>
          {count} of {total} lessons
        </strong>
        <span>{percent}%</span>
      </div>
      <Bar value={percent} />
    </div>
  )
}
function Contents({ path: p, selected }: { path: Path; selected?: string }) {
  const { book } = useJournal()
  return (
    <div className="contents panel">
      <div className="between">
        <h2 className="minor">{selected ? <a href={'#/path/' + p.id}>{p.title}</a> : 'Lessons'}</h2>
        <BookOpen size={19} />
      </div>
      <PathProgress path={p} />
      <ol>
        {inPath(p.id).map((l) => (
          <li key={l.id}>
            <a href={'#/lesson/' + l.id} aria-current={l.id === selected ? 'page' : undefined}>
              <Status done={book.done.includes('lesson/' + l.id)} n={pad(l.number)} />
              <span>{l.title}</span>
              <ChevronRight size={16} />
            </a>
          </li>
        ))}
      </ol>
      <a href={'#/lab/' + p.id} className="side-link">
        <FlaskConical size={18} />
        {p.lab}
        <ArrowRight size={16} />
      </a>
      <a href={'#/practice/' + practiceFor(p.id)[0]} className="side-link">
        <Calculator size={18} />
        Calculation practice
        <ArrowRight size={16} />
      </a>
      {p.id === 'land' && (
        <a href="#/case/andes" className="side-link">
          <MapPinned size={18} />
          Beneath the Andes
          <ArrowRight size={16} />
        </a>
      )}
      {p.id === 'climate' && (
        <a href="#/case/seasons" className="side-link">
          <FlaskConical size={18} />
          Compare city climates
          <ArrowRight size={16} />
        </a>
      )}
      <a href={'#/project/' + p.id} className="side-link">
        <Flag size={18} />
        Week 9 project
        <ArrowRight size={16} />
      </a>
    </div>
  )
}
function NextPath({ path: p }: { path: Path }) {
  const next = paths[ordinal(p.id)]
  return (
    <div className="between bottom-nav">
      <a href="#/" className="textlink">
        <ArrowLeft size={16} />
        All paths
      </a>
      {next ? (
        <a href={'#/path/' + next.id} className="textlink">
          Next path · {next.title}
          <ArrowRight size={16} />
        </a>
      ) : (
        <ButtonLink href="#/progress">See your progress</ButtonLink>
      )}
    </div>
  )
}
export function PathPage({ path: p }: { path: Path }) {
  const { book } = useJournal()
  const units = inPath(p.id)
  const next = units.find((l) => !book.done.includes('lesson/' + l.id))
  return (
    <div className="wrap sub-page">
      <Crumbs links={[[p.title, '']]} />
      <header className="path-feature">
        <div className="stack">
          <span className="kicker">
            Year {year(p.id)} · Path {pad(ordinal(p.id))} · {level(p.id)}
          </span>
          <h1>{p.title}</h1>
          <p className="lead">{p.description}</p>
          <div className="meta flex">
            <MetaTime>9 weeks at the suggested pace</MetaTime>
          </div>
          <div className="actions">
            <ButtonLink href={next ? '#/lesson/' + next.id : '#/project/' + p.id}>
              {!next
                ? 'Go to project'
                : next.number === 1
                  ? 'Start this path'
                  : 'Continue to lesson ' + next.number}
            </ButtonLink>
            <Save compact={false} id={'path/' + p.id} name={p.title} />
          </div>
        </div>
        <img src={artwork(p.id)} alt="" width={874} height={430} />
      </header>
      <div className="split-page">
        <Contents path={p} />
        <aside className="stack">
          <div className="panel pale">
            <span className="kicker flex">
              <FlaskConical size={16} /> {p.type} Lab
            </span>
            <h2 className="minor">{p.lab}</h2>
            <p>{p.question}</p>
            <ButtonLink href={'#/lab/' + p.id}>Open lab</ButtonLink>
          </div>
          <div className="panel">
            <span className="kicker flex">
              <Flag size={16} /> Field project
            </span>
            <h2 className="minor">{p.project}</h2>
            <p>{p.deliverable}</p>
            <a className="textlink" href={'#/project/' + p.id}>
              View brief
              <ArrowRight size={16} />
            </a>
          </div>
          <Sources path={p} />
        </aside>
      </div>
      <NextPath path={p} />
    </div>
  )
}

export function Quiz({ lesson: l, review = false }: { lesson: Lesson; review?: boolean }) {
  const { book, update } = useJournal()
  const key = 'lesson/' + l.id
  const schedule = book.reviews[key]
  // Choose once per review. Updating the schedule after an answer must not
  // change the question or move the choices under the learner's pointer.
  const [alternate] = useState(() => review && (schedule?.step ?? 0) % 2 === 1)
  const [rotation] = useState(() => (review ? 1 + ((book.attempts[key] ?? 0) % 2) : 0))
  const [practice, setPractice] = useState(false)
  const [recorded, setRecorded] = useState<number | null>(null)
  const [extra, setExtra] = useState<number | null>(null)
  const check = practice || alternate ? l.challenge : l
  const chosen = practice ? extra : recorded
  const passed = chosen === check.answer
  const options = check.choices.map((name, i) => ({ name, i }))
  if (rotation) options.push(...options.splice(0, rotation))
  return (
    <section
      className="quiz panel"
      id={review ? undefined : 'lesson-check'}
      tabIndex={review ? undefined : -1}
    >
      <div className="between">
        <span className="kicker flex">
          <CircleHelp size={17} />
          {review ? 'Recall' : practice ? 'Challenge' : 'Quick check'}
        </span>
        {!review && (
          <button className="textlink" onClick={() => setPractice(!practice)}>
            {practice ? 'Back to quick check' : 'Try a challenge'}
          </button>
        )}
      </div>
      <h2 className="minor" aria-live="polite">
        {check.question}
      </h2>
      <div className="options">
        {options.map(({ name, i }, position) => (
          <button
            key={i}
            aria-pressed={chosen === i}
            disabled={passed}
            className={chosen === i ? (passed ? 'right' : 'wrong') : ''}
            onClick={() => {
              if (chosen === i) return
              if (practice) setExtra(i)
              else {
                setRecorded(i)
                update((s) => answer(s, key, i === check.answer))
              }
            }}
          >
            <span>{String.fromCharCode(65 + position)}</span>
            {name}
            {passed && chosen === i && <Check size={19} />}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {chosen !== null && (
          <div className={passed ? 'feedback yes' : 'feedback'} aria-atomic="true">
            <strong>
              {passed
                ? practice
                  ? 'Correct.'
                  : 'Correct. ' + (review ? 'Review recorded.' : 'Lesson complete.')
                : 'Try another answer.'}
            </strong>
            <p>{check.feedback[chosen]}</p>
            {passed && !practice && schedule && (
              <small>
                {schedule.retry ? (
                  'Try again at ' +
                  new Date(schedule.due).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                ) : (
                  <>
                    Next review ·{' '}
                    {new Date(schedule.due).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </>
                )}
              </small>
            )}
          </div>
        )}
      </div>
      {chosen === null && !review && !practice && book.done.includes(key) && (
        <div className="flex meta">
          <BadgeCheck size={18} /> Completed · Answer again for practice.
        </div>
      )}
    </section>
  )
}
function Activity({ activity }: Pick<Lesson, 'activity'>) {
  const [open, setOpen] = useState(false)
  const { route, title, prompt, observation } = activity
  const lab = route.startsWith('lab/') ? findPath(route.slice(4)) : undefined
  const kind =
    route === 'atlas'
      ? 'World atlas'
      : route.startsWith('trip/')
        ? 'Field trip'
        : route === 'case/andes'
          ? 'Regional study · USGS'
          : 'Climate study · NASA'
  return (
    <section
      className="mini-lab panel"
      id="lesson-activity"
      tabIndex={-1}
      aria-label="Explore the lesson"
    >
      {lab ? (
        <div className="between">
          <span className="kicker flex">
            <FlaskConical size={17} />
            {lab.type} lab
          </span>
          <a href={'#/' + route} className="textlink">
            Full lab
            <ArrowUpRight size={15} />
          </a>
        </div>
      ) : (
        <span className="kicker flex">
          <MapPinned size={17} />
          {route === 'atlas' ? 'Locate a place' : kind}
        </span>
      )}
      <h2>{title}</h2>
      <p>{prompt}</p>
      <small className="activity-address">
        {location.origin + location.pathname + '#/' + route}
      </small>
      {lab ? (
        <>
          <button className="textlink" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Close experiment' : 'Run experiment here'}
            <ChevronRight size={17} />
          </button>
          {open && (
            <Suspense fallback={<p>Preparing lab…</p>}>
              <Experiment id={lab.id} />
            </Suspense>
          )}
        </>
      ) : (
        <a className="textlink" href={'#/' + route}>
          {route === 'case/andes' ? 'Explore earthquake depths' : 'Open ' + title}
          <ArrowUpRight size={16} />
        </a>
      )}
      <details>
        <summary>Check your observation</summary>
        <p>{observation}</p>
      </details>
    </section>
  )
}

export function LessonPage({ lesson: l }: { lesson: Lesson }) {
  const { book, update } = useJournal()
  const p = findPath(l.path)!,
    key = 'lesson/' + l.id
  const previous = lessons[lessons.indexOf(l) - 1],
    next = lessons[lessons.indexOf(l) + 1]
  const done = book.done.includes(key)
  const skill = skillFor(l.id)
  useEffect(() => {
    if (book.last !== key) update((s) => ({ ...s, last: key }))
  }, [key])
  return (
    <div className="wrap sub-page">
      <Crumbs
        links={[
          [p.title, 'path/' + p.id],
          ['Lesson ' + pad(l.number), ''],
        ]}
      />
      <div className="split-page lesson-wrap">
        <article className="prose">
          <span className="kicker">
            {level(p.id)} · Lesson {pad(l.number)} of 08
          </span>
          <h1>{l.title}</h1>
          <div className="reader-actions">
            <Listen text={lessonText(l)} />
            <LessonGlossary lesson={l} />
            <Save id={key} name={l.title} compact={false} />
            <button
              className="icon"
              aria-label="Print lesson"
              title="Print or save PDF"
              onClick={() => window.print()}
            >
              <Printer size={17} />
            </button>
          </div>
          <SessionLinks />
          <p className="concept" id="lesson-reading" tabIndex={-1}>
            {l.concept}
          </p>
          {l.id === 'maps-01' && <Campus />}
          <Reading lesson={l} />
          <div className="example">
            <span className="kicker flex">
              <Lightbulb size={18} />
              Worked example
            </span>
            <p>{l.example}</p>
          </div>
          <section className="task" id="lesson-exercise" tabIndex={-1}>
            <h2 className="flex">
              <PencilLine size={24} /> Try it
            </h2>
            <p>{l.task}</p>
            <details>
              <summary>Compare your approach</summary>
              <p>{l.solution}</p>
            </details>
            {skill && (
              <a className="textlink practise-skill" href={'#/practice/' + skill}>
                <Calculator size={17} />
                Practise with new values · {skills[skill]}
                <ArrowRight size={16} />
              </a>
            )}
          </section>
          <Activity activity={l.activity} />
          <Investigation lesson={l} />
          <Note id={key} prompt="Write a prediction, calculation or observation…" />
          <Quiz lesson={l} />
          <div className="between foot-actions">
            {previous ? (
              <a className="textlink" href={'#/lesson/' + previous.id}>
                <ArrowLeft size={16} />
                Previous
              </a>
            ) : (
              <a className="textlink" href={'#/path/' + p.id}>
                <ArrowLeft size={16} />
                Path
              </a>
            )}
            <ButtonLink
              kind={done ? 'primary' : 'line'}
              href={l.number === 8 ? '#/project/' + p.id : '#/lesson/' + next?.id}
            >
              {l.number === 8
                ? 'Start project'
                : done
                  ? 'Next lesson'
                  : 'Continue without completing'}
            </ButtonLink>
          </div>
        </article>
        <aside className="stack">
          <Contents path={p} selected={l.id} />
          <Sources path={p} />
          <div className="panel share-panel">
            <h2 className="minor flex">
              <MessagesSquare size={20} />
              Compare notes
            </h2>
            <p>Share a link or discuss your method. Private notes stay here.</p>
            <div className="actions">
              <CopyLink />
              <PublicLink
                href={
                  discussions + '/new?category=q-a&title=' + encodeURIComponent(l.title + ' — ')
                }
              >
                Ask in Q&amp;A
              </PublicLink>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export function Labs() {
  const { book } = useJournal()
  return (
    <div className="wrap sub-page">
      <Crumbs links={[['Labs', '']]} />
      <Intro title="Interactive labs" kicker="The geography toolkit">
        Change one variable, watch what moves and download the numbers for your own analysis.
        Explore <a href="#/case/andes">185 earthquakes beneath the Andes</a> or compare{' '}
        <a href="#/case/seasons">climate across 24 cities</a>.
      </Intro>
      <div className="grid-cards">
        {paths.map((p) => (
          <article key={p.id} className="path-card">
            <div className="cover">
              <img loading="lazy" src={artwork(p.id)} alt="" />
              <span className="level">
                {book.done.includes('lab/' + p.id) ? 'Complete' : p.type + ' lab'}
              </span>
            </div>
            <Save name={p.lab} id={'lab/' + p.id} />
            <div className="card-copy">
              <div className="meta mono">
                {level(p.id)} · {p.title}
              </div>
              <h3>
                <a className="stretch" href={'#/lab/' + p.id}>
                  {p.lab}
                  <ArrowUpRight size={20} />
                </a>
              </h3>
              <p>{p.question}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
export function Complete({
  id,
  label,
  disabled = false,
}: {
  id: string
  label: string
  disabled?: boolean
}) {
  const { book, update, notify } = useJournal(),
    done = book.done.includes(id)
  return (
    <button
      className={'btn ' + (done ? 'line' : 'primary')}
      disabled={disabled && !done}
      onClick={() => {
        update((s) => setComplete(s, id, !done))
        notify(done ? 'Completion removed' : label + ' completed')
      }}
    >
      {done ? (
        <>
          <Check size={17} />
          {label} complete · Undo
        </>
      ) : (
        <>
          Mark {label.toLowerCase()} complete
          <Check size={17} />
        </>
      )}
    </button>
  )
}
export function LabPage({ path: p }: { path: Path }) {
  const [run, restart] = useState(0)
  const key = 'lab/' + p.id
  return (
    <div className="wrap sub-page">
      <Crumbs
        links={[
          ['Labs', 'labs'],
          [p.lab, ''],
        ]}
      />
      <Intro
        title={p.lab}
        kicker={p.type + ' lab · ' + p.title}
        actions={
          <div className="actions">
            <button
              className="btn line"
              onClick={() => {
                if (location.hash.includes('?')) location.hash = '/lab/' + p.id
                else restart(run + 1)
              }}
            >
              <RotateCcw size={16} />
              Reset lab
            </button>
            <Save id={key} name={p.lab} />
          </div>
        }
      >
        {p.question}
      </Intro>
      <Suspense fallback={<div className="loading">Loading experiment…</div>}>
        <Experiment key={run} id={p.id} />
      </Suspense>
      {p.id === 'maps' && (
        <p className="fine">
          Natural Earth 1:110m via world-atlas 2.0.2 · Generalised coastlines and boundaries,
          approximate city points and spherical distances. Small territories can be omitted. For
          study only.
        </p>
      )}
      <div className="split-page block">
        <div className="stack">
          <section className="panel activity">
            <span className="kicker flex">
              <MapPinned size={16} />
              Field exercise
            </span>
            <h2 className="minor">Test your prediction</h2>
            <p>{p.investigation}</p>
            <details>
              <summary>What to look for</summary>
              <p>{p.observation}</p>
            </details>
            {practiceFor(p.id).map((skill) => (
              <a key={skill} href={'#/practice/' + skill} className="textlink practise-skill">
                <Calculator size={17} />
                Practise · {skills[skill]}
                <ArrowRight size={16} />
              </a>
            ))}
          </section>
          <Note id={key} />
          <div className="actions">
            <Complete id={key} label="Lab" />
          </div>
        </div>
        <aside className="stack">
          <section className="panel pale">
            <span className="kicker">Go further</span>
            <h2 className="minor">{p.project}</h2>
            <p>{p.deliverable}</p>
            <a className="textlink" href={'#/project/' + p.id}>
              Open the project
              <ArrowRight size={16} />
            </a>
          </section>
          <Sources path={p} />
        </aside>
      </div>
      <div className="bottom-nav">
        <ButtonLink kind="line" href={'#/path/' + p.id}>
          {p.title} lessons
        </ButtonLink>
      </div>
    </div>
  )
}
export function ProjectPage({ path: p }: { path: Path }) {
  const { book, update } = useJournal(),
    key = 'project/' + p.id
  const ready = p.steps.every((_, i) => book.milestones.includes(key + '/' + i))
  const sample = submissions[p.id]
  return (
    <div className="wrap sub-page">
      <Crumbs
        links={[
          [p.title, 'path/' + p.id],
          ['Field project', ''],
        ]}
      />
      <Intro
        title={p.project}
        kicker={'Year ' + year(p.id) + ' · Week 9 project'}
        actions={<Save id={key} name={p.project} compact={false} />}
      >
        {p.brief}
      </Intro>
      <div className="split-page">
        <div className="stack">
          <section className="panel checklist">
            <h2 className="minor">Project checklist</h2>
            {p.steps.map((text, i) => {
              const id = key + '/' + i
              return (
                <label key={id}>
                  <input
                    type="checkbox"
                    checked={book.milestones.includes(id)}
                    onChange={(e) => {
                      const checked = e.target.checked
                      update((s) => ({
                        ...(checked ? s : setComplete(s, key, false)),
                        milestones: toggle(s.milestones, id),
                      }))
                    }}
                  />
                  <span>{text}</span>
                </label>
              )
            })}
          </section>
          <section className="panel pale">
            <h2 className="minor flex">
              <ScrollText size={20} />
              What to submit
            </h2>
            <p>{p.deliverable}</p>
            <details>
              <summary>Check your work</summary>
              <p>{p.benchmark}</p>
            </details>
          </section>
          <details className="project-example panel">
            <summary>See a worked submission</summary>
            <h2 className="minor" id="submission-heading">
              {sample.title}
            </h2>
            {sample.paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
            <DataTable table={sample} headingId="submission-heading" />
            <p>
              <strong>Method</strong> {sample.method}
            </p>
            <p>
              <strong>Result</strong> {sample.result}
            </p>
            <p>
              <strong>Revision</strong> {sample.revision}
            </p>
            <a className="textlink" href={'#/' + sample.link.route}>
              {sample.link.label}
              <ArrowRight size={16} />
            </a>
          </details>
          <Note id={key} prompt="Record the result, limitations and revisions you made…" />
          {!ready && <small>Tick all three steps when you have completed the work.</small>}
          <div className="actions">
            <Complete id={key} label="Project" disabled={!ready} />
            <button className="btn line" onClick={() => window.print()}>
              <Printer size={17} />
              Print brief
            </button>
          </div>
        </div>
        <aside className="stack">
          <div className="panel">
            <span className="kicker">Use the lab</span>
            <h2 className="minor">{p.lab}</h2>
            <p>{p.question}</p>
            <ButtonLink href={'#/lab/' + p.id}>Open experiment</ButtonLink>
          </div>
          <div className="panel">
            <span className="kicker">Peer review</span>
            <h2 className="minor">Share your method</h2>
            <p>
              Remove personal data and sensitive coordinates. Describe the change that would
              overturn your conclusion.
            </p>
            <PublicLink
              href={
                discussions +
                '/new?category=show-and-tell&title=' +
                encodeURIComponent(p.project + ' — ')
              }
            >
              Show and tell
            </PublicLink>
          </div>
          <Sources path={p} />
        </aside>
      </div>
      <NextPath path={p} />
    </div>
  )
}
