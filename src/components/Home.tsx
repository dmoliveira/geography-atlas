import { useState, useEffect, type CSSProperties } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  LayoutGrid,
  List,
  MapPin,
  BookMarked,
  X,
  Compass,
  Route,
} from 'lucide-react'
import { levels, paths, artwork, getLesson, level, pad } from '../course'
import { trips, type Trip } from '../course/trips'
import { ButtonLink, PathCard } from './Shared'
import { useJournal, resume } from './Notebook'
import { FilmModal } from './Media'

function Scene({
  trip,
  go,
  index,
}: {
  trip: Trip
  go: (direction: number) => void
  index: number
}) {
  const [pin, setPin] = useState<number | null>(null)
  const selected = pin === null ? undefined : trip.pins[pin]
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPin(null)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  return (
    <>
      <div className="scene-plate" data-scene={trip.id} key={trip.id}>
        <img
          fetchPriority="high"
          className="panorama"
          src={artwork(trip.id)}
          width={2172}
          height={724}
          alt={'Illustration of a ' + trip.title.toLowerCase()}
        />
        <div className="shade" />
        <div className="markers">
          {trip.pins.map(({ name, x, y, dx, dy }, i) => (
            <button
              className={'marker ' + (pin === i ? 'active' : '')}
              style={
                {
                  left: x + '%',
                  top: y + '%',
                  '--dx': dx + 'px',
                  '--dy': dy + 'px',
                  '--l': Math.hypot(dx, dy) + 'px',
                  '--angle': Math.atan2(dy, dx) + 'rad',
                } as CSSProperties
              }
              aria-expanded={pin === i}
              aria-controls={pin === i ? 'field-tip' : undefined}
              key={name}
              onClick={() => setPin(pin === i ? null : i)}
            >
              <i />
              <span className={dx < 0 ? 'to-left' : ''}>
                {name}
                <ArrowUpRight size={13} />
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="scene-ui wrap">
        {selected && (
          <aside className="field-tip" id="field-tip" aria-live="polite">
            <button className="icon" aria-label="Close field note" onClick={() => setPin(null)}>
              <X size={17} />
            </button>
            <span className="kicker">In the field</span>
            <h2>{selected.name}</h2>
            <p>{selected.body}</p>
            <a className="textlink" href={'#/lesson/' + selected.lesson}>
              {getLesson(selected.lesson)?.title}
              <ArrowRight size={16} />
            </a>
          </aside>
        )}
        <div className="scene-picker">
          <a href={'#/trip/' + trip.id} aria-label={'Open field trip to ' + trip.title}>
            <MapPin size={16} />
            <span aria-live="polite">{trip.title}</span>
          </a>
          <div className="scene-pages mono">
            {pad(index + 1)} <span>/</span> 03
          </div>
          <button
            className="icon"
            aria-label="Previous landscape"
            onClick={() => {
              setPin(null)
              go(-1)
            }}
          >
            <ChevronLeft size={19} />
          </button>
          <button
            className="icon"
            aria-label="Next landscape"
            onClick={() => {
              setPin(null)
              go(1)
            }}
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </div>
    </>
  )
}
export function Home() {
  const { book } = useJournal()
  const visit = history.state?.explore
  const [index, setIndex] = useState<number>(() => visit?.index ?? 0)
  const [watch, setWatch] = useState(false)
  const [filter, choose] = useState<string>(() => visit?.filter ?? 'All paths')
  const [list, setList] = useState<boolean>(() => visit?.list ?? false)
  useEffect(() => {
    history.replaceState({ ...history.state, explore: { index, filter, list } }, '')
  }, [index, filter, list])
  const begun = !!book.last
  const trip = trips[index]
  return (
    <>
      <section className="hero" aria-label="Explore a landscape">
        <Scene
          trip={trip}
          go={(n) => setIndex((index + n + trips.length) % trips.length)}
          index={index}
        />
        <div className="wrap hero-body">
          <div className="hero-copy">
            <div className="hero-label">
              <span /> Interactive geography
            </div>
            <h1>
              Explore the world,
              <br />
              <em>layer by layer.</em>
            </h1>
            <p>
              Learn geography through interactive maps, 3D models and hands-on challenges, from the
              basics to spatial computing.
            </p>
            <div className="hero-actions">
              <ButtonLink kind="gold" href={'#/' + resume(book)}>
                {begun ? 'Continue learning' : 'Start learning'}
              </ButtonLink>
              <button className="btn glass" onClick={() => setWatch(true)}>
                <Play size={16} fill="currentColor" />
                Watch intro
              </button>
            </div>
          </div>
        </div>
      </section>
      {watch && <FilmModal onClose={() => setWatch(false)} />}
      <div className="wrap catalogue" id="paths">
        <header className="catalogue-head">
          <div className="catalogue-title">
            <h2>Learning paths</h2>
            <a className="textlink" href="#/plan">
              Study plan
              <ArrowRight size={15} />
            </a>
          </div>
          <div className="layout-actions">
            <div className="filters" role="group" aria-label="Filter by level">
              {['All paths', ...levels].map((f) => (
                <button key={f} aria-pressed={filter === f} onClick={() => choose(f)}>
                  {f}
                </button>
              ))}
            </div>
            <div className="view-switch" role="group" aria-label="Display paths">
              <button
                aria-label="Grid view"
                title="Grid view"
                aria-pressed={!list}
                onClick={() => setList(false)}
              >
                <LayoutGrid size={18} />
              </button>
              <button
                aria-label="List view"
                title="List view"
                aria-pressed={list}
                onClick={() => setList(true)}
              >
                <List size={20} />
              </button>
            </div>
          </div>
        </header>
        <div className={list ? 'rows' : 'grid-cards'}>
          {paths
            .filter((p) => filter === 'All paths' || level(p.id) === filter)
            .map((p) => (
              <PathCard key={p.id} path={p} list={list} />
            ))}
        </div>
        <section className="path-plan">
          <Route size={37} />
          <div>
            <h2>Make a study plan</h2>
            <p>
              Follow the three-year course, choose a term or build a route around your next project.
            </p>
          </div>
          <ButtonLink href="#/plan">See the study plan</ButtonLink>
        </section>
        <section className="home-more">
          <a href="#/atlas">
            <Compass />
            <strong>Explore the atlas</strong>
            <span>Test your sense of place on the globe.</span>
            <ArrowUpRight />
          </a>
          <a href="#/progress">
            <BookMarked />
            <strong>My field notes</strong>
            <span>Return to your notes and review questions.</span>
            <ArrowUpRight />
          </a>
        </section>
      </div>
    </>
  )
}
