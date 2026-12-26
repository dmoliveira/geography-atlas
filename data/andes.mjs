// The website and the classroom examples both use these data and functions.
import catalogue from './andes-2015-2024.json' with { type: 'json' }

export const { events, query, retrieved } = catalogue
export const thresholds = [5, 5.5, 6, 6.5, 7]
export const boundaries = [-70.25, -70, -69.75]
export const bounds = { west: -72.5, east: -65, south: -25, north: -20 }
const names = ['West', 'Centre', 'East']

/** @param {number[]} values */
export function median(values) {
  if (!values.length) return null
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

/** @param {number} longitude @param {number} [boundary] */
export function bandIndex(longitude, boundary = -70) {
  if (!boundaries.includes(boundary)) throw new RangeError('Unknown west–centre boundary')
  if (!Number.isFinite(longitude) || longitude < bounds.west || longitude > bounds.east)
    throw new RangeError('Longitude outside the study')
  // Each internal boundary belongs to the strip immediately east of it.
  return longitude < boundary ? 0 : longitude < -67.5 ? 1 : 2
}

/** @param {number} [minimum] @param {number} [boundary] */
export function transect(minimum = 5, boundary = -70) {
  if (!thresholds.includes(minimum)) throw new RangeError('Unknown magnitude threshold')
  const cuts = [bounds.west, boundary, -67.5, bounds.east]
  const sample = events.filter((e) => e.mag >= minimum)
  const bands = names.map((name, i) => {
    const depths = sample.filter((e) => bandIndex(e.longitude, boundary) === i).map((e) => e.depth)
    return { name, count: depths.length, median: median(depths) }
  })
  return { sample, bands, cuts }
}
