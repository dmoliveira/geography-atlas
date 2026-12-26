import searchQuery from '../../examples/spatial-search.sql?url'
import { useSetting } from './Settings'
import { oneOf, range, traverseLegs, binaryGrid } from './parameters'
import { CSV } from '../components/Notebook'
import {
  patterns,
  moran,
  traverse,
  gridCoverage,
  circleOverlap,
  distance,
  sites,
  sensors,
  covered,
  spatialFilter,
  stations,
  type XY,
} from './models'
import { Choice, Stats, Metric, Slider, Workbench, fmt, ink, leaf, blue } from './Controls'

export function Traverse() {
  const [legs, setLegs] = useSetting<XY[]>(
    'legs',
    [
      [0, 100],
      [90, 100],
      [180, 100],
      [270, 99],
    ],
    traverseLegs,
  )
  const [which, setWhich] = useSetting('leg', 'Leg 4', oneOf(['Leg 1', 'Leg 2', 'Leg 3', 'Leg 4']))
  const index = Number(which.at(-1)) - 1
  const { points, length, gap } = traverse(legs)
  function change(k: number, v: number) {
    setLegs(legs.map((xy, i) => (i === index ? (k ? [xy[0], v] : [v, xy[1]]) : xy)))
  }
  const xs = points.map((p) => p[0]),
    ys = points.map((p) => p[1])
  const minX = Math.min(...xs),
    maxX = Math.max(...xs),
    minY = Math.min(...ys),
    maxY = Math.max(...ys)
  const scale = Math.min(430 / (maxX - minX), 295 / (maxY - minY))
  const mapped = points.map(([x, y]) => [
    290 + (x - (minX + maxX) / 2) * scale,
    210 - (y - (minY + maxY) / 2) * scale,
  ])
  return (
    <Workbench
      caption="Bearings increase clockwise from grid north. The view fits your path. White marks the start and gold the endpoint. The dashed segment is the closing error."
      controls={
        <>
          <Choice
            label="Survey leg"
            active={which}
            options={['Leg 1', 'Leg 2', 'Leg 3', 'Leg 4']}
            onChange={setWhich}
          />
          <Slider
            title="Bearing"
            max={359}
            value={legs[index][0]}
            onChange={(v) => change(0, v)}
            unit="°"
          />
          <Slider
            title="Distance"
            min={1}
            max={200}
            value={legs[index][1]}
            onChange={(v) => change(1, v)}
            unit=" m"
          />
          <table>
            <thead>
              <tr>
                <th>Leg</th>
                <th>Bearing</th>
                <th>Length</th>
              </tr>
            </thead>
            <tbody>
              {legs.map(([a, b], i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{a}°</td>
                  <td>{b} m</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Stats>
            <Metric name="Closure gap" value={fmt(gap, 3) + ' m'} />
            <Metric name="Total length" value={length + ' m'} />
          </Stats>
          <CSV
            name="traverse"
            rows={[
              ['leg', 'bearing_deg', 'distance_m', 'end_east_m', 'end_north_m'],
              ...legs.map((l, i) => [i + 1, ...l, ...points[i + 1]]),
            ]}
          />
        </>
      }
    >
      <svg
        viewBox="0 0 600 425"
        role="img"
        aria-label={'Four leg survey. Closure error ' + fmt(gap, 3) + ' metres.'}
      >
        <defs>
          <pattern id="graph" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M0 22V0H22" fill="none" stroke="#b7ccc1" />
          </pattern>
        </defs>
        <rect fill="url(#graph)" width="600" height="425" />
        <path d="M551 81V37L544 49M551 37L558 49" stroke={ink} fill="none" strokeWidth="2" />
        <text x="551" y="26" textAnchor="middle" fill={ink}>
          N
        </text>
        <polygon
          points={mapped.map((p) => p.join(',')).join(' ')}
          fill="#91c498"
          fillOpacity=".32"
          stroke="#ac5434"
          strokeWidth={2}
          strokeDasharray="6 4"
        />
        {legs.map((_, i) => (
          <g key={i}>
            <line
              x1={mapped[i][0]}
              y1={mapped[i][1]}
              x2={mapped[i + 1][0]}
              y2={mapped[i + 1][1]}
              stroke={i === index ? '#b75024' : leaf}
              strokeWidth={i === index ? 5 : 3}
            />
            <g
              transform={
                'translate(' +
                [(mapped[i][0] + mapped[i + 1][0]) / 2, (mapped[i][1] + mapped[i + 1][1]) / 2].join(
                  ',',
                ) +
                ')'
              }
            >
              <circle r={14} fill={i === index ? '#a33f1c' : leaf} />
              <text fontSize={16} fontWeight="bold" y={5} fill="white" textAnchor="middle">
                {i + 1}
              </text>
            </g>
          </g>
        ))}
        {mapped.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i === 0 ? 12 : 7}
            stroke={ink}
            fill={i === 4 ? '#ffc553' : 'white'}
            strokeWidth="2"
          />
        ))}
        <text x="24" y="407" fill={ink}>
          End (E, N) · {fmt(points[4][0], 2)}, {fmt(points[4][1], 2)} m
        </text>
      </svg>
    </Workbench>
  )
}

