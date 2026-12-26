import { useState } from 'react'
import { LocateFixed, Route } from 'lucide-react'
import { areaAt, borderByName, borderChain, borders, sortedBorders } from '../labs/borders'
import { Choice, Slider, Stats, Metric } from '../labs/Controls'
import { WorldMap } from '../labs/Globe'
import { CopyLink } from './Notebook'
import { PublicLink } from './Shared'
import './borders.css'

const names = sortedBorders.map((c) => c.name)
const start = borderByName('Brazil')!
const areaFormat = new Intl.NumberFormat('en', { maximumSignificantDigits: 2 })

export function Borders({ params }: { params: URLSearchParams }) {
  const [origin, setOrigin] = useState(() => borderByName(params.get('area')) ?? start)
  const [target, setTarget] = useState(() => borderByName(params.get('to')))
  const [center, turn] = useState(origin.center)
  const [view, setView] = useState<'Globe' | 'Equal Earth'>('Equal Earth')
  const [zoom, zoomTo] = useState(1.4)
  const [empty, setEmpty] = useState(false)
  const select = (c: typeof origin) => {
    setOrigin(c)
    turn(c.center)
    setEmpty(false)
  }
  const path = target ? borderChain(origin.index, target.index) : []
  const others = target ? [...path.slice(1), target.index] : origin.adjacent
  const title = target
    ? path.length
      ? path.length - 1 + ' border ' + (path.length === 2 ? 'step' : 'steps')
      : 'No shared-border chain'
    : 'Shared borders'
  const question = target
    ? 'The coral outlines show the rest of the selected chain, or just the second area when disconnected.'
    : 'Coral areas share a mapped edge with it.'
  const setup = new URLSearchParams({ area: origin.name })
  if (target) setup.set('to', target.name)
  const link = location.origin + location.pathname + '#/atlas?' + setup.toString()
  return (
    <>
      <div className="workbench atlas border-tool">
        <div className="visual">
          <div className="atlas-tools">
            <Choice
              label="Projection"
              options={['Equal Earth', 'Globe'] as const}
              active={view}
              onChange={(v) => {
                setView(v)
                turn(origin.center)
              }}
            />
            <button
              className="textlink"
              onClick={() => {
                setView('Globe')
                turn(origin.center)
              }}
            >
              <LocateFixed size={16} />
              Centre on area
            </button>
          </div>
          <div className="plot">
            <WorldMap
              view={view}
              center={center}
              turn={turn}
              zoom={zoom}
              pick={(point) => {
                const region = areaAt(point)
                if (region) select(region)
                else setEmpty(true)
              }}
              markers={[]}
              highlight={origin.name}
              accents={others.map((i) => borders[i].name)}
            />
          </div>
          <div className="caption">
            <b>{origin.name}</b> is gold. {question}{' '}
            {view === 'Globe'
              ? 'Drag to rotate. Some areas may be out of view.'
              : 'Select land to change the starting area.'}
            <div role="status">
              {empty ? 'No mapped area at this point. Try a larger outline or use the menu.' : ''}
            </div>
          </div>
        </div>
        <div className="knobs">
          <label className="vlabel">
            Starting area
            <select value={origin.name} onChange={(e) => select(borderByName(e.target.value)!)}>
              {names.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
          <label className="vlabel">
            Find the fewest border steps to
            <select
              value={target?.name ?? ''}
              onChange={(e) => setTarget(borderByName(e.target.value))}
            >
              <option value="">Show all neighbours</option>
              {names.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
          {view === 'Globe' && (
            <Slider
              title="Globe zoom"
              unit="×"
              min={1}
              max={5}
              step={0.1}
              value={zoom}
              onChange={zoomTo}
            />
          )}
          <Stats>
            <Metric name="Mapped area" value={'≈ ' + areaFormat.format(origin.area) + ' km²'} />
            <Metric name="Neighbours" value={origin.adjacent.length} />
          </Stats>
          <div aria-live="polite">
            <h2 className="minor">{title}</h2>
            {target ? (
              <>
                <p>
                  {path.length
                    ? path.map((i) => borders[i].name).join(' → ')
                    : 'These two areas are disconnected in this map. Water crossings are outside the model.'}
                </p>
                <button className="textlink" onClick={() => setTarget(undefined)}>
                  Show all neighbours
                </button>
              </>
            ) : origin.adjacent.length ? (
              <div className="neighbours">
                {origin.adjacent.map((i) => (
                  <button className="tag" key={i} onClick={() => select(borders[i])}>
                    {borders[i].name}
                  </button>
                ))}
              </div>
            ) : (
              <p>This outline shares no boundary arcs with another area in this dataset.</p>
            )}
          </div>
          <div className="setup-link" key={link}>
            <CopyLink link={link} label="Copy atlas link" />
          </div>
        </div>
      </div>
      <div className="block split-page border-info">
        <section className="panel">
          <span className="kicker flex">
            <Route size={17} />
            Geography meets graph theory
          </span>
          <h2 className="minor">Can you reach Ecuador from Brazil in one step?</h2>
          <p>
            Try both areas. Each feature is a vertex. A shared boundary arc makes an undirected
            edge. Breadth-first search visits all one-step neighbours before two-step neighbours. It
            returns one of the shortest chains. Each edge costs one step, regardless of length.
          </p>
          <div className="actions">
            <button
              className="textlink"
              onClick={() => {
                select(start)
                setTarget(borderByName('Ecuador'))
                setView('Equal Earth')
                document.querySelector('.workbench')?.scrollIntoView()
              }}
            >
              Try Brazil → Ecuador
            </button>
            <a href="#/lesson/routing-01" className="textlink">
              Turn a map into a graph
            </a>
          </div>
        </section>
        <section className="panel pale">
          <h2 className="minor">Why is France a neighbour of Brazil?</h2>
          <p>
            The dataset groups French Guiana with metropolitan France. A single graph vertex can
            have disconnected pieces. A border chain tells you which map areas touch. It cannot
            establish a continuous walk.
          </p>
          <PublicLink href="https://www.diplomatie.gouv.fr/en/information-by-country/brazil/france-and-brazil">
            Background on the shared border
          </PublicLink>
        </section>
      </div>
      <p className="fine">
        This edition of Natural Earth has {borders.length} country and territory outlines.
        Generalisation omits smaller features and some borders. It reflects a particular dataset and
        date. The areas are spherical estimates of the drawn polygons, using a 6,371 km radius. See
        the <PublicLink href="https://d3js.org/d3-geo/math">calculation method</PublicLink>.
      </p>
    </>
  )
}
