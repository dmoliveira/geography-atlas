import { useSetting } from './Settings'
import { oneOf, range } from './parameters'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CSV } from '../components/Notebook'
import { nodes, edges, route, rankSites, alternatives } from './models'
import { Choice, Stats, Metric, Select, Workbench, Slider, fmt, ink, leaf, blue } from './Controls'
const bridges = {
  'Both open': [],
  'North closed': ['BD'],
  'South closed': ['CE'],
  'Both closed': ['BD', 'CE'],
}
type Access = keyof typeof bridges
export function Routing() {
  const [from, setFrom] = useSetting('from', 'A', oneOf(Object.keys(nodes))),
    [to, setTo] = useSetting('to', 'F', oneOf(Object.keys(nodes)))
  const [access, setAccess] = useSetting<Access>(
    'bridges',
    'Both open',
    oneOf(Object.keys(bridges)),
  )
  const closed = bridges[access] as string[]
  const network = edges.filter(([a, b]) => !closed.includes(a + b))
  const { frames, path } = route(from, to, network)
  const last = frames.length - 1
  const [step, setStep] = useSetting<number | null>('step', null, range(0, last))
  const t = step ?? last,
    frame = frames[t],
    finished = t === last
  const best = (a: string, b: string) =>
    finished &&
    path.some((p, i) => (p === a && path[i + 1] === b) || (p === b && path[i + 1] === a))
  const cost = (v: number) => (isFinite(v) ? v + ' min' : '∞')
  return (
    <Workbench
      caption={
        <>
          {finished
            ? path.length
              ? 'Best route · ' + path.join(' → ')
              : 'The destination cannot be reached.'
            : 'Settled · ' + (frame.settled.join(' → ') || 'No vertices yet')}
          <br />
          Edge labels show minutes. Green nodes have settled costs. Gold marks the final route.
          Crosses indicate closures.
        </>
      }
      controls={
        <>
          <div className="duo">
            <Select
              label="Start"
              options={Object.keys(nodes)}
              value={from}
              onChange={(s) => {
                setFrom(s)
                setStep(null)
              }}
            />
            <Select
              label="Destination"
              options={Object.keys(nodes)}
              value={to}
              onChange={(s) => {
                setTo(s)
                setStep(null)
              }}
            />
          </div>
          <Select
            label="River crossings"
            value={access}
            options={Object.keys(bridges)}
            onChange={(s) => {
              setAccess(s as Access)
              setStep(null)
            }}
          />
          <Stats>
            <Metric
              name={finished ? 'Fastest time' : 'Tentative time'}
              value={finished && !path.length ? 'No route' : cost(frame.cost[to])}
            />
            <Metric name="Settled" value={t + ' / 6'} />
          </Stats>
          <div className="between">
            <button className="textlink" onClick={() => setStep(0)}>
              Trace search
            </button>
            <div className="flex">
              <button
                className="icon"
                aria-label="Previous step"
                disabled={!t}
                onClick={() => setStep(t - 1)}
              >
                <ChevronLeft size={19} />
              </button>
              <button
                className="icon"
                aria-label="Next step"
                disabled={finished}
                onClick={() => setStep(t + 1)}
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>
          <small>
            Step {t} of {last}. Under each node is its best time so far. ∞ means no known path.
          </small>
          <CSV
            name="network"
            rows={[
              ['a', 'b', 'minutes', 'open', 'in_route', 'origin', 'destination'],
              ...edges.map(([a, b, v]) => [
                a,
                b,
                v,
                +!closed.includes(a + b),
                +best(a, b),
                from,
                to,
              ]),
            ]}
          />
        </>
      }
    >
      <svg
        viewBox="0 0 620 370"
        role="img"
        aria-label={
          'Route from ' +
          from +
          ' to ' +
          to +
          '. ' +
          Object.keys(nodes)
            .map((k) => k + ' ' + cost(frame.cost[k]))
            .join(', ')
        }
      >
        <path d="M325 -15C267 99 370 179 269 389" stroke="#96cdcf" strokeWidth="62" fill="none" />
        <path
          d="M325 -15C267 99 370 179 269 389"
          stroke="white"
          strokeWidth="1"
          strokeDasharray="8 11"
          fill="none"
        />
        {edges.map(([a, b, time]) => {
          const [x, y] = nodes[a],
            [u, v] = nodes[b],
            blocked = closed.includes(a + b)
          const used = frame.via[a] === b || frame.via[b] === a
          return (
            <g key={a + b}>
              {['BD', 'CE'].includes(a + b) && (
                <path
                  d={'M' + x + ' ' + y + ' L' + u + ' ' + v}
                  stroke="#fffaf0"
                  strokeWidth="15"
                />
              )}
              <line
                x1={x}
                y1={y}
                x2={u}
                y2={v}
                stroke={best(a, b) ? '#d99922' : blocked ? '#b94524' : used ? leaf : '#91aaa0'}
                strokeWidth={best(a, b) ? 7 : 3}
                strokeDasharray={blocked ? '5 4' : undefined}
              />
              <g transform={'translate(' + [(x + u) / 2, (y + v) / 2] + ')'}>
                <circle
                  r="15"
                  fill={blocked ? '#a83c20' : '#fffdf6'}
                  stroke={blocked ? '#a83c20' : '#9ab2a7'}
                />
                <text
                  textAnchor="middle"
                  fontWeight="bold"
                  y="6"
                  fontSize="17"
                  fill={blocked ? 'white' : ink}
                >
                  {blocked ? '×' : time}
                </text>
              </g>
            </g>
          )
        })}
        {Object.entries(nodes).map(([id, [x, y]]) => (
          <g key={id} transform={'translate(' + x + ',' + y + ')'}>
            <circle
              r="21"
              fill={frame.settled.includes(id) ? leaf : 'white'}
              stroke={id === to || id === from ? '#c0841f' : ink}
              strokeWidth="3"
            />
            <text
              y="6"
              textAnchor="middle"
              fill={frame.settled.includes(id) ? 'white' : ink}
              fontSize="19"
              fontWeight="bold"
            >
              {id}
            </text>
            <text
              y="44"
              textAnchor="middle"
              fill={ink}
              fontSize="15"
              fontWeight="600"
              paintOrder="stroke"
              stroke="#f0f5ee"
              strokeWidth={5}
            >
              {cost(frame.cost[id])}
            </text>
          </g>
        ))}
        <text fill={ink} x="27" y="342" fontSize="15">
          North bank crossing · B–D / South crossing · C–E
        </text>
      </svg>
    </Workbench>
  )
}

