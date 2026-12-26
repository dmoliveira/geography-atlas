import { useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, LocateFixed } from 'lucide-react'
import { landmarks } from '../course/places'
import { getLesson } from '../course'
import { WorldMap } from '../labs/Globe'
import { Borders } from './Borders'
import { CopyLink } from './Notebook'
import { arc, type XY } from '../labs/models'
import { Choice } from '../labs/Controls'
import { ButtonLink, Crumbs, Intro, PublicLink } from './Shared'
const regions = ['All regions', ...new Set(landmarks.map((l) => l[3]))]
const ix = () => Math.floor(Math.random() * landmarks.length)
function question(last = -1) {
  let n = ix()
  if (n === last) n = (n + 1) % landmarks.length
  const choices = [n]
  const alternatives = landmarks.map((_, i) => i).filter((i) => i !== n)
  while (choices.length < 4)
    choices.push(alternatives.splice(Math.floor(Math.random() * alternatives.length), 1)[0])
  const pos = Math.floor(Math.random() * 4)
  ;[choices[0], choices[pos]] = [choices[pos], choices[0]]
  return { n, choices }
}
export default function Atlas() {
  const params = new URLSearchParams(location.hash.split('?')[1])
  const [mode, setMode] = useState<'Explore' | 'Borders' | 'Quiz'>(
    params.has('area') ? 'Borders' : 'Explore',
  )
  const quiz = mode === 'Quiz'
  const [region, setRegion] = useState('All regions')
  const [choice, choose] = useState(() =>
      Math.max(
        0,
        landmarks.findIndex((t) => t[2] === params.get('place')),
      ),
    ),
    [view, setView] = useState<'Equal Earth' | 'Globe'>('Equal Earth')
  const [q, setQuestion] = useState(() => question()),
    [guess, setGuess] = useState(-1)
  const [history, setHistory] = useState<boolean[]>([])
  const [center, turn] = useState<XY>([0, 20])
  const [lon, lat, name, area, description, lesson] = landmarks[quiz ? q.n : choice]

  const filtered = landmarks
    .map((item, i) => ({ item, i }))
    .filter(({ item }) => region === 'All regions' || item[3] === region)
  function select(i: number) {
    choose(i)
    turn([landmarks[i][0], landmarks[i][1]])
  }
  function step(n: number) {
    select(
      filtered[(filtered.findIndex((a) => a.i === choice) + n + filtered.length) % filtered.length]
        .i,
    )
  }
  const correct = guess === q.n
  const point: XY = [lon, lat]
  return (
    <div className="wrap sub-page">
      <Crumbs links={[['World atlas', '']]} />
      <Intro
        kicker="Seven continents · Five oceans"
        title="World atlas"
        actions={
          <Choice
            label="Atlas mode"
            options={['Explore', 'Borders', 'Quiz'] as const}
            active={mode}
            onChange={(m) => {
              setMode(m)
              const next = landmarks[m === 'Quiz' ? q.n : choice]
              turn([next[0], next[1]])
            }}
          />
        }
      >
        {mode === 'Borders'
          ? 'Select a country or territory, explore its neighbours and count the fewest steps between two areas.'
          : 'Discover ' +
            landmarks.length +
            ' places and regions. Locate a landscape, read the clues and test your sense of place.'}
      </Intro>
      {mode === 'Borders' ? (
        <Borders params={params} />
      ) : (
        <div className="workbench atlas">
          <div className="visual">
            <div className="atlas-tools">
              <Choice
                label="Projection"
                options={['Equal Earth', 'Globe'] as const}
                active={view}
                onChange={(v) => {
                  setView(v)
                  turn(point)
                }}
              />
              <button
                className="textlink"
                onClick={() => {
                  setView('Globe')
                  turn(point)
                }}
              >
                <LocateFixed size={16} />
                Centre on A
              </button>
            </div>
            <div className="plot">
              <WorldMap
                view={view}
                center={center}
                turn={turn}
                pick={(xy) => {
                  if (!quiz) {
                    const closest = landmarks.reduce(
                      (a, p, i) =>
                        arc(xy, [p[0], p[1]]) < arc(xy, [landmarks[a][0], landmarks[a][1]]) ? i : a,
                      0,
                    )
                    setRegion('All regions')
                    select(closest)
                  }
                }}
                markers={[point]}
              />
            </div>
            <div className="caption">
              {Math.abs(point[1]).toFixed(2)}°{point[1] < 0 ? 'S' : 'N'} ·{' '}
              {Math.abs(point[0]).toFixed(2)}°{point[0] < 0 ? 'W' : 'E'} ·{' '}
              {quiz
                ? 'Which place is marked A?'
                : view === 'Globe'
                  ? 'Drag to rotate. Select a point to find the nearest atlas entry.'
                  : 'Select any point to find the nearest atlas entry.'}
            </div>
          </div>
          <div className="knobs">
            {quiz ? (
              <>
                <span className="kicker">
                  Score · {history.filter(Boolean).length} / {history.length}
                </span>
                <h2 className="minor">What is marked A?</h2>
                <div className="options">
                  {q.choices.map((i) => (
                    <button
                      key={i}
                      disabled={guess !== -1}
                      className={
                        guess !== -1 ? (i === q.n ? 'right' : i === guess ? 'wrong' : '') : ''
                      }
                      onClick={() => {
                        setGuess(i)
                        setHistory((h) => [...h, i === q.n])
                      }}
                    >
                      {landmarks[i][2]}
                    </button>
                  ))}
                </div>
                {guess !== -1 && (
                  <div aria-live="polite">
                    <strong>
                      {correct ? 'Correct! ' : 'The answer is '}
                      {name}
                    </strong>
                    <p>{description}</p>
                    <button
                      className="btn primary"
                      onClick={() => {
                        const next = question(q.n)
                        setQuestion(next)
                        turn([landmarks[next.n][0], landmarks[next.n][1]])
                        setGuess(-1)
                      }}
                    >
                      Next place
                      <ArrowRight size={17} />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <>
                <label className="vlabel">
                  Region
                  <select
                    value={region}
                    onChange={(e) => {
                      setRegion(e.target.value)
                      select(
                        e.target.value === 'All regions'
                          ? 0
                          : landmarks.findIndex((t) => t[3] === e.target.value),
                      )
                    }}
                  >
                    {regions.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </label>
                <label className="vlabel">
                  Atlas entry
                  <select value={choice} onChange={(e) => select(Number(e.target.value))}>
                    {filtered.map(({ item, i }) => (
                      <option key={i} value={i}>
                        {item[2]}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="between">
                  <span className="kicker">{area}</span>
                  <div className="flex">
                    <button className="icon" aria-label="Previous place" onClick={() => step(-1)}>
                      <ChevronLeft size={18} />
                    </button>
                    <button className="icon" aria-label="Next place" onClick={() => step(1)}>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
                <h2 className="minor">{name}</h2>
                <p>{description}</p>
                <a href={'#/lesson/' + lesson} className="textlink">
                  {getLesson(lesson)?.title}
                  <ArrowRight size={16} />
                </a>
                <div className="setup-link" key={name}>
                  <CopyLink
                    label="Copy place link"
                    link={
                      location.origin +
                      location.pathname +
                      '#/atlas?' +
                      new URLSearchParams({ place: name }).toString()
                    }
                  />
                </div>
              </>
            )}
          </div>
        </div>
      )}
      <div className="bottom-nav between">
        <p className="fine">
          Approximate reference points and generalised boundaries from{' '}
          <PublicLink href="https://www.naturalearthdata.com/about/disputed-boundaries-policy/">
            Natural Earth
          </PublicLink>
          . Regional labels are for exploring the collection. Quiz scores last until you leave the
          atlas.
        </p>
        <ButtonLink kind="line" href="#/lab/maps">
          Measure distances
        </ButtonLink>
      </div>
    </div>
  )
}
