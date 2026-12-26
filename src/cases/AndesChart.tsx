import { useId, type MouseEvent } from 'react'
import { geoPath, geoTransform } from 'd3-geo'
import { countries } from '../labs/borders'
import { bounds, type events, type transect } from '../../data/andes.mjs'

type Event = (typeof events)[number]
type Section = ReturnType<typeof transect>
const left = 70,
  span = 540,
  right = left + span
const top = 54,
  bottom = 414,
  datum = 498,
  base = 708
const x = (longitude: number) =>
  left + (span * (longitude - bounds.west)) / (bounds.east - bounds.west)
const y = (latitude: number) =>
  top + ((bottom - top) * (bounds.north - latitude)) / (bounds.north - bounds.south)
const down = (z: number) => datum + ((base - datum) * z) / 300
const project = geoPath(
  geoTransform({
    point(lon, lat) {
      this.stream.point(x(lon), y(lat))
    },
  }),
)
const region = countries
  .filter((c) => ['Chile', 'Bolivia', 'Argentina', 'Peru', 'Paraguay'].includes(c.properties.name))
  .map((c) => ({ name: c.properties.name, path: project(c) ?? '' }))
const plan = (e: Event) => y(e.latitude)
const section = (e: Event) => down(e.depth)

export function AndesChart({
  sample,
  bands,
  cuts,
  selected,
  onSelect,
  medians,
}: Section & {
  selected: Event
  onSelect: (id: string) => void
  medians: boolean
}) {
  const id = useId().replace(/:/g, '')
  const selectedX = x(selected.longitude)
  function pick(event: MouseEvent<SVGSVGElement>) {
    const svg = event.currentTarget
    const matrix = svg.getScreenCTM()
    if (!matrix) return
    const local = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
    const position = local.y < (bottom + datum) / 2 ? plan : section
    const distance = (q: Event) => Math.hypot(local.x - x(q.longitude), local.y - position(q))
    const nearest = sample.reduce((best, q) => (distance(q) < distance(best) ? q : best))
    if (distance(nearest) * Math.hypot(matrix.a, matrix.b) < 20) onSelect(nearest.id)
  }
  return (
    <svg
      className="andes-figure"
      viewBox="0 0 652 758"
      role="img"
      aria-label={
        sample.length +
        ' events in the central Andes. Both plots run west to east. Selected magnitude ' +
        selected.mag +
        ', depth ' +
        selected.depth +
        ' kilometres. See the strip table and event selector for values.'
      }
      onClick={pick}
    >
      <defs>
        <clipPath id={id + 'map'}>
          <rect x={left} y={top} width={span} height={bottom - top} />
        </clipPath>
        <linearGradient id={id + 'ground'} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#f4eddb" />
          <stop offset="1" stopColor="#e6d4bb" />
        </linearGradient>
      </defs>
      <g className="andes-titles">
        <text x={left} y="32">
          01 · Epicentres
        </text>
        <text x={left} y="478">
          02 · Depth in kilometres
        </text>
      </g>
      <text x={right} y="32" textAnchor="end">
        North ↑
      </text>
      <text x={right} y="478" textAnchor="end">
        East →
      </text>
      <g clipPath={'url(#' + id + 'map)'}>
        <rect x={left} y={top} width={span} height={bottom - top} fill="#c5e2e9" />
        {region.map((r) => (
          <path d={r.path} key={r.name} stroke="#63796a" fill="#e3ead5" strokeWidth={1.4} />
        ))}
      </g>
      <rect x={left} y={datum} width={span} height={base - datum} fill={'url(#' + id + 'ground)'} />
      {[-20, -21, -22, -23, -24, -25].map((lat) => (
        <g key={lat}>
          <line x1={left} x2={right} y1={y(lat)} y2={y(lat)} stroke="#62756d" opacity={0.32} />
          <text x={left - 10} y={y(lat)} dy=".35em" textAnchor="end">
            {-lat}°S
          </text>
        </g>
      ))}
      {[0, 100, 200, 300].map((depth) => (
        <g key={depth}>
          <line
            x1={left}
            x2={right}
            y1={down(depth)}
            y2={down(depth)}
            stroke="#887055"
            opacity={0.4}
          />
          <text x={left - 10} y={down(depth)} dy=".35em" textAnchor="end">
            {depth}
          </text>
        </g>
      ))}
      {cuts.map((lon) => (
        <g key={lon}>
          {[
            [top, bottom],
            [datum, base],
          ].map(([start, end]) => (
            <g key={start}>
              <line
                x1={x(lon)}
                x2={x(lon)}
                y1={start}
                y2={end}
                stroke="#415950"
                strokeDasharray="5 4"
                opacity={0.75}
              />
              <text x={x(lon)} y={end + 26} textAnchor="middle">
                {-lon}°W
              </text>
            </g>
          ))}
        </g>
      ))}
      <g className="andes-locations" textAnchor="middle">
        <text x={x(-71.55)} y={y(-22.55)}>
          Pacific
        </text>
        <text x={x(-69.5)} y={y(-24.7)}>
          Chile
        </text>
        <text x={x(-67.35)} y={y(-20.42)}>
          Bolivia
        </text>
        <text x={x(-66.25)} y={y(-24.7)}>
          Argentina
        </text>
      </g>
      <path
        d={`M${selectedX} ${plan(selected)}V${bottom} M${selectedX} ${datum}V${section(selected)}`}
        fill="none"
        stroke="#243d33"
        strokeWidth={1.8}
        strokeDasharray="4 5"
      />
      {medians &&
        bands.map(
          (b, i) =>
            b.median !== null && (
              <g key={b.name} className="andes-median">
                <line
                  x1={x(cuts[i]) + 3}
                  x2={x(cuts[i + 1]) - 3}
                  y1={down(b.median)}
                  y2={down(b.median)}
                  stroke="#fff"
                  strokeWidth={7}
                />
                <line
                  x1={x(cuts[i]) + 3}
                  x2={x(cuts[i + 1]) - 3}
                  y1={down(b.median)}
                  y2={down(b.median)}
                  stroke="#45244f"
                  strokeWidth={3}
                />
              </g>
            ),
        )}
      {[plan, section].map((pos, i) => (
        <g key={i}>
          <g stroke="#fff" strokeWidth=".75" opacity=".88">
            {sample.map((e) =>
              e.depth < 70 ? (
                <circle
                  key={e.id}
                  data-event={e.id}
                  cx={x(e.longitude)}
                  cy={pos(e)}
                  r="5"
                  fill="#b24526"
                />
              ) : (
                <path
                  key={e.id}
                  data-event={e.id}
                  transform={'translate(' + x(e.longitude) + ' ' + pos(e) + ')'}
                  d="M0 -6 5.4 0 0 6 -5.4 0Z"
                  fill="#065a55"
                />
              ),
            )}
          </g>
          <g
            transform={'translate(' + selectedX + ' ' + pos(selected) + ')'}
            className="andes-selected"
          >
            <circle r="12" fill="#ffcf6e" stroke="white" strokeWidth="5" />
            <circle r="12" fill="none" stroke="#172d2b" strokeWidth="3" />
            <circle r="4.5" fill="#172d2b" />
          </g>
        </g>
      ))}
    </svg>
  )
}