export function Design() {
  const [weight, setWeight] = useSetting('weight', 60, range(0, 100, 0.5))
  const [excluded, setExcluded] = useSetting(
    'exclude',
    'None',
    oneOf(['None', ...alternatives.map((s) => s[0])]),
  )
  const sites = rankSites(weight, excluded),
    winning = sites.filter((s) => s.wins)
  const lines = [leaf, blue, '#994b22']
  return (
    <Workbench
      caption="The lines show how scores change with the weight on access. A dashed line marks an ineligible alternative. All scores use illustrative, unitless preferences from zero to one."
      controls={
        <>
          <Slider title="Access weight" step={0.5} value={weight} onChange={setWeight} unit="%" />
          <div className="between">
            <span>Affordability weight</span>
            <strong>{fmt(100 - weight)}%</strong>
          </div>
          <Choice
            label="Weight presets"
            options={['0%', '60%', '62.5%', '80%', '100%']}
            active={weight + '%'}
            onChange={(v) => setWeight(parseFloat(v))}
          />
          <Select
            label="Exclude a site"
            value={excluded}
            onChange={setExcluded}
            options={['None', ...alternatives.map((s) => s[0])]}
          />
          <Stats>
            <Metric
              name={winning.length > 1 ? 'Tie' : 'Best eligible site'}
              value={winning.map((s) => s.name).join(' + ')}
            />
            <Metric name="Score" value={fmt(winning[0].score, 3)} />
          </Stats>
          <table>
            <thead>
              <tr>
                <th>Site</th>
                <th>Access</th>
                <th>Cost¹</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {sites.map((s) => (
                <tr key={s.name}>
                  <td>{s.name}</td>
                  <td>{s.access}</td>
                  <td>{s.cost}</td>
                  <td>{s.eligible ? fmt(s.score, 3) : 'Out'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <small>¹ Affordability, where higher is better.</small>
          <CSV
            name="ranking"
            rows={[
              ['site', 'access', 'affordability', 'access_percent', 'score', 'eligible', 'winner'],
              ...sites.map((s) => [
                s.name,
                s.access,
                s.cost,
                weight,
                s.score,
                +s.eligible,
                +s.wins,
              ]),
            ]}
          />
        </>
      }
    >
      <svg
        viewBox="0 0 620 415"
        role="img"
        aria-label={
          'Preference lines. At ' +
          weight +
          ' percent access, best sites are ' +
          winning.map((s) => s.name).join(', ')
        }
      >
        {[0, 25, 50, 75, 100].map((n) => (
          <g key={n}>
            <line x1={58 + n * 5} x2={58 + n * 5} y1={65} y2={335} stroke="#b7cabe" />
            <line y1={335 - n * 2.7} y2={335 - n * 2.7} x1="58" x2="558" stroke="#b7cabe" />
            <text fill={ink} x={58 + n * 5} y="360" textAnchor="middle">
              {n}%
            </text>
            <text fill={ink} x="46" textAnchor="end" y={341 - n * 2.7}>
              {n / 100}
            </text>
          </g>
        ))}
        <line
          x1={58 + weight * 5}
          x2={58 + weight * 5}
          y1="57"
          y2="335"
          stroke={ink}
          strokeDasharray="4 4"
          strokeWidth="2"
        />
        {sites.map((s, i) => (
          <g key={s.name} opacity={s.eligible ? 1 : 0.62}>
            <line
              x1={58 + i * 162}
              x2={85 + i * 162}
              y1="30"
              y2="30"
              stroke={lines[i]}
              strokeWidth="4"
            />
            <text x={93 + i * 162} y="36" fill={ink}>
              {s.name}
            </text>
            <line
              x1="58"
              x2="558"
              y1={335 - s.cost * 270}
              y2={335 - s.access * 270}
              stroke={lines[i]}
              strokeWidth="3.8"
              strokeDasharray={s.eligible ? undefined : '7 6'}
            />
            <circle
              cx={58 + weight * 5}
              cy={335 - s.score * 270}
              r={s.wins ? 9 : 6}
              stroke={lines[i]}
              strokeWidth="3"
              fill={s.wins ? '#ffe37a' : 'white'}
            />
          </g>
        ))}
        <text fill={ink} x="310" textAnchor="middle" y="397">
          Weight assigned to access
        </text>
      </svg>
    </Workbench>
  )
}
