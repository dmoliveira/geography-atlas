import climate from '../../data/climate-1991-2020.json'
import { balance, depths, months, span, sum, summary, windows } from '../../data/methods.mjs'
import { parseSetting, range, oneOf } from '../labs/parameters'
import { fmt } from '../labs/Controls'
import type { XY } from '../labs/models'
import type { Investigation } from './catalogue'
export const cells = climate.features
export type Cell = (typeof cells)[number]
export const coords = (cell: Cell) => cell.geometry.coordinates as XY
export const getCell = (id: string) => cells.find((f) => f.id === id)!
export const cellId = (id: string | null) => cells.find((f) => f.id === id)?.id
export const timings = ['Seasonal', 'Even'] as const
export const metrics = ['Temperature', 'Precipitation'] as const
export function settings(study: Investigation, input: string) {
  const q = new URLSearchParams(input.length < 700 ? input : '')
  const a = cellId(q.get('a')) ?? study.a
  let b: string = cellId(q.get('b')) ?? study.b
  if (a === b) b = a === study.b ? study.a : study.b
  return {
    a,
    b,
    month: parseSetting<number>(q.get('month'), 1, range(1, 12)),
    metric: parseSetting<(typeof metrics)[number]>(q.get('metric'), metrics[0], oneOf(metrics)),
    width: parseSetting<number>(q.get('width'), 3, range(1, 12)),
    roof: parseSetting<number>(q.get('roof'), 80, range(10, 250, 5)),
    capture: parseSetting<number>(q.get('capture'), 80, range(0, 100, 5)),
    demand: parseSetting<number>(q.get('demand'), 120, range(10, 500, 10)),
    tank: parseSetting<number>(q.get('tank'), 3000, range(0, 25000, 500)),
    timing: parseSetting<(typeof timings)[number]>(q.get('timing'), timings[0], oneOf(timings)),
  }
}
export type Setup = ReturnType<typeof settings>
export function studyLink(id: Investigation['id'], s: Setup) {
  const params = new URLSearchParams({ a: s.a, b: s.b, month: String(s.month) })
  const extra =
    id === 'seasons'
      ? (['metric'] as const)
      : id === 'windows'
        ? (['width'] as const)
        : (['roof', 'capture', 'demand', 'tank', 'timing'] as const)
  for (const k of extra) params.set(k, String(s[k]))
  return '#/case/' + id + '?' + params.toString()
}
function wet(totals: number[], width: number) {
  const top = Math.max(...totals)
  const ties = totals.flatMap((v, i) => (v === top ? [span(i, width)] : []))
  return (ties.length === 12 ? 'All starts tie' : ties.join(', ')) + ' · ' + fmt(top, 2) + ' mm'
}
export function calculate(cell: Cell, s: Setup, id: Investigation['id']) {
  const row = cell.properties,
    temps = row.temperature_C,
    depth = depths(cell)
  const totals = windows(depth, s.width)
  const tank = balance(depth, s.roof, s.capture / 100, s.demand, s.tank, s.timing === 'Even')
  const stats = summary(tank)
  const temperature = s.metric === 'Temperature'
  const reading =
    id === 'water'
      ? tank.map((r) => r.shortfall)
      : id === 'windows'
        ? totals
        : temperature
          ? temps
          : depth
  const result =
    id === 'water'
      ? fmt(100 * stats.fraction!, 1) + '% supplied'
      : id === 'windows'
        ? wet(totals, s.width)
        : temperature
          ? fmt(Math.max(...temps) - Math.min(...temps), 2) + ' °C range'
          : fmt(sum(depth), 2) + ' mm/year'
  const detail =
    id === 'water'
      ? fmt(stats.shortfall, 1) + ' L unmet · ' + fmt(stats.spill, 1) + ' L spilled'
      : id === 'windows'
        ? 'Wettest of 12 windows'
        : temperature
          ? 'Warmest in ' + months.filter((_, i) => temps[i] === Math.max(...temps)).join(', ')
          : 'Approximate annual total'
  return { cell, reading, result, detail, tank, totals, temps, depth }
}
export type Run = ReturnType<typeof calculate>
export function table(run: Run, id: Investigation['id'], s: Setup) {
  const water = id === 'water'
  const data: (string | number)[][] = water
    ? [
        [
          'Month',
          'Input mm',
          'Open L',
          'Inflow L',
          'Need L',
          'Supplied L',
          'Short L',
          'Spill L',
          'End L',
        ],
        ...run.tank.map((r) => [
          r.month,
          r.precipitation,
          r.start,
          r.inflow,
          r.demand,
          r.supplied,
          r.shortfall,
          r.spill,
          r.end,
        ]),
      ]
    : [
        [
          'Month',
          'Air °C',
          'Rate mm/day',
          'Depth mm',
          ...(id === 'windows' ? ['Window', 'Total mm'] : []),
        ],
        ...months.map((month, i) => [
          month,
          run.temps[i],
          run.cell.properties.precipitation_mm_day[i],
          run.depth[i],
          ...(id === 'windows' ? [span(i, s.width), run.totals[i]] : []),
        ]),
      ]
  return data.map((line) => line.map((v) => (typeof v === 'number' ? Number(v.toFixed(4)) : v)))
}
export function exportRows(runs: Run[], id: Investigation['id'], s: Setup) {
  const inputs =
    id === 'water'
      ? ['roof_m2', 'capture_pct', 'demand_L_day', 'capacity_L', 'pattern']
      : id === 'windows'
        ? ['window_months']
        : []
  const values =
    id === 'water'
      ? [s.roof, s.capture, s.demand, s.tank, s.timing]
      : id === 'windows'
        ? [s.width]
        : []
  return [
    ['cell', 'longitude', 'latitude', 'period', ...inputs, ...table(runs[0], id, s)[0]],
    ...runs.flatMap((run) =>
      table(run, id, s)
        .slice(1)
        .map((row) => [run.cell.id, ...coords(run.cell), '1991-2020', ...values, ...row]),
    ),
  ]
}
