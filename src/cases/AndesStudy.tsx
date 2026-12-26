import { useState } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import {
  bandIndex,
  boundaries,
  thresholds,
  transect,
  query,
  retrieved,
  events,
} from '../../data/andes.mjs'
import { AndesChart } from './AndesChart'
import { andes } from './catalogue'
import { Crumbs, Intro, PublicLink } from '../components/Shared'
import { CopyLink, CSV, Note, Save } from '../components/Notebook'
import { Complete } from '../components/Learning'
import { Choice } from '../labs/Controls'
import { repo } from '../course'
import './andes.css'

const key = 'case/andes'
const largest = 'us7000n05d'
const shallow = 'us7000ckx5'
const levels = thresholds.map((n) => n.toFixed(1))
const edges = boundaries.map((w) => -w + '° W')
const distance = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
function loadState() {
  const params = new URLSearchParams(location.hash.split('?')[1])
  const limit = Number(params.get('min'))
  const min = thresholds.includes(limit) ? limit : 5
  const id = params.get('event')
  const edge = Number(params.get('boundary'))
  return {
    min,
    boundary: boundaries.includes(edge) ? edge : -70,
    id: events.find((e) => e.id === id && e.mag >= min)?.id ?? largest,
    show: params.get('medians') === '1',
  }
}

