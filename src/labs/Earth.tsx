import { CanopyRule } from './CanopyRule'
import { samples } from './classification'
import { useSetting } from './Settings'
import { oneOf, range } from './parameters'
import { daylight, districts, sediment, ndvi } from './models'
import { CSV } from '../components/Notebook'
import { Metric, Stats, Slider, Workbench, Choice, fmt, ink, leaf, blue } from './Controls'
export function Delta() {
  const [input, setInput] = useSetting('supply', 12, range(1, 25)),
    [trapped, setTrapped] = useSetting('trapped', 15, range(0, 100, 0.5)),
    [loss, setLoss] = useSetting('export', 9, range(0, 25))
  const delta = sediment(input, trapped, loss)
  const data = [
    ['Upstream', input, leaf],
    ['Trapped', (input * trapped) / 100, '#ae552a'],
    ['Delivered', input * (1 - trapped / 100), blue],
    ['Exported', loss, '#8c7451'],
  ] as const
  return (
    <Workbench
      caption="Drag the sliders to change annual mass flows. The bars use a common scale. The lower line accumulates a constant annual balance over ten years."
      controls={
        <>
          <Slider
            title="Upstream supply"
            value={input}
            min={1}
            max={25}
            onChange={setInput}
            unit=" Mt"
          />
          <Slider
            title="Trapped upstream"
            value={trapped}
            step={0.5}
            onChange={setTrapped}
            unit="%"
          />
          <Slider title="Exported to sea" value={loss} max={25} onChange={setLoss} unit=" Mt" />
          <Stats>
            <Metric name="Annual balance" value={fmt(delta, 2) + ' Mt'} />
            <Metric name="In ten years" value={fmt(delta * 10, 2) + ' Mt'} />
          </Stats>
          <p>
            {Math.abs(delta) < 1e-9
              ? 'Supply matches losses.'
              : delta < 0
                ? 'The delta loses sediment in this scenario.'
                : 'The delta retains some of the delivered sediment.'}{' '}
            One Mt is one million tonnes. A change in mass does not specify the shoreline position.
          </p>
          <CSV
            name="delta"
            rows={[
              ['year', 'supply_Mt', 'trapped_percent', 'export_Mt', 'storage_change_Mt'],
              ...Array.from({ length: 10 }, (_, i) => [
                i + 1,
                input,
                trapped,
                loss,
                (i + 1) * delta,
              ]),
            ]}
          />
        </>
      }
    >
      <svg
        viewBox="0 0 620 410"
        role="img"
        aria-label={'Annual sediment balance ' + fmt(delta, 2) + ' million tonnes.'}
      >
        <text x="33" y="35" fontWeight="700" fill={ink}>
          Sediment moving through a delta · Mt / year
        </text>
        {data.map(([label, value, c], i) => (
          <g key={label} transform={'translate(32 ' + (63 + i * 43) + ')'}>
            <text y="15" fill={ink}>
              {label}
            </text>
            <rect x="122" width="330" height="19" rx="4" fill="#dbe5df" />
            <rect x="122" width={value * 13.2} height="19" rx="4" fill={c} />
            <text x="467" y="16" fill={ink}>
              {fmt(value, 2)}
            </text>
          </g>
        ))}
        <text x="33" y="262" fontWeight="700" fill={ink}>
          Cumulative change in storage · Mt
        </text>
        <path stroke="#78978a" strokeDasharray="4 3" d="M40 331H570" />
        <text fill={ink} x="18" y="337">
          0
        </text>
        <path
          d={'M40 331L506 ' + (331 - delta * 2) + 'V331Z'}
          fill={delta < 0 ? '#f9dbc7' : '#b0d8bd'}
        />
        <path
          d={'M40 331L506 ' + (331 - delta * 2)}
          stroke={delta < 0 ? '#a04521' : leaf}
          strokeWidth={4}
        />
        <text fill={ink} x="516" y={337 - delta * 2}>
          {fmt(delta * 10, 1)}
        </text>
        <text fill={ink} x="40" y="398">
          Today
        </text>
        <text fill={ink} x="470" y="398">
          Year 10
        </text>
      </svg>
    </Workbench>
  )
}
const date = (day: number) =>
  new Date(Date.UTC(2025, 0, day)).toLocaleDateString('en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'short',
  })
