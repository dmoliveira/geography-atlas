import { useState, useEffect, useRef } from 'react'
import { BookA, ArrowRight, Search, RotateCcw } from 'lucide-react'
import { getLesson, glossary, paths, findPath, type Lesson } from '../course'
import { searchTerms, drawTerms, type Term } from '../course/terms'
import { Crumbs, Intro, Modal } from './Shared'
import './glossary.css'

function TermCard({ term, current, close }: { term: Term; current?: string; close?: () => void }) {
  const heading = term.lesson === current ? 'This lesson' : findPath(term.path)!.title
  const Heading = current ? 'h3' : 'h2'
  return (
    <article className="term-card">
      <span className="kicker">{heading}</span>
      <Heading>{term.name}</Heading>
      <p>{term.meaning}</p>
      <p className="term-example">
        <b>Example</b> {term.example}
      </p>
      {term.lesson !== current && (
        <a className="textlink" href={'#/lesson/' + term.lesson} onClick={close}>
          {getLesson(term.lesson)!.title}
          <ArrowRight size={15} />
        </a>
      )}
    </article>
  )
}

function FindTerm({ q, set, close }: { q: string; set: (q: string) => void; close?: () => void }) {
  return (
    <label className="search-input">
      <Search size={19} />
      <input
        type="search"
        aria-label="Search the glossary"
        autoComplete="off"
        placeholder="Find a word or example"
        value={q}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && close) {
            e.preventDefault()
            close()
          }
        }}
      />
    </label>
  )
}

export function LessonGlossary({ lesson }: { lesson: Lesson }) {
  const [open, show] = useState(false)
  const [query, setQuery] = useState('')
  const opener = useRef<HTMLButtonElement>(null)
  const close = () => {
    show(false)
    setQuery('')
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }))
  }
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (open)
      list.current?.closest('dialog')?.querySelector('input')?.focus({ preventScroll: true })
  }, [open])
  const results = open ? searchTerms(glossary, query, query.trim() ? '' : lesson.path) : []
  if (!query.trim())
    results.sort((a, b) => Number(b.lesson === lesson.id) - Number(a.lesson === lesson.id))
  return (
    <>
      <button ref={opener} className="btn line" aria-haspopup="dialog" onClick={() => show(true)}>
        <BookA size={17} />
        Glossary
      </button>
      {open && (
        <Modal label="Lesson glossary" onClose={close}>
          <h2>Lesson glossary</h2>
          <FindTerm
            q={query}
            close={close}
            set={(v) => {
              setQuery(v)
              if (list.current) list.current.scrollTop = 0
            }}
          />
          <p className="term-status" role="status">
            {query.trim()
              ? results.length +
                (results.length === 1 ? ' matching term' : ' matching terms') +
                ' across all paths'
              : 'Terms in this path · Search all ' + glossary.length + ' terms'}
          </p>
          <div
            className="term-scroll"
            ref={list}
            role="region"
            aria-label="Glossary matches"
            tabIndex={0}
          >
            {results.map((t) => (
              <TermCard key={t.lesson} term={t} current={lesson.id} close={close} />
            ))}
            {!results.length && <p>Try a shorter word such as “water” or “grid”.</p>}
          </div>
          <a className="textlink" href="#/glossary" onClick={close}>
            All terms and practice <ArrowRight size={16} />
          </a>
        </Modal>
      )}
    </>
  )
}

