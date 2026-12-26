import { useState } from 'react'
import { ArrowRight, ArrowLeftRight, Check, Download, MapPinned, RotateCcw } from 'lucide-react'
import climate from '../../data/climate-1991-2020.json'
import { months, span } from '../../data/methods.mjs'
import { repo } from '../course'
import { Crumbs, Intro, PublicLink } from '../components/Shared'
import { CopyLink, CSV, download, Note, Save, useJournal } from '../components/Notebook'
import { Complete } from '../components/Learning'
import { Choice, Slider, fmt } from '../labs/Controls'
import { WorldMap } from '../labs/Globe'
import { arc, type XY } from '../labs/models'
import { Series } from './Series'
import { cases, type Investigation } from './catalogue'
import { briefs } from './briefs'
import {
  calculate,
  cells,
  coords,
  exportRows,
  getCell,
  metrics,
  settings,
  studyLink,
  table,
  timings,
  type Cell,
  type Setup,
} from './experiment'
import './study.css'

function Locations({ pair, choose }: { pair: Cell[]; choose: (i: number, id: string) => void }) {
  const [active, set] = useState<'A' | 'B'>('A')
  function pick(point: XY) {
    const f = cells.reduce((best, current) =>
      arc(coords(current), point) < arc(coords(best), point) ? current : best,
    )
    choose(active === 'A' ? 0 : 1, f.id)
  }
  return (
    <div className="case-map">
      <div className="case-projection">
        <WorldMap
          view="Equal Earth"
          center={[0, 0]}
          turn={() => {}}
          pick={pick}
          markers={pair.map(coords)}
          samples={cells.map(coords)}
        />
      </div>
      <div className="between">
        <b>Move point</b>
        <Choice label="Move point" options={['A', 'B'] as const} active={active} onChange={set} />
      </div>
      <p>
        Tap the map to choose the nearest sample. The line joins A and B along the shortest arc.
      </p>
      <strong>{fmt(arc(coords(pair[0]), coords(pair[1])), 0)} km apart</strong>
    </div>
  )
}
export default function ClimateStudy({ study }: { study: Investigation }) {
  const { book } = useJournal()
  const { id } = study
  const key = 'case/' + id
  const water = id === 'water',
    rolling = id === 'windows'
  const [s, update] = useState(() => settings(study, location.hash.split('?')[1] ?? ''))
  const patch = (values: Partial<Setup>) => update((prev) => ({ ...prev, ...values }))
  const pair = [getCell(s.a), getCell(s.b)]
  const swap = () => patch({ a: s.b, b: s.a })
  const choose = (i: number, value: string) => {
    if (value === pair[1 - i].id) swap()
    else patch(i ? { b: value } : { a: value })
  }
  const runs = pair.map((cell) => calculate(cell, s, id))
  const task = briefs[id]
  const temp = id === 'seasons' && s.metric === 'Temperature'
  const title = water
    ? 'Monthly shortfall'
    : rolling
      ? 'Precipitation by starting month'
      : temp
        ? 'Mean air temperature'
        : 'Monthly precipitation'
  const next = cases.find((c) => c.year === study.year + 1)
  return (
    <div className="wrap sub-page field-study">
      <Crumbs
        links={[
          ['Study plan', 'plan'],
          ['Climate study', ''],
        ]}
      />
      <Intro
        title={study.title}
        kicker={'Year ' + study.year + ' · NASA POWER · 1991–2020'}
        actions={
          <div className="actions">
            <button className="btn line" onClick={() => update(settings(study, ''))}>
              <RotateCcw size={16} /> Reset study
            </button>
            <Save id={key} name={study.title} />
          </div>
        }
      >
        {study.question}
      </Intro>
      <nav aria-label="Climate investigations" className="case-steps">
        {cases.map((c) => (
          <a key={c.id} href={studyLink(c.id, s)} aria-current={c.id === id ? 'page' : undefined}>
            <span>Year {c.year}</span>
            <b>
              {c.short}{' '}
              {book.done.includes('case/' + c.id) && <Check size={15} aria-label="Complete" />}
            </b>
          </a>
        ))}
      </nav>
      <div className="panel case-board">
        <div className="case-pair">
          {pair.map((cell, i) => (
            <label key={i} className="vlabel">
              Location {i ? 'B' : 'A'}
              <select value={cell.id} onChange={(e) => choose(i, e.currentTarget.value)}>
                {cells.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.properties.city} · {f.properties.region}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <button
            className="icon"
            onClick={swap}
            aria-label="Swap locations"
            title="Swap locations"
          >
            <ArrowLeftRight size={17} />
          </button>
        </div>
        <div className="case-work">
          <div className="case-graph">
            {id === 'seasons' && (
              <Choice
                label="Climate variable"
                options={metrics}
                active={s.metric}
                onChange={(metric) => patch({ metric })}
              />
            )}
            {rolling && (
              <Slider
                title="Window length"
                value={s.width}
                min={1}
                max={12}
                onChange={(width) => patch({ width })}
                format={(n) => n + (n === 1 ? ' month' : ' months')}
              />
            )}
            {water && (
              <Choice
                label="Precipitation timing"
                options={timings}
                active={s.timing}
                onChange={(timing) => patch({ timing })}
              />
            )}
            <Series
              title={title}
              line={temp}
              unit={water ? 'L' : temp ? '°C' : 'mm'}
              series={runs.map((r) => r.reading)}
              names={pair.map((c) => c.properties.city)}
              position={s.month - 1}
              choose={(i) => patch({ month: i + 1 })}
              label={(i) => (rolling ? span(i, s.width) : months[i])}
              rolling={rolling}
            />
          </div>
          <div className="case-side">
            {water ? (
              <div className="case-sliders">
                <h2 className="minor">Garden &amp; tank</h2>
                <p>
                  Begin January empty. The even scenario distributes the same annual depth equally
                  per day.
                </p>
                <Slider
                  title="Roof area"
                  min={10}
                  max={250}
                  step={5}
                  unit=" m²"
                  value={s.roof}
                  onChange={(roof) => patch({ roof })}
                />
                <Slider
                  title="Capture"
                  unit="%"
                  step={5}
                  value={s.capture}
                  onChange={(capture) => patch({ capture })}
                />
                <Slider
                  title="Daily demand"
                  min={10}
                  max={500}
                  step={10}
                  unit=" L"
                  value={s.demand}
                  onChange={(demand) => patch({ demand })}
                />
                <Slider
                  title="Tank capacity"
                  min={0}
                  max={25000}
                  step={500}
                  unit=" L"
                  value={s.tank}
                  onChange={(tank) => patch({ tank })}
                />
              </div>
            ) : (
              <Locations pair={pair} choose={choose} />
            )}
            <div className="city-results" aria-live="polite">
              {runs.map((run, i) => (
                <div key={i}>
                  <b>
                    {i ? 'B' : 'A'} · {run.cell.properties.city}
                  </b>
                  <strong>{run.result}</strong>
                  <small>{run.detail}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="case-tools actions">
          <CopyLink
            label="Copy study link"
            link={() => new URL(studyLink(id, s), location.href.split('?')[0]).href}
          />
          <CSV name={'climate-' + id} rows={exportRows(runs, id, s)} />
          <button
            className="textlink"
            onClick={() =>
              download(
                'terralab-24-locations.geojson',
                JSON.stringify(climate, null, 2),
                'application/geo+json',
              )
            }
          >
            <Download size={16} />
            All locations · GeoJSON
          </button>
        </div>
      </div>
      <p className="case-small">
        These samples represent grid cells near the named cities. The 30-year means smooth local
        differences and extremes. Depths use a 365-day year.{' '}
        {water &&
          'This simplified monthly model treats all precipitation as liquid. Use it for classroom comparisons only.'}
      </p>
      <details className="panel case-tables">
        <summary>Monthly data &amp; units</summary>
        <p>
          {water
            ? 'Opening storage plus inflow equals supplied water, spills and closing storage. Shortfall is unmet demand. Values in litres except precipitation depth in millimetres.'
            : 'Air temperature is measured in degrees Celsius at 2 m. Multiply the daily rate by the number of days in the month to estimate depth.'}{' '}
          Displayed values are rounded.
        </p>
        {runs.map((run, i) => {
          const [head, ...rows] = table(run, id, s)
          return (
            <div
              className="table-scroll"
              tabIndex={0}
              role="region"
              aria-label={run.cell.properties.city + ' table'}
              key={i}
            >
              <table>
                <caption>
                  {i ? 'B' : 'A'} · {run.cell.properties.city}
                </caption>
                <thead>
                  <tr>
                    {head.map((k) => (
                      <th key={k} scope="col">
                        {k}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([month, ...data], j) => (
                    <tr key={j} className={j === s.month - 1 ? 'inspecting' : ''}>
                      <th scope="row">{month}</th>
                      {data.map((v, k) => (
                        <td key={k}>{typeof v === 'number' ? fmt(v, 2) : v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        })}
      </details>
      <div className="split-page">
        <div className="stack">
          <section className="panel activity">
            <span className="kicker flex">
              <MapPinned size={18} />
              Year {study.year} investigation
            </span>
            <h2 className="minor">Test a prediction</h2>
            <p>{task.task}</p>
            <p>{task.method}</p>
            <details>
              <summary>Check the starting example</summary>
              <p>{task.answer}</p>
            </details>
            <p>{task.challenge}</p>
            <Complete label="Study" id={key} />
          </section>
          <Note
            id={key}
            prompt="My prediction, the cities I chose, one result with units and what I would change next time…"
          />
        </div>
        <aside className="stack">
          <section className="panel reading">
            <h2 className="minor">Explore the source</h2>
            <p>
              {climate.credit} {climate.version} · {climate.accessed}. About 0.5° latitude by 0.625°
              longitude per cell.
            </p>
            {pair.map((f) => (
              <PublicLink key={f.id} href={f.properties.source}>
                {f.properties.city} · NASA data
              </PublicLink>
            ))}
            <PublicLink href={repo + '/tree/main/data'}>Workbook &amp; JavaScript</PublicLink>
            <a className="textlink" href={'#/' + task.link}>
              {task.lesson}
              <ArrowRight size={16} />
            </a>
          </section>
          <div className="panel pale">
            <h2 className="minor">Compare your results</h2>
            <p>
              Share the study link and one prediction. Ask a classmate to challenge it by changing
              one setting. Your notes stay in this browser.
            </p>
            <a className="textlink" href="#/community">
              Visit the community <ArrowRight size={16} />
            </a>
          </div>
        </aside>
      </div>
      <div className="between bottom-nav">
        <a href="#/plan" className="textlink">
          Study plan
        </a>
        <a href={next ? studyLink(next.id, s) : '#/progress'} className="textlink">
          {next ? 'Next study · ' + next.short : 'My progress'} <ArrowRight size={16} />
        </a>
      </div>
    </div>
  )
}
