import { useMemo, useRef, useState, useEffect, type PointerEvent } from 'react'
import { useSetting } from './Settings'
import { oneOf, range, position, readCoordinates } from './parameters'
import {
  geoContains,
  geoDistance,
  geoEqualEarth,
  geoGraticule10,
  geoMercator,
  geoOrthographic,
  geoPath,
  type GeoPermissibleObjects,
} from 'd3-geo'
import { countries } from './borders'
import { Crosshair, RotateCcw } from 'lucide-react'
import { arc, clamp, wrap, type XY } from './models'
import { Choice, Metric, Slider, Stats, fmt, Workbench } from './Controls'
import { CSV } from '../components/Notebook'
import { useId } from 'react'
const sea = { type: 'Sphere' } as const,
  grid = geoGraticule10()
// A square world window reaches ±85.05°, keeping northern Greenland in view.
const mercatorBounds: [XY, XY] = [
  [128, 15],
  [512, 399],
]
const inWindow = ([x, y]: XY) =>
  x >= mercatorBounds[0][0] &&
  x <= mercatorBounds[1][0] &&
  y >= mercatorBounds[0][1] &&
  y <= mercatorBounds[1][1]
const projections = ['Globe', 'Equal Earth', 'Mercator'] as const
type View = (typeof projections)[number]
export const places: Record<string, XY> = {
  'Gulf of Guinea': [0, 0],
  London: [-0.13, 51.51],
  Quito: [-78.47, -0.18],
  Lima: [-77.04, -12.05],
  'São Paulo': [-46.63, -23.55],
  'Cape Town': [18.42, -33.92],
  Cairo: [31.24, 30.04],
  Nairobi: [36.82, -1.29],
  Reykjavík: [-21.94, 64.15],
  Nuuk: [-51.72, 64.18],
  Mumbai: [72.88, 19.08],
  Tokyo: [139.69, 35.68],
  Sydney: [151.21, -33.87],
  'Mexico City': [-99.13, 19.43],
  'New York': [-74.01, 40.71],
  Vancouver: [-123.12, 49.28],
  Suva: [178.45, -18.14],
}
const coords = ([lon, lat]: XY) =>
  fmt(Math.abs(lat), 2) +
  '°' +
  (lat < 0 ? 'S' : 'N') +
  '  ' +
  fmt(Math.abs(lon), 2) +
  '°' +
  (lon < 0 ? 'W' : 'E')