function Recall({ path, close }: { path: string; close: () => void }) {
  const [deck, deal] = useState(() => drawTerms(glossary, path))
  const [i, setIndex] = useState(0)
  const [picked, pick] = useState<Term>()
  const [score, add] = useState(0)
  const focus = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    focus.current?.focus({ preventScroll: true })
  }, [i])
  const item = deck[i]
  if (!item)
    return (
      <section className="panel term-round">
        <span className="kicker">Practice complete</span>
        <h2 ref={focus} tabIndex={-1}>
          {score} of {deck.length} on the first try
        </h2>
        <p>
          These results belong to this round. Your lesson record and review dates stay the same.
        </p>
        <div className="actions">
          <button
            className="btn primary"
            onClick={() => {
              deal(drawTerms(glossary, path))
              add(0)
              setIndex(0)
            }}
          >
            <RotateCcw size={16} />
            Another round
          </button>
          <button className="btn line" onClick={close}>
            Browse terms
          </button>
        </div>
      </section>
    )
  const { term, options } = item
  const right = picked === term
  return (
    <section className="panel term-round">
      <div className="between">
        <span className="kicker">
          Term {i + 1} of {deck.length}
        </span>
        <button className="textlink" onClick={close}>
          Browse terms
        </button>
      </div>
      <h2 className="minor" ref={focus} tabIndex={-1}>
        Which term fits?
      </h2>
      <p>{term.meaning}</p>
      <div className="options">
        {options.map((option, index) => (
          <button
            key={option.lesson}
            aria-pressed={option === picked}
            disabled={right}
            className={option === picked ? (right ? 'right' : 'wrong') : ''}
            onClick={() => {
              if (!picked && option === term) add((v) => v + 1)
              pick(option)
            }}
          >
            <span>{String.fromCharCode(65 + index)}</span>
            {option.name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {picked && (
          <div className={right ? 'feedback yes' : 'feedback'}>
            <strong>{right ? 'Correct. ' + term.name : 'Try again. ' + picked.name}</strong>
            <p>{right ? term.example : picked.meaning}</p>
          </div>
        )}
      </div>
      {right && (
        <div className="between">
          <a className="textlink" href={'#/lesson/' + term.lesson}>
            Open lesson
          </a>
          <button
            className="btn primary"
            onClick={() => {
              pick(undefined)
              setIndex(i + 1)
            }}
          >
            {i === deck.length - 1 ? 'See result' : 'Next term'} <ArrowRight size={16} />
          </button>
        </div>
      )}
    </section>
  )
}

export function Glossary() {
  const term = new URLSearchParams(location.hash.split('?')[1]).get('term')
  const [q, set] = useState(() => glossary.find((t) => t.lesson === term)?.name ?? '')
  const [path, filter] = useState('')
  const [practice, start] = useState(false)
  const terms = searchTerms(glossary, q, path)
  return (
    <div className="wrap sub-page glossary">
      <Crumbs links={[['Glossary', '']]} />
      <Intro title="Geography glossary" kicker={glossary.length + ' terms · 12 paths'}>
        {practice
          ? 'Identify five terms from their definitions. Your first answer sets the score. You can try each term again.'
          : 'Find a definition, see it in use and follow the link to a lesson. Choose a path to practise five of its terms.'}
      </Intro>
      {practice ? (
        <Recall path={path} close={() => start(false)} />
      ) : (
        <>
          <div className="term-tools">
            <FindTerm q={q} set={set} />
            <select
              aria-label="Filter glossary by path"
              value={path}
              onChange={(e) => filter(e.target.value)}
            >
              <option value="">All paths</option>
              {paths.map((p) => (
                <option value={p.id} key={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
            <button className="btn primary" onClick={() => start(true)}>
              Practise 5 terms <ArrowRight size={16} />
            </button>
          </div>
          <div className="between term-status">
            <span role="status">
              {terms.length} of {glossary.length} terms
            </span>
            {(q || path) && (
              <button
                className="textlink"
                onClick={() => {
                  set('')
                  filter('')
                }}
              >
                Clear filters
              </button>
            )}
          </div>
          <div className="term-dictionary">
            {terms.map((t) => (
              <TermCard term={t} key={t.lesson} />
            ))}
          </div>
          {!terms.length && <p>No match. Check the path filter or try a shorter word.</p>}
        </>
      )}
    </div>
  )
}