const exercises = [
  {
    stage: 'Core',
    title: 'Follow a single earthquake',
    task: 'Before looking at the lower plot, sketch a line showing how you expect depth to change as the oceanic plate sinks eastwards beneath South America. Track the July 2024 event. Now select the shallow eastern event. Does either one challenge your drawing?',
    result:
      'The largest event lies about 127 km deep. The event near 65° W in November 2020 is only 8 km deep. An overall eastward increase can coexist with shallow inland events. Each dot marks an earthquake origin. A plate surface would require additional evidence.',
    link: 'land-01',
    lesson: 'Plates in motion',
  },
  {
    stage: 'Applied',
    title: 'Test the effect of a cutoff',
    task: 'Reset the study to magnitude 5.0 and show the medians. Compare the western and eastern strips. Predict whether the ordering will survive a cutoff of 6.0. Raise it to 7.0. Which comparisons can you still make?',
    result:
      'At 5.0 the western and eastern medians are about 29 and 189 km. At 6.0 they rise to 44 and 222.5 km, but only two western events remain. At 7.0 a single event remains in the centre. The other strips have no median. A blank cell says nothing about future earthquakes.',
    link: 'patterns-01',
    lesson: 'Sampling a landscape',
  },
  {
    stage: 'Advanced',
    title: 'Audit a spatial calculation',
    task: 'Reset the study and download the CSV at 5.0. Use longitude to assign each event to one of the three strips. Sort depths numerically and reproduce the medians. Test an event exactly at 70° W, then move that boundary 0.25° east to 69.75° W. How stable is your result?',
    result:
      'The western strip contains 30 events. Its middle depths at ranks 15 and 16 are 26.10 and 31.02 km, giving 28.56 km. A point at exactly 70° W starts in the centre and moves west of the revised boundary. Four events change groups. The new western median is about 34 km. Check that all 185 IDs still appear once.',
    link: 'databases-08',
    lesson: 'Testing an import pipeline',
  },
] as const
export default function AndesStudy() {
  const [{ min, id, show, boundary }, set] = useState(loadState)
  const { sample, bands, cuts } = transect(min, boundary)
  const current = sample.findIndex((e) => e.id === id)
  const event = sample[current]
  const choose = (id: string) => set((s) => ({ ...s, id }))
  const url = () => {
    const share = new URL(location.href)
    share.search = ''
    share.hash =
      '/case/andes?' +
      new URLSearchParams({
        min: min.toFixed(1),
        boundary: String(boundary),
        event: event.id,
        medians: show ? '1' : '0',
      })
    return share.href
  }
  return (
    <div className="wrap sub-page andes">
      <Crumbs
        links={[
          ['Physical geography', 'path/land'],
          ['Andes study', ''],
        ]}
      />
      <Intro
        title={andes.title}
        kicker="Regional study · USGS · 2015–2024"
        actions={
          <div className="actions">
            <button
              className="btn line"
              onClick={() => set({ min: 5, id: largest, show: false, boundary: -70 })}
            >
              <RotateCcw size={16} /> Reset study
            </button>
            <Save id={key} name={andes.title} />
          </div>
        }
      >
        {andes.question} Compare a map of earthquake locations with a slice through the same events.
      </Intro>
      <section aria-label="Andes earthquake explorer" className="andes-board panel">
        <figure>
          <AndesChart
            sample={sample}
            bands={bands}
            cuts={cuts}
            selected={event}
            onSelect={choose}
            medians={show}
          />
          <figcaption>
            <div className="andes-key">
              <span>
                <i />
                Under 70 km
              </span>
              <span>
                <i />
                70 km or deeper
              </span>
              <span>
                <i />
                Selected
              </span>
              {show && (
                <span>
                  <i />
                  Median depth
                </span>
              )}
            </div>
            Tap a point or select an event. Dashed guides align the same earthquake in both plots.
            The lower plot folds all latitudes into one west-to-east view.
          </figcaption>
        </figure>
        <div className="andes-controls">
          <div>
            <div className="between">
              <strong>Minimum magnitude</strong>
              <span className="meta" aria-live="polite">
                {sample.length} of {events.length}
              </span>
            </div>
            <Choice
              label="Minimum magnitude"
              options={levels}
              active={min.toFixed(1)}
              onChange={(s) =>
                set({ min: Number(s), boundary, id: event.mag >= Number(s) ? id : largest, show })
              }
            />
          </div>
          <div className="andes-event">
            <div className="between">
              <span className="kicker">Selected earthquake</span>
              <div className="flex">
                <button
                  className="icon"
                  disabled={!current}
                  aria-label="Previous event"
                  onClick={() => choose(sample[current - 1].id)}
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  className="icon"
                  disabled={current === sample.length - 1}
                  aria-label="Next event"
                  onClick={() => choose(sample[current + 1].id)}
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
            <select
              aria-label="Earthquake by UTC date"
              value={event.id}
              onChange={(e) => choose(e.target.value)}
            >
              {sample.map((e, i) => (
                <option key={e.id} value={e.id}>
                  {i + 1} · {e.time.slice(0, 10)} · M {e.mag.toFixed(1)}
                </option>
              ))}
            </select>
            <div aria-live="polite" aria-atomic="true">
              <div className="andes-depth">
                {event.depth} <span>km deep</span>
              </div>
              <p>
                {-event.latitude}° S &nbsp;·&nbsp; {-event.longitude}° W
              </p>
              <p>
                {bands[bandIndex(event.longitude, boundary)].name} strip · Depth error{' '}
                {event.depthError} km
              </p>
              <PublicLink href={'https://earthquake.usgs.gov/earthquakes/eventpage/' + event.id}>
                USGS record · {event.id}
              </PublicLink>
            </div>
            <div className="tags">
              <button
                className="tag"
                aria-pressed={event.id === largest}
                onClick={() => choose(largest)}
              >
                Largest event
              </button>
              <button
                className="tag"
                aria-pressed={event.id === shallow}
                onClick={() => set({ id: shallow, show, min: 5, boundary })}
              >
                Shallow east · M ≥ 5
              </button>
            </div>
          </div>
          <div>
            <h2 className="minor">Compare three strips</h2>
            <p>
              Predict which strip has the greatest median depth. A median is the middle depth after
              sorting, or the mean of the two middle depths.
            </p>
            <label className="andes-toggle">
              <input
                type="checkbox"
                checked={show}
                onChange={(e) => set({ id, min, boundary, show: e.target.checked })}
              />
              Show median depths
            </label>
            <table aria-label="Depth by longitude strip">
              <thead>
                <tr>
                  <th>Strip</th>
                  <th>Events</th>
                  {show && <th>Median</th>}
                </tr>
              </thead>
              <tbody>
                {bands.map((b, i) => (
                  <tr key={b.name}>
                    <th scope="row">
                      {b.name}
                      <small>
                        {-cuts[i]}°–{-cuts[i + 1]}° W
                      </small>
                    </th>
                    <td>{b.count}</td>
                    {show && (
                      <td>{b.median === null ? 'No events' : distance.format(b.median) + ' km'}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            {sample.length <= 4 && (
              <p role="status">
                Too few events remain for a useful comparison. An empty strip has no median.
              </p>
            )}
          </div>
          <div>
            <strong>West–centre boundary</strong>
            <Choice
              label="West–centre boundary"
              options={edges}
              active={-boundary + '° W'}
              onChange={(s) => set({ min, id, show, boundary: boundaries[edges.indexOf(s)] })}
            />
          </div>
        </div>
        <div className="andes-tools">
          <CopyLink link={url} label="Copy study link" />
          <CSV
            name="andes"
            rows={[
              [
                'id',
                'time_utc',
                'longitude',
                'latitude',
                'depth_km',
                'depth_error_km',
                'magnitude',
                'magnitude_type',
                'location_source',
                'magnitude_source',
                'strip',
                'west_centre_longitude',
                'minimum_magnitude',
              ],
              ...sample.map((e) => [
                e.id,
                e.time,
                e.longitude,
                e.latitude,
                e.depth,
                e.depthError,
                e.mag,
                e.magType,
                e.locationSource,
                e.magSource,
                bands[bandIndex(e.longitude, boundary)].name,
                boundary,
                min,
              ]),
            ]}
          />
          <small>
            CSV includes the {sample.length} visible {sample.length === 1 ? 'event' : 'events'}.
          </small>
        </div>
      </section>
      <div className="split-page block">
        <div className="stack">
          <section className="panel">
            <span className="kicker">Field exercise</span>
            <h2 className="minor">What can the dots tell us?</h2>
            <p>
              An earthquake begins at a point underground called its <strong>hypocentre</strong>.
              Its <strong>epicentre</strong> is the point above it on the surface. In the central
              Andes, the oceanic Nazca Plate sinks beneath South America. How would that motion
              appear in a depth section?
            </p>
            {exercises.map((e) => (
              <section className="andes-task" key={e.stage}>
                <span className="kicker">{e.stage}</span>
                <h3 className="minor">{e.title}</h3>
                <p>{e.task}</p>
                <details>
                  <summary>Compare your reasoning</summary>
                  <p>{e.result}</p>
                </details>
                <a href={'#/lesson/' + e.link} className="textlink">
                  {e.lesson} →
                </a>
              </section>
            ))}
          </section>
          <Note
            id={key}
            prompt="Write a claim, a number that supports it and an event that complicates it…"
          />
          <div className="actions">
            <Complete label="Study" id={key} />
          </div>
        </div>
        <aside className="stack">
          <section className="panel pale">
            <h2 className="minor">How to read the section</h2>
            <p>
              Move from west to east along either chart. On the map, up means north. In the section,
              down means deeper. Two points close in the section can be far apart on the map.
            </p>
            <p>
              By default, each strip spans 2.5° of longitude. Shared edges belong to the strip to
              the east. Both outer edges are included. The map uses a simple longitude–latitude
              grid. Avoid measuring slopes directly from the screen.
            </p>
          </section>
          <section className="panel">
            <h2 className="minor">Data &amp; limits</h2>
            <p>
              Historical records from the U.S. Geological Survey, ANSS Comprehensive Earthquake
              Catalog, retrieved {retrieved}. Natural Earth outlines are generalised.
            </p>
            <p>
              Depth error is the catalogue’s reported vertical uncertainty. Depth references and
              magnitude methods can differ. Digits are retained to check calculations. Counts
              describe this selected sample only. They cannot establish future hazard.
            </p>
            <PublicLink href={repo + '/blob/main/data/andes.md'}>
              Worksheet and JavaScript
            </PublicLink>
            <PublicLink href={query}>Original USGS data (CSV)</PublicLink>
            <PublicLink href="https://earthquake.usgs.gov/data/comcat/data-eventterms.php/">
              USGS field definitions
            </PublicLink>
            <PublicLink href="https://earthquake.usgs.gov/earthquakes/eventpage/us7000n05d/executive">
              Tectonics of northern Chile
            </PublicLink>
          </section>
        </aside>
      </div>
    </div>
  )
}
