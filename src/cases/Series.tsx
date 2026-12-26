import { months } from '../../data/methods.mjs'
import { fmt, Slider } from '../labs/Controls'

const colours = ['#a03d21', '#026254']
const letters = ['A', 'B']
function ticks(values: number[]) {
  const low = Math.min(...values, 0),
    high = Math.max(...values, 0)
  const raw = Math.max(1, high - low) / 5
  const order = 10 ** Math.floor(Math.log10(raw))
  const tick = [1, 2, 2.5, 5, 10].find((n) => n * order >= raw)! * order
  const first = Math.floor(low / tick)
  const last = Math.max(Math.ceil(high / tick), first + 1)
  return Array.from({ length: last - first + 1 }, (_, i) => (first + i) * tick)
}
type Props = {
  series: number[][]
  names: string[]
  unit: string
  title: string
  line: boolean
  position: number
  choose: (n: number) => void
  label: (n: number) => string
  rolling: boolean
}
export function Series({
  series,
  names,
  unit,
  title,
  line,
  position,
  choose,
  label,
  rolling,
}: Props) {
  const allCovered = unit === 'L' && series.flat().every((v) => v < 1e-8)
  const levels = ticks(series.flat())
  const low = levels[0],
    high = levels.at(-1)!
  const x = (i: number) => 76 + 45 * i
  const y = (value: number) => 264 - (236 * (value - low)) / (high - low)
  return (
    <section className="series" aria-label="Monthly comparison">
      <h2 className="minor">
        {title} · {label(position)}
      </h2>
      <div className="data-key" aria-live="polite">
        {series.map((row, j) => (
          <div key={j}>
            <span className="point-id" style={{ background: colours[j] }}>
              {letters[j]}
            </span>
            <span>
              {names[j]}
              <strong>
                {fmt(row[position], 2)} {unit}
              </strong>
            </span>
          </div>
        ))}
      </div>
      {allCovered ? (
        <div className="all-covered" role="status">
          <strong>Both locations meet demand in all 12 months.</strong>
          <span>
            Try raising daily demand or reducing the roof area to see where a shortage appears.
          </span>
        </div>
      ) : (
        <svg
          className="series-svg"
          viewBox="0 0 603 305"
          role="img"
          aria-label={
            title +
            ' in ' +
            unit +
            ' for ' +
            names.join(' and ') +
            '. Read exact values with the slider or open the data table.'
          }
        >
          <rect x={x(position) - 22} y={14} width={44} height={256} rx={7} fill="#fff0cc" />
          {levels.map((t, i) => (
            <g key={i}>
              <line x1="53" y1={y(t)} x2="593" y2={y(t)} stroke={t === 0 ? '#7f988a' : '#d8e3dc'} />
              <text x={47} y={y(t) + 5} textAnchor="end">
                {t >= 10000 ? String(t / 1000) + 'k' : String(Number(t.toFixed(2)))}
              </text>
            </g>
          ))}
          {series.map((row, j) => (
            <g key={j} fill={colours[j]}>
              {line && (
                <polyline
                  points={row.map((v, i) => x(i) + ',' + y(v)).join(' ')}
                  stroke={colours[j]}
                  fill="none"
                  strokeWidth={3.5}
                  strokeDasharray={j ? '7 4' : undefined}
                />
              )}
              {row.map((v, i) =>
                line ? (
                  j ? (
                    <rect x={x(i) - 5} y={y(v) - 5} width={10} height={10} rx={1} key={i} />
                  ) : (
                    <circle cx={x(i)} cy={y(v)} r={5} key={i} />
                  )
                ) : (
                  <rect
                    x={x(i) + (j ? 1 : -15)}
                    y={y(v)}
                    width={14}
                    height={Math.max(0, y(0) - y(v))}
                    rx={2.5}
                    key={i}
                  />
                ),
              )}
            </g>
          ))}
          {months.map((m, i) => (
            <g key={m}>
              <text x={x(i)} y={293} textAnchor="middle" fontWeight={i === position ? 800 : 500}>
                {m}
              </text>
              <rect
                x={x(i) - 22.5}
                y="0"
                width={45}
                height={305}
                fill="transparent"
                onClick={() => choose(i)}
                className="sample-pick"
              >
                <title>
                  {label(i) +
                    ' · ' +
                    series
                      .map((row, j) => names[j] + ' ' + fmt(row[i], 2) + ' ' + unit)
                      .join(' · ')}
                </title>
              </rect>
            </g>
          ))}
        </svg>
      )}
      <Slider
        title={rolling ? 'Starting month' : 'Inspect month'}
        min={1}
        max={12}
        value={position + 1}
        format={(v) => label(v - 1)}
        onChange={(n) => choose(n - 1)}
      />
      {!allCovered && (
        <p className="series-caption">
          {line
            ? 'A uses a solid line with circles. B uses a dashed line with squares.'
            : 'In each pair, A is the left bar and B is the right bar.'}{' '}
          Tap a month or move the slider.
        </p>
      )}
    </section>
  )
}
