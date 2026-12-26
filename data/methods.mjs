// The course and command-line workbook run the same calculations.
// The NASA series contain daily rates averaged for each calendar month.
export const days = Object.freeze([31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31])
export const months = Object.freeze('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '))
/** @param {readonly number[]} numbers */
export const sum = (numbers) => numbers.reduce((s, v) => s + v, 0)

/** @param {{properties:{precipitation_mm_day: number[]}}} feature */
export function depths(feature) {
  const rates = feature.properties.precipitation_mm_day
  if (rates.length !== 12 || !rates.every((rate) => Number.isFinite(rate) && rate >= 0))
    throw RangeError('Expected 12 nonnegative daily rates')
  return rates.map((rate, i) => rate * days[i])
}

// A circular window can run from December into January. Use hundredths
// of a millimetre to make equal totals equal in binary arithmetic.
/**
 * @param {number[]} depth
 * @param {number} width
 */
export function windows(depth, width) {
  if (depth.length !== 12 || !Number.isInteger(width) || width < 1 || width > 12)
    throw RangeError('Use 12 depths and a window of 1 to 12 months')
  const values = depth.map((v) => Math.round(100 * v))
  let total = sum(values.slice(0, width))
  const totals = [total / 100]
  for (let start = 1; start < 12; start++) {
    total -= values[start - 1]
    total += values[(start + width - 1) % 12]
    totals.push(total / 100)
  }
  return totals
}
/**
 * @param {number} first
 * @param {number} width
 */
export function span(first, width) {
  return width === 1 ? months[first] : months[first] + '–' + months[(first + width - 1) % 12]
}

// A classroom balance for a roof. An empty tank starts in January. Treat
// monthly precipitation as liquid. Meet demand before capping the carry-over.
// A bucket this coarse hides the timing of storms and dry days.
/**
 * @param {number[]} depth
 * @param {number} area Roof area in square metres
 * @param {number} efficiency Captured fraction between zero and one
 * @param {number} dailyDemand Litres per day
 * @param {number} capacity Stored litres
 */
export function balance(depth, area, efficiency, dailyDemand, capacity, even = false) {
  if (
    depth.length !== 12 ||
    ![...depth, area, efficiency, dailyDemand, capacity].every(
      (v) => Number.isFinite(v) && v >= 0,
    ) ||
    efficiency > 1
  )
    throw RangeError('Check the monthly depths, roof, efficiency, demand and capacity')
  const dailyRate = sum(depth) / 365
  let store = 0
  return depth.map((value, i) => {
    const precipitation = even ? dailyRate * days[i] : value
    const inflow = precipitation * area * efficiency
    const start = store
    const demand = days[i] * dailyDemand
    const supplied = Math.min(start + inflow, demand)
    const left = start + inflow - supplied
    store = Math.min(capacity, left)
    return {
      month: months[i],
      precipitation,
      start,
      inflow,
      demand,
      supplied,
      shortfall: demand - supplied,
      spill: left - store,
      end: store,
    }
  })
}
/** @param {ReturnType<typeof balance>} rows */
export function summary(rows) {
  if (rows.length !== 12) throw RangeError('Expect a complete year')
  const demand = sum(rows.map((r) => r.demand))
  const supplied = sum(rows.map((r) => r.supplied))
  return {
    demand,
    supplied,
    fraction: demand === 0 ? null : supplied / demand,
    shortfall: sum(rows.map((r) => r.shortfall)),
    spill: sum(rows.map((r) => r.spill)),
    inflow: sum(rows.map((r) => r.inflow)),
    final: rows[11].end,
  }
}
