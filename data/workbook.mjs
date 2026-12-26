// Run with Node.js 24. No npm install, credentials or network required.
import locations from './climate-1991-2020.json' with { type: 'json' }
import { balance, depths, span, sum, summary, windows } from './methods.mjs'

const [
  key = 'sao-paulo',
  width = '3',
  area = '80',
  capture = '80',
  demand = '120',
  capacity = '3000',
  pattern = 'seasonal',
] = process.argv.slice(2)
const cell = locations.features.find((f) => f.id === key)
if (!cell || !['even', 'seasonal'].includes(pattern)) {
  console.error(
    'node data/workbook.mjs CITY MONTHS ROOF_M2 CAPTURE_PERCENT L_PER_DAY TANK_L seasonal|even',
  )
  console.error(locations.features.map((f) => f.id).join(', '))
  process.exitCode = 1
} else {
  const depth = depths(cell)
  const totals = windows(depth, Number(width))
  const wettest = Math.max(...totals)
  const reports = balance(
    depth,
    Number(area),
    Number(capture) / 100,
    Number(demand),
    Number(capacity),
    pattern === 'even',
  )
  console.log(cell.properties.city, '· 1991–2020 · 365-day approximation')
  console.log('Annual depth in mm', sum(depth).toFixed(2))
  console.log(
    'Wettest window(s) by total depth',
    totals.flatMap((v, i) => (v === wettest ? [span(i, Number(width))] : [])).join(', '),
    wettest,
    'mm',
  )
  console.table(
    reports.map((row) =>
      Object.fromEntries(
        Object.entries(row).map(([k, v]) => [k, typeof v === 'number' ? v.toFixed(2) : v]),
      ),
    ),
  )
  console.log('Water balance in litres and fraction of demand supplied', summary(reports))
  console.log(cell.properties.source)
}
