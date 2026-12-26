import { useRef, useMemo } from 'react'
import { RowProfile } from './RowProfile'
import { useSetting } from './Settings'
import { oneOf, range } from './parameters'
import {
  clamp,
  contourSegments,
  neighbours,
  flow,
  drainage,
  heights as z,
  width as n,
  spacing,
  rad,
  type XY,
} from './models'
import { Choice, Metric, Slider, Stats, Workbench, fmt } from './Controls'
import { CSV } from '../components/Notebook'

const upstream = drainage(z, n)
const palette = [
  '#47785f',
  '#518e66',
  '#7ba563',
  '#aab868',
  '#c4c96f',
  '#d8c782',
  '#d7af77',
  '#bf976d',
  '#b5a28c',
  '#bdaea5',
  '#d4d4cf',
  '#f3f6ec',
]
const planPosition = (x: number, y: number): XY => [340 + 13.6 * (x - 14), 215 + 13.6 * (y - 14)]
const intervals = ['Off', '25 m', '50 m'] as const

function Contours({ interval }: { interval: number }) {
  const lines = useMemo(() => {
    const paths = []
    const low = Math.ceil(Math.min(...z) / interval) * interval,
      high = Math.max(...z)
    for (let level = low; level <= high; level += interval) {
      const segments = contourSegments(z, n, level)
      if (!segments.length) continue
      const d = segments
        .map(([a, b]) => 'M' + planPosition(...a).join(',') + 'L' + planPosition(...b).join(','))
        .join('')
      // Use real contour points. Keep the lowest label off the southern frame.
      const anchor = segments
        .flat()
        .reduce((p, q) => ((level === low ? q[1] < p[1] : q[1] > p[1]) ? q : p))
      paths.push({ level, d, label: planPosition(...anchor) })
    }
    return paths
  }, [interval])
  return (
    <g className="contours" fill="none" strokeLinecap="round">
      {lines.map(({ level, d }) => (
        <path
          d={d}
          key={level}
          data-level={level}
          stroke="#172f27"
          opacity={level % 100 ? 0.65 : 0.9}
          strokeWidth={level % 100 ? 0.9 : 1.9}
        >
          <title>{level} m contour</title>
        </path>
      ))}
      {lines
        .filter(({ level }) => level % 100 === 0)
        .map(({ level, label: [x, y] }) => (
          <text
            key={level}
            x={x}
            y={y}
            textAnchor="middle"
            dy=".34em"
            paintOrder="stroke"
            stroke="#fffef3"
            strokeWidth="5"
            strokeLinejoin="round"
            fill="#152f27"
            fontWeight="700"
            fontSize="16"
          >
            {level}
          </text>
        ))}
    </g>
  )
}

