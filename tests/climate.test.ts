import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { parseBook } from '../src/course/parse'
import { daylight } from '../src/labs/models'
import data from '../data/climate-1991-2020.json' with { type: 'json' }
import { balance, days, depths, months, span, sum, summary, windows } from '../data/methods.mjs'

const cell = (id: string) => data.features.find((f) => f.id === id)!
const close = (x: number, y: number) => assert.ok(Math.abs(x - y) < 1e-7, x + ' differs from ' + y)

test('climate cells have 12 months, unique coordinates and repeatable public queries', () => {
  const [seasons, sun, , , water] = parseBook(
    'climate',
    readFileSync('docs/course/climate.md', 'utf8'),
  )
  const temperatureText = seasons.reading.flatMap((s) => s.paragraphs).join(' ')
  for (const id of ['singapore', 'ulaanbaatar']) {
    const values = cell(id).properties.temperature_C
    const high = Math.max(...values)
    const low = Math.min(...values)
    for (const t of [high, low, high - low]) {
      assert(temperatureText.includes(t.toFixed(2).replace('-', '−') + '°C'))
    }
  }
  const rainfallText = water.reading.flatMap((s) => s.paragraphs).join(' ')
  for (const id of ['mumbai', 'singapore']) {
    const values = depths(cell(id))
    const annual = sum(values)
    assert(rainfallText.includes(values[6].toFixed(2) + ' mm'))
    assert(
      rainfallText.includes(annual.toLocaleString('en-US', { minimumFractionDigits: 2 }) + ' mm'),
    )
    assert(rainfallText.includes(((100 * values[6]) / annual).toFixed(1) + '%'))
  }
  for (const [name, january, july] of seasons.problem.rows) {
    const temperatures = data.features.find((f) => f.properties.city === name)!.properties
      .temperature_C
    assert.equal(january, temperatures[0].toFixed(2) + '°C')
    assert.equal(july, temperatures[6].toFixed(2) + '°C')
  }
  for (const [position, elevation, hours] of sun.problem.rows) {
    const [lat, day] = position.match(/\d+/g)!.map(Number)
    const model = daylight(lat, day)
    assert.equal(Number(elevation.replace('−', '-').slice(0, -1)), Number(model.noon.toFixed(1)))
    assert.equal(Number(hours.split(' ')[0]), Number(model.hours.toFixed(2)))
  }
  assert.equal(data.type, 'FeatureCollection')
  assert.equal(data.features.length, 24)
  assert.equal(new Set(data.features.map((f) => f.id)).size, 24)
  assert.equal(new Set(data.features.map((f) => f.geometry.coordinates.join())).size, 24)
  assert.equal(sum(days), 365)
  assert.deepEqual(
    months.map((m) => m.toUpperCase()),
    data.months,
  )
  for (const { type, id, geometry, properties: p } of data.features) {
    assert.equal(type, 'Feature')
    assert.match(id, /^[a-z-]+$/)
    assert.equal(geometry.type, 'Point')
    const [lon, lat] = geometry.coordinates
    assert(Math.abs(lat) <= 90 && Math.abs(lon) <= 180)
    const url = new URL(p.source)
    assert.equal(url.origin, 'https://power.larc.nasa.gov')
    assert.equal(url.searchParams.get('parameters'), 'T2M,PRECTOTCORR')
    assert.equal(url.searchParams.get('start'), '1991')
    assert.equal(url.searchParams.get('end'), '2020')
    assert.equal(Number(url.searchParams.get('latitude')), lat)
    assert.equal(Number(url.searchParams.get('longitude')), lon)
    assert.equal(p.temperature_C.length, 12)
    assert(p.temperature_C.every((x) => Number.isFinite(x) && x >= -80 && x <= 60))
    assert.equal(p.precipitation_mm_day.length, 12)
    assert(p.precipitation_mm_day.every((x) => Number.isFinite(x) && x >= 0))
  }
})

test('every sliding total matches an independent direct sum, including date wrap and ties', () => {
  for (const point of data.features) {
    const d = depths(point)
    for (let n = 1; n <= 12; n++) {
      const w = windows(d, n)
      assert.equal(w.length, 12)
      for (let i = 0; i < 12; i++) close(w[i], sum([...d, ...d].slice(i, i + n)))
      close(sum(w), sum(d) * n)
    }
    assert.equal(new Set(windows(d, 12)).size, 1)
  }
  const d = depths(cell('sao-paulo'))
  close(d[0], 7.73 * 31)
  close(sum(d), 1462)
  const t = windows(d, 3)
  assert.equal(t[11], 619.74)
  assert.equal(span(t.indexOf(Math.max(...t)), 3), 'Dec–Feb')
  assert.equal(span(0, 1), 'Jan')
  assert.throws(() => windows(d, 0))
  assert.throws(() => windows(d, 13))
  assert.throws(() => depths({ properties: { precipitation_mm_day: [-999] } }))
})

test('mass and demand are conserved each month across both timing scenarios and storage limits', () => {
  for (const f of data.features)
    for (const cap of [0, 3000, 25000])
      for (const even of [true, false]) {
        const d = depths(f)
        const rows = balance(d, 80, 0.8, 120, cap, even)
        for (const [i, row] of rows.entries()) {
          close(row.start, rows[i - 1]?.end ?? 0)
          close(row.start + row.inflow, row.end + row.supplied + row.spill)
          close(row.demand, row.supplied + row.shortfall)
          assert(row.end >= 0 && row.end <= cap)
          assert(row.shortfall >= 0 && row.spill >= 0)
        }
        const result = summary(rows)
        close(result.inflow, sum(d) * 64)
        close(result.inflow, result.final + result.spill + result.supplied)
        assert.equal(result.demand, 43800)
      }
  const wet = depths(cell('mumbai'))
  const seasonal = summary(balance(wet, 80, 0.8, 120, 3000))
  close(seasonal.shortfall, 18820.16)
  close(seasonal.spill, 124893.44)
  close(summary(balance(wet, 80, 0.8, 120, 3000, true)).fraction!, 1)
  assert.equal(summary(balance(wet, 80, 0.8, 0, 3000)).fraction, null)
  assert.equal(summary(balance(wet, 80, 0, 120, 3000)).fraction, 0)
  assert.throws(() => balance(wet, 80, 1.1, 1, 1))
  assert.throws(() => balance(wet, 80, 1, 1, -1))
})