export function Seasons() {
  const [lat, setLat] = useSetting('latitude', 40, range(-89, 89)),
    [day, setDay] = useSetting('day', 172, range(1, 365))
  const { declination, hours, noon } = daylight(lat, day)
  const days = Array.from({ length: 365 }, (_, i) => daylight(lat, i + 1))
  const points = days.map((d, i) => 50 + i * 1.43 + ',' + (339 - d.hours * 9)).join(' ')
  const x = 50 + (day - 1) * 1.43
  return (
    <Workbench
      caption="Idealised Sun position on a 365-day calendar. Day length follows the solar hour angle. Noon elevation is signed relative to the horizon."
      controls={
        <>
          <Slider title="Latitude" min={-89} max={89} value={lat} onChange={setLat} unit="°" />
          <Slider
            title="Day of year"
            min={1}
            max={365}
            value={day}
            onChange={setDay}
            format={date}
          />
          <div className="tags">
            {[81, 172, 264, 355].map((d) => (
              <button key={d} className="tag" aria-pressed={day === d} onClick={() => setDay(d)}>
                {date(d)}
              </button>
            ))}
          </div>
          <Stats>
            <Metric name="Daylight" value={fmt(hours, 2) + ' h'} />
            <Metric name="Noon Sun" value={fmt(noon) + '°'} />
          </Stats>
          <p>
            Solar declination is {fmt(declination)}°.{' '}
            {hours === 24
              ? 'The Sun stays above the horizon.'
              : hours === 0
                ? 'The Sun stays below the horizon.'
                : 'At the opposite latitude, the day lasts ' + fmt(24 - hours, 2) + ' hours.'}
          </p>
          <CSV
            name="sunlight"
            rows={[
              ['day', 'latitude_deg', 'hours', 'noon_elevation_deg', 'declination_deg'],
              ...days.map((d, i) => [i + 1, lat, d.hours, d.noon, d.declination]),
            ]}
          />
        </>
      }
    >
      <svg
        viewBox="0 0 620 402"
        role="img"
        aria-label={
          'Daylight throughout the year at ' +
          lat +
          ' degrees. ' +
          date(day) +
          ' has ' +
          fmt(hours) +
          ' hours.'
        }
      >
        <rect x="50" y="52" width="520" height="25" rx="5" fill="#143b50" />
        <rect
          x={310 - (hours * 520) / 48}
          y="52"
          width={(hours * 520) / 24}
          height="25"
          rx="4"
          fill="#ecac38"
        />
        <g fill={ink}>
          <text x="50" y="36">
            Midnight
          </text>
          <text x="310" textAnchor="middle" y="36">
            Solar noon
          </text>
          <text x="570" textAnchor="end" y="36">
            Midnight
          </text>
        </g>
        {[0, 6, 12, 18, 24].map((v) => (
          <g key={v} transform={'translate(0 ' + (339 - v * 9) + ')'}>
            <text fill={ink} x="39" textAnchor="end" y="5">
              {v}h
            </text>
            <path d="M50 0H571" stroke="#bacfc5" />
          </g>
        ))}
        <polygon points={'50,339 ' + points + ' 570.52,339'} fill="#f7c35d" opacity=".33" />
        <polyline fill="none" stroke={leaf} strokeWidth={3} points={points} />
        <line x1={x} x2={x} y1="111" y2="339" stroke={ink} strokeDasharray="4 4" />
        <circle fill={ink} stroke="#ffdf96" strokeWidth="4" cx={x} cy={339 - hours * 9} r={7} />
        {[1, 60, 121, 182, 244, 305, 365].map((d) => (
          <text
            key={d}
            x={50 + (d - 1) * 1.43}
            y="370"
            fontSize="15"
            textAnchor="middle"
            fill={ink}
          >
            {date(d)}
          </text>
        ))}
      </svg>
    </Workbench>
  )
}
export function Population() {
  const [mode, setMode] = useSetting<'Count' | 'Rate'>('stat', 'Count', oneOf(['Count', 'Rate'])),
    [threshold, setThreshold] = useSetting(
      'threshold',
      mode === 'Count' ? 100 : 15,
      range(0, mode === 'Count' ? 150 : 25),
    )
  const count = mode === 'Count'
  const cells = districts.map(([name, n, k]) => ({
    name,
    n,
    k,
    pct: (k * 100) / n,
    value: count ? k : (k * 100) / n,
  }))
  const max = Math.max(...cells.map((c) => c.value))
  return (
    <Workbench
      caption="Six fictional districts, drawn as equal tiles. Darker shading means more unmet demand on the selected scale. A gold dot marks values at or above your threshold."
      controls={
        <>
          <Choice
            label="Map statistic"
            active={mode}
            options={['Count', 'Rate'] as const}
            onChange={(v) => {
              setMode(v)
              setThreshold(v === 'Count' ? 100 : 15)
            }}
          />
          <Slider
            title={'Threshold' + (count ? ' · households' : '')}
            value={threshold}
            max={count ? 150 : 25}
            onChange={setThreshold}
            unit={count ? '' : '%'}
          />
          <Stats>
            <Metric name="Largest value" value={cells.find((c) => c.value === max)?.name} />
            <Metric
              name="At or above"
              value={cells.filter((c) => c.value >= threshold).length + ' / 6'}
            />
          </Stats>
          <p>
            {count
              ? 'Each number counts unserved households.'
              : 'Each rate divides unserved households by all households in the same district.'}{' '}
            Check the figures under each name.
          </p>
          <CSV
            name="neighbourhoods"
            rows={[
              ['district', 'households', 'unserved', 'unserved_percent'],
              ...cells.map((c) => [c.name, c.n, c.k, c.pct]),
            ]}
          />
        </>
      }
    >
      <svg
        viewBox="0 0 620 414"
        role="img"
        aria-label={cells
          .map((c) => c.name + ' ' + fmt(c.value) + (count ? ' households' : ' percent'))
          .join(', ')}
      >
        <text x="30" y="44" fontWeight="700" fill={ink}>
          {count ? 'Unserved households' : 'Percentage of households unserved'}
        </text>
        {cells.map(({ name, value, n, k }, i) => (
          <g
            key={name}
            transform={
              'translate(' + (30 + (i % 3) * 188) + ' ' + (74 + Math.floor(i / 3) * 151) + ')'
            }
          >
            <rect
              width="178"
              height="141"
              rx="9"
              fill={'hsl(166 53% ' + (86 - (65 * value) / max) + '%)'}
            />
            <g fill={value / max >= 0.59 ? 'white' : '#062a21'}>
              <text x="17" y="33" fontSize="17" fontWeight="600">
                {name}
              </text>
              <text x="17" y="85" fontWeight="650" fontSize="36">
                {fmt(value)}
                {count ? '' : '%'}
              </text>
              <text x="17" y="119" fontSize="15">
                {k} of {n}
              </text>
            </g>
            {value >= threshold && <circle cx="154" cy="26" r="8" fill="#ffd664" stroke={ink} />}
          </g>
        ))}
      </svg>
    </Workbench>
  )
}
const presets = samples.slice(0, 4)
export function Spectrum() {
  const [nir, setNir] = useSetting('nir', 60, range(0, 100)),
    [red, setRed] = useSetting('red', 20, range(0, 100))
  const index = ndvi(nir, red)
  return (
    <>
      <Workbench
        caption="Simulated surface reflectance. Near infrared is outside human vision and is drawn in purple. The index scale is illustrative, not a universal land-cover key."
        controls={
          <>
            <div className="tags">
              {presets.map(({ name: key, nir: n, red: r }) => (
                <button
                  className="tag"
                  key={key}
                  aria-pressed={n === nir && r === red}
                  onClick={() => {
                    setNir(n)
                    setRed(r)
                  }}
                >
                  {key}
                </button>
              ))}
            </div>
            <Slider title="Near infrared" value={nir} onChange={setNir} unit="%" />
            <Slider title="Red" value={red} onChange={setRed} unit="%" />
            <Stats>
              <Metric name="NDVI" value={index === null ? 'Undefined' : fmt(index, 3)} />
              <Metric name="Difference / sum" value={nir - red + ' / ' + (nir + red)} />
            </Stats>
            <p>
              {index === null
                ? 'No reflected signal. Mask this cell.'
                : index > 0
                  ? 'Near infrared exceeds red. Check for other causes before calling this vegetation.'
                  : index === 0
                    ? 'Equal signals give a valid zero.'
                    : 'Red exceeds near infrared. Water is one possible explanation.'}
            </p>
            <CSV
              name="spectrum"
              rows={[
                ['near_infrared', 'red', 'ndvi'],
                [nir / 100, red / 100, index ?? 'NA'],
              ]}
            />
          </>
        }
      >
        <svg
          viewBox="0 0 600 410"
          role="img"
          aria-label={
            'Red ' +
            red +
            ' percent. Near infrared ' +
            nir +
            ' percent. NDVI ' +
            (index ?? 'undefined')
          }
        >
          <defs>
            <linearGradient id="bands">
              <stop stopColor="#77523f" />
              <stop offset=".5" stopColor="#edd9a9" />
              <stop offset="1" stopColor="#277355" />
            </linearGradient>
          </defs>
          {[0, 25, 50, 75, 100].map((q) => (
            <g key={q} transform={'translate(0 ' + (250 - q * 2) + ')'}>
              <path d="M74 0H550" stroke="#bdcfc6" />
              <text x="60" y="5" textAnchor="end" fill={ink}>
                {q}%
              </text>
            </g>
          ))}
          {[
            [red, 143],
            [nir, 361],
          ].map(([value, x], i) => (
            <g key={x}>
              <rect
                x={x}
                y={250 - value * 2}
                width={112}
                height={value * 2}
                rx="3"
                fill={i ? '#69519d' : '#c2553d'}
              />
              <text x={x + 56} textAnchor="middle" y={238 - value * 2} fontWeight="700" fill={ink}>
                {value}%
              </text>
              <text x={x + 56} textAnchor="middle" y="277" fill={ink}>
                {i ? 'Near infrared' : 'Red'}
              </text>
            </g>
          ))}
          <rect x="72" y="334" width="474" height="20" fill="url(#bands)" rx="5" />
          {index !== null && (
            <path
              d="M-9 0 H9L0 12Z"
              transform={'translate(' + (309 + 237 * index) + ' 318)'}
              fill={ink}
            />
          )}
          {[-1, 0, 1].map((v) => (
            <text key={v} x={309 + 237 * v} y="380" textAnchor="middle" fill={ink}>
              {v}
            </text>
          ))}
        </svg>
      </Workbench>
      <CanopyRule current={index} />
    </>
  )
}