export function Overlay() {
  const [radius, setRadius] = useSetting('radius', 260, range(0, 450, 5)),
    [mode, setMode] = useSetting<'Union' | 'Overlap'>(
      'coverage',
      'Union',
      oneOf(['Union', 'Overlap']),
    )
  const [size, setSize] = useSetting('cell', '50 m', oneOf(['20 m', '50 m', '100 m'])),
    cell = parseInt(size)
  const both = mode === 'Overlap'
  const { area, points } = gridCoverage(radius, cell, both)
  const gap = distance(sensors[0], sensors[1])
  const lens = circleOverlap(radius, gap)
  const exact = both ? lens : 2 * Math.PI * radius ** 2 - lens
  const flags = sites.map((p) => covered(p, radius, both))
  return (
    <Workbench
      caption="The grid is 1,000 m wide and 600 m high. A square is filled when its centre qualifies. Numbered samples use exact point tests, including the circle boundary. Areas are clipped to the frame."
      controls={
        <>
          <Choice
            label="Coverage"
            options={['Union', 'Overlap'] as const}
            active={mode}
            onChange={setMode}
          />
          <Slider
            title="Sensor radius"
            value={radius}
            onChange={setRadius}
            max={450}
            step={5}
            unit=" m"
          />
          <strong>Cell size</strong>
          <Choice
            label="Cell size"
            options={['20 m', '50 m', '100 m']}
            active={size}
            onChange={setSize}
          />
          <Stats>
            <Metric name="Covered samples" value={flags.filter(Boolean).length + ' / 8'} />
            <Metric name="Estimated area" value={fmt(area / 10000, 2) + ' ha'} />
          </Stats>
          <p>
            Sensor centres are at (300, 300) and (700, 300) metres from the upper left. The blue
            outlines show the two radii.
          </p>
          {both && area === 0 && radius >= gap / 2 && (
            <p role="status">
              {radius === gap / 2
                ? 'The circles touch at one point. It qualifies but has zero area.'
                : 'The circles overlap, but no cell centre lies in the overlap. Try a finer grid.'}
            </p>
          )}
          <details>
            <summary>Check the area estimate</summary>
            <p>
              The grid counts {points.length} centres. Multiply by {fmt(cell ** 2)} m² per cell,
              then divide by 10,000 for hectares.
            </p>
            {radius <= 300 ? (
              <>
                <p>
                  For two full circles the geometric {both ? 'overlap' : 'union'} is{' '}
                  {fmt(exact / 10000, 4)} ha. The grid {area >= exact ? 'adds' : 'misses'}{' '}
                  {fmt(Math.abs(area - exact) / 10000, 4)} ha at this resolution.
                </p>
                <p>
                  When the circles overlap, their shared lens is twice the area of a circular sector
                  minus its triangle. With r in metres and angles in radians, that gives 2 × (r² ×
                  acos(200 ÷ r) − 200 × √(r² − 200²)). For the union, subtract that lens once from
                  2πr².
                </p>
              </>
            ) : (
              <p>
                These circles extend beyond the study frame. Reduce the radius to 300 m or less to
                compare both measures with full-circle geometry.
              </p>
            )}
          </details>
          <CSV
            name="coverage"
            rows={[
              ['sample', 'x_m', 'y_down_m', 'radius_m', 'test', 'included', 'cell_m', 'area_m2'],
              ...sites.map(([x, y], i) => [i + 1, x, y, radius, mode, +flags[i], cell, area]),
            ]}
          />
        </>
      }
    >
      <svg
        viewBox="0 0 1000 600"
        role="img"
        aria-label={
          'Included samples ' +
          flags
            .map((f, i) => (f ? i + 1 : null))
            .filter(Boolean)
            .join(', ')
        }
      >
        <defs>
          <pattern id="cells" width={cell} height={cell} patternUnits="userSpaceOnUse">
            <path d={'M0 ' + cell + 'V0H' + cell} stroke="#739e92" strokeWidth="1.5" fill="none" />
          </pattern>
        </defs>
        {points.map(([x, y]) => (
          <rect
            key={x + '-' + y}
            x={x - cell / 2}
            y={y - cell / 2}
            width={cell}
            height={cell}
            fill="#a1d6ab"
          />
        ))}
        <rect width="1000" height="600" fill="url(#cells)" />
        {sensors.map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={radius} stroke={blue} strokeWidth={4} fill="none" />
            <path d={'M' + (x - 15) + ' ' + y + 'h30m-15 -15v30'} stroke={blue} strokeWidth={9} />
          </g>
        ))}
        {sites.map(([x, y], i) => (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r={24}
              fill={flags[i] ? leaf : 'white'}
              stroke={ink}
              strokeWidth="3"
            />
            <text
              x={x}
              y={y + 9}
              textAnchor="middle"
              fontSize="28"
              fontWeight="bold"
              fill={flags[i] ? 'white' : ink}
            >
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
    </Workbench>
  )
}
export function Moran() {
  const [cells, setCells] = useSetting('cells', patterns.Split, binaryGrid)
  const key = Object.keys(patterns).find((k) => patterns[k].every((v, i) => cells[i] === v))
  const [rule, setRule] = useSetting<'Rook' | 'Queen'>('rule', 'Rook', oneOf(['Rook', 'Queen']))
  const { mean, index, w, products, ss } = moran(cells, rule === 'Queen')
  return (
    <Workbench
      caption="Select any square to switch between low (0) and high (1). Rook neighbours share edges. Queen neighbours can also touch at corners. Every pair contributes in both directions."
      controls={
        <>
          <div className="tags">
            {Object.keys(patterns).map((k) => (
              <button
                key={k}
                className="tag"
                aria-pressed={k === key}
                onClick={() => {
                  setCells(patterns[k])
                }}
              >
                {k}
              </button>
            ))}
          </div>
          <Choice
            label="Neighbour rule"
            active={rule}
            options={['Rook', 'Queen'] as const}
            onChange={setRule}
          />
          <Stats>
            <Metric name="Moran’s I" value={index === null ? 'Undefined' : fmt(index, 3)} />
            <Metric name="Mean" value={fmt(mean, 3)} />
          </Stats>
          <p>
            {ss === 0
              ? 'Every cell is equal. Variance is zero.'
              : 'I = (36 ÷ ' + w + ') × (' + fmt(products, 3) + ' ÷ ' + fmt(ss, 3) + ')'}
          </p>
          <small>
            Binary weights, no self-pairs. The numerator sums neighbour products of deviations. The
            denominator sums squared deviations.
          </small>
          <CSV
            name="spatial-grid"
            rows={[
              ['row', 'column', 'value', 'weights', 'moran_I'],
              ...cells.map((x, i) => [Math.floor(i / 6) + 1, (i % 6) + 1, x, rule, index ?? 'NA']),
            ]}
          />
        </>
      }
    >
      <div className="pixel-grid" role="group" aria-label="Editable six by six grid">
        {cells.map((v, i) => (
          <button
            key={i}
            aria-label={
              'Row ' + (Math.floor(i / 6) + 1) + ', column ' + ((i % 6) + 1) + ', value ' + v
            }
            aria-pressed={!!v}
            onClick={() => {
              setCells(cells.map((x, j) => (i === j ? 1 - x : x)))
            }}
          >
            {v}
          </button>
        ))}
      </div>
    </Workbench>
  )
}
export function IndexLab() {
  const [x, X] = useSetting('x', 300, range(0, 600)),
    [y, Y] = useSetting('y', 180, range(0, 360)),
    [radius, R] = useSetting('radius', 105, range(0, 175))
  const rows = spatialFilter([x, y], radius),
    candidates = rows.filter((p) => p.inBox).length,
    hits = rows.filter((p) => p.hit).length
  return (
    <Workbench
      caption="Tap the map or move the centre with the sliders. Green points are exact matches. Orange squares survive the rectangular test but fall outside the circle. Grey points are skipped."
      controls={
        <>
          <Slider title="East from left" value={x} max={600} onChange={X} unit=" m" />
          <Slider title="South from top" value={y} max={360} onChange={Y} unit=" m" />
          <Slider title="Radius" value={radius} max={175} onChange={R} unit=" m" />
          <Stats>
            <Metric name="Candidates" value={candidates} />
            <Metric name="Exact" value={hits} />
            <Metric name="Skipped" value={stations.length - candidates} />
          </Stats>
          <p>
            {candidates - hits} false positives out of {candidates} candidates. This scan
            illustrates filtering. An actual tree index would also avoid visiting whole groups of
            points.
          </p>
          <CSV
            name="search"
            rows={[
              ['id', 'x_m', 'y_down_m', 'centre_x', 'centre_y', 'radius', 'box', 'exact'],
              ...rows.map((p) => [p.i, p.x, p.y, x, y, radius, +p.inBox, +p.hit]),
            ]}
          />
          <a className="textlink" href={searchQuery} download="spatial-search.sql">
            Download SQL exercise
          </a>
          <small>
            Run the five project windows in SQLite. The script includes all 126 stations. Use the
            CSV for your own window.
          </small>
        </>
      }
    >
      <svg
        viewBox="0 0 600 360"
        role="img"
        aria-label={hits + ' out of ' + candidates + ' candidates are in the circle.'}
        style={{ cursor: 'crosshair' }}
        onClick={(e) => {
          const b = e.currentTarget.getBoundingClientRect()
          X(Math.round(((e.clientX - b.left) * 600) / b.width))
          Y(Math.round(((e.clientY - b.top) * 360) / b.height))
        }}
      >
        <rect
          x={x - radius}
          y={y - radius}
          width={2 * radius}
          height={2 * radius}
          stroke="#975833"
          strokeWidth="2"
          strokeDasharray="7 4"
          fill="#fae5bf"
        />
        <circle cx={x} cy={y} r={radius} fill="#b7ddc9" stroke={leaf} strokeWidth="2" />
        {rows.map((p) =>
          p.inBox && !p.hit ? (
            <rect key={p.i} x={p.x - 4} y={p.y - 4} width="8" height="8" fill="#a44520" />
          ) : (
            <circle key={p.i} cx={p.x} cy={p.y} r={p.hit ? 5 : 3} fill={p.hit ? leaf : '#758f89'} />
          ),
        )}
        <path d={'M' + (x - 10) + ' ' + y + 'h20m-10 -10v20'} stroke={ink} strokeWidth="3" />
      </svg>
    </Workbench>
  )
}
