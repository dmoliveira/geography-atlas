import { Analysis } from './Analysis'
import { Slider, fmt, ink } from './Controls'
import { heights, width, spacing, sightline } from './models'
import { range } from './parameters'
import { useSetting } from './Settings'
import { CSV } from '../components/Notebook'

const x = (column: number) => 58 + (column - 1) * 16
const y = (m: number) => 220 - m * 0.4
const maxLift = 300

export function RowProfile({ row, onRow }: { row: number; onRow: (row: number) => void }) {
  const [lift, raise] = useSetting('lift', 0, range(0, maxLift))
  const ground = heights.slice((row - 1) * width, row * width)
  const { points, limit } = sightline(ground, lift)
  const first = points[0],
    last = points.at(-1)!
  const path = points.map((p) => x(p.column) + ',' + y(p.ground)).join(' ')
  const clear = limit.clearance > 0
  const state = clear ? 'Clear' : limit.clearance === 0 ? 'Touches' : 'Blocked'
  const colour = clear ? '#075b55' : '#a52e19'
  const gap = fmt(Math.abs(limit.clearance), 2) + ' m'
  const threshold = Math.max(0, Math.floor(lift - limit.clearance) + 1)
  const trials = [...new Set([0, 2, threshold - 1, threshold])]
    .filter((h) => h >= 0 && h <= maxLift)
    .sort((a, b) => a - b)
  const summary =
    'Row ' +
    row +
    '. ' +
    state +
    ' at column ' +
    limit.column +
    '. Line height ' +
    fmt(limit.line, 2) +
    ' metres. Ground height ' +
    limit.ground +
    ' metres.'
  return (
    <Analysis setting="profile" title="Inspect the row profile">
      <p>
        Look west to east along the selected row. The dashed line joins the two ends. Raise both
        ends by the same amount. What is the smallest whole-metre lift that clears every interior
        sample?
      </p>
      <svg role="img" aria-label={summary} viewBox="0 0 556 268" fill={ink}>
        <rect x="58" y="10" width="448" height="210" fill="#eef5ed" rx="5" />
        {[0, 100, 200, 300, 400, 500].map((h) => (
          <g key={h}>
            <line x1="58" x2="506" y1={y(h)} y2={y(h)} stroke="#b3c9c0" />
            <text x="50" y={y(h)} dy="0.35em" textAnchor="end">
              {h} m
            </text>
          </g>
        ))}
        <polygon points={'58,220 ' + path + ' 506,220'} fill="#bad4ac" />
        <polyline points={path} fill="none" stroke="#294d36" strokeWidth="2.2" />
        {points.map((p) => (
          <circle key={p.column} cx={x(p.column)} cy={y(p.ground)} r="2" fill="#214432" />
        ))}
        {[first, last].map((p) => (
          <line
            key={p.column}
            x1={x(p.column)}
            x2={x(p.column)}
            y1={y(p.line)}
            y2={y(p.ground)}
            stroke="#46526b"
            strokeWidth="2"
          />
        ))}
        <line
          x1="58"
          x2="506"
          y1={y(first.line)}
          y2={y(last.line)}
          stroke="white"
          strokeWidth="5"
        />
        <line
          x1="58"
          x2="506"
          y1={y(first.line)}
          y2={y(last.line)}
          stroke={colour}
          strokeWidth="3"
          strokeDasharray="7 4"
        />
        <line
          x1={x(limit.column)}
          x2={x(limit.column)}
          y1={y(limit.ground)}
          y2={y(limit.line)}
          stroke={colour}
          strokeWidth="2.5"
        />
        {[first, last, limit].map((p) => (
          <circle
            key={p.column}
            cx={x(p.column)}
            cy={y(p.line)}
            r="5"
            fill={colour}
            stroke="white"
            strokeWidth="2"
          />
        ))}
        <circle
          cx={x(limit.column)}
          cy={y(limit.ground)}
          r="6"
          stroke={colour}
          strokeWidth="2.5"
          fill="white"
        />
        {[1, 8, 15, 22, 29].map((c) => (
          <text key={c} x={x(c)} y="245" textAnchor="middle">
            {(c - 1) * spacing} m
          </text>
        ))}
      </svg>
      <div className="analysis-summary" aria-live="polite">
        <div>
          Line of sight<strong>{state}</strong>
          <small>Across row {row}</small>
        </div>
        <div>
          Smallest clearance
          <strong>
            {limit.clearance < 0 ? '−' : ''}
            {gap}
          </strong>
          <small>
            At column {limit.column} · {(limit.column - 1) * spacing} m east
          </small>
        </div>
        <div>
          Line height<strong>{fmt(limit.line, 2)} m</strong>
          <small>Ground at this point · {limit.ground} m</small>
        </div>
      </div>
      <Slider title="Profile row" min={1} max={width} value={row} onChange={onRow} />
      <Slider
        title="Lift at both ends"
        min={0}
        max={maxLift}
        value={lift}
        onChange={raise}
        unit=" m"
      />
      <div className="tags" role="group" aria-label="Try a lift">
        {trials.map((h) => (
          <button key={h} className="tag" onClick={() => raise(h)} aria-pressed={h === lift}>
            {h} m
          </button>
        ))}
      </div>
      <p>
        At column {limit.column}, the line is {fmt(first.line, 2)} + ({fmt(last.line, 2)} −{' '}
        {fmt(first.line, 2)}) × {limit.column - 1}/{width - 1} = {fmt(limit.line, 2)} m. Subtract{' '}
        {limit.ground} m of terrain to get the clearance. A line that only touches the ground fails
        a strict clearance test.
      </p>
      <small>
        Heights in metres. Horizontal distance runs from the west end. The row uses 50 m spacing,
        straight segments between samples and no buildings, curvature or atmospheric effects.
        Vertical scale is exaggerated. This is a geometric demonstration.
      </small>
      <CSV
        name="profile"
        label="Download profile CSV"
        rows={[
          ['row', 'column', 'east_m', 'terrain_m', 'equal_lift_m', 'line_m', 'clearance_m'],
          ...points.map((p) => [
            row,
            p.column,
            (p.column - 1) * spacing,
            p.ground,
            lift,
            p.line,
            p.clearance,
          ]),
        ]}
      />
    </Analysis>
  )
}