function FirstStep({ cell, next }: { cell: number; next?: number }) {
  const steps = neighbours(z, n, cell)
  return (
    <details>
      <summary>Check the first step</summary>
      {steps.length ? (
        <>
          <p>
            Divide the drop by the distance. A negative grade here goes uphill.{' '}
            {next === undefined
              ? 'No neighbour is lower.'
              : 'The arrow marks the steepest descent.'}
          </p>
          <table aria-label="D8 neighbours at the source">
            <thead>
              <tr>
                <th>Move</th>
                <th>Drop</th>
                <th>Run</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {steps.map((s) => (
                <tr key={s.next}>
                  <th scope="row">
                    {s.next === next && (
                      <span role="img" aria-label="Chosen">
                        →{' '}
                      </span>
                    )}
                    {s.direction}
                  </th>
                  <td>{s.drop} m</td>
                  <td>{fmt(s.length * spacing)} m</td>
                  <td>{fmt((s.gradient * 100) / spacing)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
          <small>Compare unrounded slopes. In a tie take the first maximum in this table.</small>
        </>
      ) : (
        <p>
          This source sits on the grid edge. The trace stops here because heights beyond the frame
          are unknown.
        </p>
      )}
    </details>
  )
}

export function Terrain() {
  const [az, setAz] = useSetting('rotation', 32, range(0, 360)),
    [el, setEl] = useSetting('elevation', 32, range(18, 42)),
    [factor, setFactor] = useSetting('scale', 1.7, range(0.5, 2.1, 0.1)),
    [light, setLight] = useSetting('light', 310, range(0, 360))
  const [view, setView] = useSetting<'Relief' | 'Plan'>('view', 'Relief', oneOf(['Relief', 'Plan']))
  const [interval, setInterval] = useSetting<(typeof intervals)[number]>(
    'contours',
    '50 m',
    oneOf(intervals),
  )
  const [cell, setCell] = useSetting('cell', 10 * n + 12, range(0, n * n - 1))
  const drag = useRef<{ x: number; y: number; az: number; el: number; move: boolean } | null>(null)
  const [catchment, setCatchment] = useSetting('upstream', 'off', oneOf(['on', 'off']))
  const sources = useMemo(() => upstream(cell), [cell])
  const row = Math.floor(cell / n) + 1
  const moveRow = (next: number) => setCell((cell % n) + (next - 1) * n)
  const trace = flow(z, n, cell)
  const flat = view === 'Plan'
  const { points, faces } = useMemo(() => {
    const a = az * rad,
      tilt = el * rad
    const pts = z.map((h, i) => {
      const x = (i % n) - 14,
        y = Math.floor(i / n) - 14
      const depth = x * Math.sin(a) + y * Math.cos(a)
      const s = 14
      return flat
        ? { p: planPosition(i % n, Math.floor(i / n)), depth: y }
        : {
            p: [
              340 + s * (x * Math.cos(a) - y * Math.sin(a)),
              246 +
                s * (depth * Math.sin(tilt) - (((h - 185) * factor) / spacing) * Math.cos(tilt)),
            ],
            depth,
          }
    })
    const faces = []
    for (let j = 0; j < n - 1; j++)
      for (let i = 0; i < n - 1; i++) {
        const k = j * n + i,
          indices = [k, k + 1, k + 1 + n, k + n]
        const h = indices.reduce((s, p) => s + z[p], 0) / 4
        const u = (z[k + 1] - z[k]) / spacing,
          v = (z[k + n] - z[k]) / spacing
        const diffuse =
          (-u * Math.sin(light * rad) + v * Math.cos(light * rad) + 0.9) / Math.hypot(u, v, 1)
        const c = palette[clamp(Math.floor((h - 100) / 28), 0, palette.length - 1)]
        const mul = clamp(0.61 + 0.39 * diffuse, 0.46, 1.07)
        const color =
          'rgb(' +
          [1, 3, 5].map((o) => Math.round(parseInt(c.slice(o, o + 2), 16) * mul)).join(',') +
          ')'
        faces.push({
          k,
          depth: indices.reduce((sum, p) => sum + pts[p].depth, 0),
          points: indices.map((index) => pts[index].p.join(',')).join(' '),
          color,
        })
      }
    return { points: pts.map((pt) => pt.p as XY), faces: faces.sort((a, b) => a.depth - b.depth) }
  }, [az, el, flat, factor, light])
  const end = trace.at(-1)!
  const surface = (
    <Workbench
      caption={
        <>
          A synthetic 1.4 km square · {spacing} m spacing ·{' '}
          {flat ? 'North is up.' : 'Drag the model to rotate.'}{' '}
          {flat && interval !== 'Off' && <>Contours every {interval}, bold every 100 m. </>}
          Tap to move the white source. The blue overlay follows the steepest downhill neighbour
          until a sink or edge. Ties use row order.
          {flat &&
            catchment === 'on' &&
            ' Gold cells flow into the selected point, including the point itself.'}
        </>
      }
      controls={
        <>
          <Choice
            label="Terrain view"
            options={['Relief', 'Plan'] as const}
            active={view}
            onChange={setView}
          />
          {flat && (
            <div>
              <strong>Contour interval</strong>
              <Choice
                label="Contour interval"
                options={intervals}
                active={interval}
                onChange={setInterval}
              />
            </div>
          )}
          {!flat && (
            <>
              <Slider title="Rotation" max={360} value={az} onChange={setAz} unit="°" />
              <Slider
                title="Camera elevation"
                min={18}
                max={42}
                value={el}
                onChange={setEl}
                unit="°"
              />
              <Slider
                title="Vertical exaggeration"
                min={0.5}
                max={2.1}
                step={0.1}
                value={factor}
                onChange={setFactor}
                unit="×"
              />
            </>
          )}
          <Slider title="Light direction" max={360} value={light} onChange={setLight} unit="°" />
          <Slider
            title="Source column"
            min={1}
            max={n}
            value={(cell % n) + 1}
            onChange={(i) => setCell(cell - (cell % n) + i - 1)}
          />
          <Slider title="Source row" min={1} max={n} value={row} onChange={moveRow} />
          <Stats>
            <Metric name="Source" value={z[cell] + ' m'} />
            <Metric name="Drop" value={z[cell] - z[end] + ' m'} />
            <Metric name="Steps" value={trace.length - 1} />
          </Stats>
          {flat && (
            <div className="terrain-catchment">
              <label>
                <input
                  type="checkbox"
                  checked={catchment === 'on'}
                  onChange={(e) => setCatchment(e.target.checked ? 'on' : 'off')}
                />
                Show contributing cells
              </label>
              {catchment === 'on' && (
                <>
                  <p aria-live="polite">
                    <strong>
                      {sources.size} {sources.size === 1 ? 'cell' : 'cells'} ·{' '}
                      {fmt((sources.size * spacing ** 2) / 10000, 2)} ha
                    </strong>
                  </p>
                  <small>
                    Include the source. Count each sample as a full {spacing} m square. The grid
                    stops at its edges, even if water could come from beyond them.
                  </small>
                </>
              )}
            </div>
          )}
          <FirstStep cell={cell} next={trace[1]} />
          <CSV
            name="terrain"
            rows={[
              ['row', 'column', 'height_m', 'flow_step_zero_based', 'contributes_to_source'],
              ...z.map((h, i) => [
                Math.floor(i / n) + 1,
                (i % n) + 1,
                h,
                trace.includes(i) ? trace.indexOf(i) : '',
                Number(sources.has(i)),
              ]),
            ]}
          />
        </>
      }
    >
      <svg
        className="draggable"
        viewBox="0 0 680 430"
        role="img"
        aria-label={
          'Elevation grid with a flow path from ' + z[cell] + ' to ' + z[end] + ' metres.'
        }
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          drag.current = { x: e.clientX, y: e.clientY, az, el, move: false }
        }}
        onPointerMove={(e) => {
          const d = drag.current
          if (!d) return
          const dx = e.clientX - d.x,
            dy = e.clientY - d.y
          if (Math.abs(dx) + Math.abs(dy) > 4) d.move = true
          if (!flat && d.move) {
            setAz(Math.round((d.az + dx * 0.5 + 720) % 360))
            setEl(clamp(Math.round(d.el + dy * 0.24), 18, 42))
          }
        }}
        onPointerCancel={() => {
          drag.current = null
        }}
        onPointerUp={(e) => {
          if (drag.current && !drag.current.move) {
            const box = e.currentTarget.getBoundingClientRect()
            const x = ((e.clientX - box.left) * 680) / box.width,
              y = ((e.clientY - box.top) * 430) / box.height
            const distances = points.map(([u, v]) => Math.hypot(u - x, v - y))
            const min = Math.min(...distances)
            if (min < 24) setCell(distances.indexOf(min))
          }
          drag.current = null
        }}
      >
        {faces.map((f) => (
          <polygon key={f.k} points={f.points} fill={f.color} stroke={f.color} strokeWidth={1} />
        ))}
        {faces.map((f) => (
          <polygon
            key={f.k}
            points={f.points}
            fill="none"
            stroke="#132e23"
            strokeWidth=".6"
            opacity=".25"
          />
        ))}
        {flat && catchment === 'on' && (
          <g
            className="contributing-cells"
            stroke="#663a0b"
            strokeWidth="1.4"
            fill="#ffd45f"
            fillOpacity="0.9"
          >
            {[...sources].map((i) => (
              <rect
                key={i}
                x={points[i][0] - 6.8}
                y={points[i][1] - 6.8}
                width="13.6"
                height="13.6"
              />
            ))}
          </g>
        )}
        {flat && interval !== 'Off' && <Contours interval={parseInt(interval)} />}
        {[
          ['#103f57', 7],
          ['#79f1ff', 3.5],
        ].map(([color, w]) => (
          <polyline
            key={color}
            stroke={String(color)}
            strokeWidth={w}
            strokeLinejoin="round"
            fill="none"
            points={trace.map((i) => points[i].join(',')).join(' ')}
          />
        ))}
        <circle
          cx={points[end][0]}
          cy={points[end][1]}
          r="5"
          fill="#87f6ff"
          stroke="#1d4958"
          strokeWidth="2"
        />
        <circle
          cx={points[cell][0]}
          cy={points[cell][1]}
          r="8"
          fill="#fff"
          stroke="#145365"
          strokeWidth="3"
        />
        <g transform="translate(50 353)" fill="#164a42">
          <g transform={'rotate(' + (flat ? 0 : az) + ')'}>
            <path d="M0 -21 8 12 0 6 -8 12Z" />
            <text x="0" y="-28" textAnchor="middle" fontSize="16" fontWeight="bold">
              N
            </text>
          </g>
        </g>
        {palette.map((c, i) => (
          <rect key={i} fill={c} x={646} y={291 - i * 13} width={12} height={13} />
        ))}
        <g textAnchor="middle" fill="#335549" fontSize="14">
          <text x="648" y="136">
            408+
          </text>
          <text x="648" y="322">
            &lt;128 m
          </text>
        </g>
      </svg>
    </Workbench>
  )
  return (
    <>
      {surface}
      <RowProfile row={row} onRow={moveRow} />
    </>
  )
}