export function WorldMap({
  view,
  center,
  turn,
  pick,
  markers,
  samples = [],
  highlight,
  accents = [],
  zoom = 1,
}: {
  view: View
  center: XY
  turn: (xy: XY) => void
  pick: (xy: XY) => void
  markers: XY[]
  samples?: XY[]
  highlight?: string
  accents?: string[]
  zoom?: number
}) {
  const id = useId().replaceAll(':', '')
  const ref = useRef<{ x: number; y: number; xy: XY; moved: boolean } | null>(null)
  const round = view === 'Globe'
  const { projection, land, graticule, ocean, equator } = useMemo(() => {
    const projection = round
      ? geoOrthographic()
          .rotate([-center[0], -center[1]])
          .scale(189 * zoom)
          .translate([320, 207])
      : view === 'Mercator'
        ? geoMercator()
            .scale(192 / Math.PI)
            .translate([320, 207])
            .clipExtent(mercatorBounds)
        : geoEqualEarth().fitExtent(
            [
              [12, 12],
              [628, 402],
            ],
            sea,
          )
    const path = geoPath(projection)
    const land = countries.map((c) => ({ d: path(c) ?? '', name: c.properties.name }))
    return {
      projection,
      land,
      graticule: path(grid),
      ocean: path(sea),
      equator: path({
        type: 'LineString',
        coordinates: Array.from({ length: 73 }, (_, i) => [i * 5 - 180, 0]),
      }),
    }
  }, [view, round, center[0], center[1], zoom])
  const path = geoPath(projection)
  function move(e: PointerEvent<SVGSVGElement>) {
    const drag = ref.current
    if (!drag) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true
    if (drag.moved && round) {
      const ratio = (640 / e.currentTarget.getBoundingClientRect().width / zoom) * 0.32
      turn([wrap(drag.xy[0] - dx * ratio), clamp(drag.xy[1] + dy * ratio, -89.99, 89.99)])
    }
  }
  function release(e: PointerEvent<SVGSVGElement>) {
    const drag = ref.current
    ref.current = null
    if (!drag || drag.moved) return
    const box = e.currentTarget.getBoundingClientRect()
    const p: XY = [
      ((e.clientX - box.left) * 640) / box.width,
      ((e.clientY - box.top) * 414) / box.height,
    ]
    if (!projection.invert) return
    if (round && Math.hypot(p[0] - 320, p[1] - 207) > 189 * zoom) return
    if (view === 'Mercator' && !inWindow(p)) return
    const xy = projection.invert(p)
    if (!xy || xy.some((n) => !isFinite(n)) || Math.abs(xy[0]) > 180 || Math.abs(xy[1]) > 90) return
    const test = projection(xy)
    if (test && Math.hypot(test[0] - p[0], test[1] - p[1]) < 1) pick(xy)
  }
  return (
    <svg
      className={'world ' + (round ? 'draggable' : '')}
      viewBox="0 0 640 414"
      role="img"
      aria-label={
        view +
        ' projection. ' +
        (round ? 'Drag to turn. ' : '') +
        'Use the controls for keyboard access.'
      }
      onPointerDown={(e) => {
        if (e.button !== 0) return
        e.currentTarget.setPointerCapture(e.pointerId)
        ref.current = { x: e.clientX, y: e.clientY, xy: center, moved: false }
      }}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={() => {
        ref.current = null
      }}
    >
      <defs>
        <radialGradient id={id + 'light'} cx="32%" cy="22%" r="82%">
          <stop stopColor="#408d9e" />
          <stop offset=".84" stopColor="#136479" />
          <stop offset="1" stopColor="#08374b" />
        </radialGradient>
        <radialGradient id={id + 'shadow'} cx="36%" cy="30%" r="76%">
          <stop stopColor="#fff" stopOpacity=".12" />
          <stop offset=".65" stopColor="#0c2032" stopOpacity="0" />
          <stop offset="1" stopColor="#001c27" stopOpacity=".54" />
        </radialGradient>
      </defs>
      <path d={ocean ?? ''} fill={'url(#' + id + 'light)'} stroke="#a6dce0" strokeWidth="2" />
      {land.map(
        ({ name, d }, i) =>
          d && (
            <path
              key={i}
              d={d}
              stroke="#467960"
              fill={name === highlight ? '#ffd06e' : accents.includes(name) ? '#ee9473' : '#aad49e'}
              strokeWidth={0.7}
            >
              <title>{name}</title>
            </path>
          ),
      )}
      <path
        pointerEvents="none"
        d={graticule ?? ''}
        fill="none"
        stroke="#f5fff6"
        opacity=".32"
        strokeWidth=".65"
      />
      <path
        d={equator ?? ''}
        fill="none"
        stroke="#fff"
        strokeWidth="1.4"
        strokeDasharray="5 5"
        opacity=".68"
      />
      {round && <path pointerEvents="none" d={ocean ?? ''} fill={'url(#' + id + 'shadow)'} />}
      {markers.length === 2 && (
        <path
          d={path({ type: 'LineString', coordinates: markers }) ?? ''}
          fill="none"
          stroke="#fed35d"
          strokeWidth={3}
          strokeLinecap="round"
        />
      )}
      {samples.map((m, i) => {
        const point = projection(m)
        if (
          !point ||
          (round && geoDistance(center, m) > Math.PI / 2) ||
          (view === 'Mercator' && !inWindow(point))
        )
          return null
        return (
          <circle
            key={i}
            cx={point[0]}
            cy={point[1]}
            r={5.5}
            fill="#fff9dd"
            stroke="#16362c"
            strokeWidth={2}
          />
        )
      })}
      {markers.map((m, i) => {
        const p = projection(m)
        if (
          !p ||
          p.some((n) => !Number.isFinite(n)) ||
          (round && geoDistance(center, m) > Math.PI / 2) ||
          (view === 'Mercator' && !inWindow(p))
        )
          return null
        return (
          <g transform={'translate(' + p.join(' ') + ')'} key={i}>
            <circle r="12" fill={i ? '#064e48' : '#ac472a'} stroke="#fff" strokeWidth={2} />
            <text fontSize={13} fontWeight={700} fill="white" textAnchor="middle" y="4">
              {i ? 'B' : 'A'}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
const roundPoint = (xy: XY): XY => [+xy[0].toFixed(2), +xy[1].toFixed(2)]
function ExactFields({
  point: [x, y],
  target,
  place,
}: {
  point: XY
  target: string
  place: (p: XY) => void
}) {
  const [lat, north] = useState(String(y))
  const [lon, east] = useState(String(x))
  const [invalid, warn] = useState(false)
  useEffect(() => {
    north(String(y))
    east(String(x))
    warn(false)
  }, [x, y])
  return (
    <form
      className="coordinate-form"
      onSubmit={(e) => {
        e.preventDefault()
        const pair = readCoordinates(lat, lon)
        warn(pair === null)
        if (pair) place(pair)
      }}
    >
      <p>Use signed degrees with up to two decimal places. South and west are negative.</p>
      <label>
        Latitude · −90 to 90
        <input
          aria-label="Exact latitude"
          value={lat}
          autoComplete="off"
          onChange={(e) => {
            warn(false)
            north(e.target.value)
          }}
        />
      </label>
      <label>
        Longitude · −180 to 180
        <input
          aria-label="Exact longitude"
          value={lon}
          autoComplete="off"
          onChange={(e) => {
            warn(false)
            east(e.target.value)
          }}
        />
      </label>
      {invalid && (
        <p role="alert">
          Check both ranges. Enter numbers such as −12 and −77 without degree symbols.
        </p>
      )}
      <button className="btn line" type="submit">
        Place marker {target}
      </button>
      <small aria-live="polite">
        Marker {target} is at {coords([x, y])}.
      </small>
    </form>
  )
}

export function Globe() {
  const [view, setView] = useSetting<View>('view', 'Globe', oneOf(projections))
  const [center, setCenter] = useSetting<XY>('center', [10, 25], position(0))
  const [a, A] = useSetting<XY>('a', [0, 0], position(0.01)),
    [b, B] = useSetting<XY>('b', places.London, position(0.01))
  const [target, setTarget] = useSetting<'A' | 'B'>('active', 'B', oneOf(['A', 'B']))
  const point = target === 'A' ? a : b
  const [zoom, setZoom] = useSetting('zoom', 1, range(1, 3, 0.1))
  const pick = (xy: XY, recenter = false) => {
    const next = roundPoint(xy)
    ;(target === 'A' ? A : B)(next)
    if (recenter) setCenter(next)
  }
  const region = useMemo(
    () => countries.find((c) => geoContains(c as GeoPermissibleObjects, point))?.properties.name,
    [point],
  )
  const dist = arc(a, b)
  return (
    <Workbench
      caption={
        <>
          <b>A</b> {coords(a)} · <b>B</b> {coords(b)}
          <br />
          {view === 'Globe'
            ? 'Drag to rotate or set coordinates. Points on the far side are hidden.'
            : view === 'Mercator'
              ? 'Polar caps are cropped near 85°. Compare the size of Greenland with Africa.'
              : 'Equal Earth preserves relative area across latitudes.'}{' '}
          Tap the map to move {target}. The dashed line marks the equator.
        </>
      }
      controls={
        <>
          <Choice label="Projection" options={projections} active={view} onChange={setView} />
          <div className="between">
            <strong>Move marker</strong>
            <Choice
              label="Active marker"
              options={['A', 'B'] as const}
              active={target}
              onChange={setTarget}
            />
          </div>
          <label className="vlabel">
            Jump to a place
            <select
              value={
                Object.keys(places).find(
                  (k) => places[k][0] === point[0] && places[k][1] === point[1],
                ) ?? ''
              }
              onChange={(e) => {
                if (e.target.value) pick(places[e.target.value], true)
              }}
            >
              <option value="">Custom position</option>
              {Object.keys(places)
                .sort()
                .map((s) => (
                  <option key={s}>{s}</option>
                ))}
            </select>
          </label>
          <details>
            <summary>Enter exact coordinates</summary>
            <ExactFields key={target} point={point} target={target} place={(p) => pick(p, true)} />
          </details>
          <Slider
            title="Latitude"
            value={point[1]}
            min={-90}
            max={90}
            step={0.01}
            unit="°"
            onChange={(v) => pick([point[0], v], true)}
          />
          <Slider
            title="Longitude"
            value={point[0]}
            min={-180}
            max={180}
            step={0.01}
            unit="°"
            onChange={(v) => pick([v, point[1]], true)}
          />
          {view === 'Globe' && (
            <>
              <Slider
                title="Globe zoom"
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                unit="×"
                onChange={setZoom}
              />
              <div className="between">
                <button className="textlink" onClick={() => setCenter(point)}>
                  <Crosshair size={16} /> Centre on {target}
                </button>
                <button
                  className="textlink"
                  onClick={() => {
                    setZoom(1)
                    setCenter([10, 25])
                  }}
                >
                  <RotateCcw size={16} />
                  Reset view
                </button>
              </div>
            </>
          )}
          <Stats>
            <Metric name="Shortest arc" value={fmt(dist) + ' km'} />
            <Metric name={'At ' + target} value={region ?? 'Water or small island'} />
          </Stats>
          <CSV
            name="globe"
            rows={[
              ['marker', 'longitude_deg', 'latitude_deg', 'distance_km'],
              ['A', ...a, 0],
              ['B', ...b, dist],
            ]}
          />
        </>
      }
    >
      <WorldMap
        view={view}
        center={center}
        turn={setCenter}
        pick={pick}
        markers={[a, b]}
        highlight={region}
        zoom={zoom}
      />
    </Workbench>
  )
}
