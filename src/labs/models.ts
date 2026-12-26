// Pure computations used by lab controls, CSV downloads and worked-example tests.
export const rad = Math.PI / 180
export const clamp = (x: number, min: number, max: number) => Math.max(min, Math.min(max, x))
export const wrap = (x: number) => ((((x + 180) % 360) + 360) % 360) - 180
export type XY = [number, number]
export const distance = ([x, y]: XY, [a, b]: XY) => Math.hypot(x - a, y - b)
export function arc([lon, lat]: XY, [x, y]: XY) {
  const a =
    Math.sin(((lat - y) * rad) / 2) ** 2 +
    Math.cos(lat * rad) * Math.cos(y * rad) * Math.sin(((lon - x) * rad) / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(clamp(a, 0, 1)))
}
export const sediment = (supply: number, trappedPct: number, loss: number) =>
  supply * (1 - trappedPct / 100) - loss
// Idealised non-leap year with an equinox near day 81. The Sun is a point.
export function daylight(latitude: number, day: number) {
  const declination = 23.44 * Math.sin((2 * Math.PI * (day - 81)) / 365)
  const angle =
    Math.abs(declination) < 1e-12 ? 0 : -Math.tan(latitude * rad) * Math.tan(declination * rad)
  const hours = (24 * Math.acos(clamp(angle, -1, 1))) / Math.PI
  return { declination, hours, noon: 90 - Math.abs(latitude - declination) }
}
export const districts = [
  ['Pines', 400, 72],
  ['Hill', 750, 75],
  ['Junction', 1600, 144],
  ['Lake', 320, 80],
  ['Market', 900, 54],
  ['Harbour', 1250, 150],
] as const
export function traverse(legs: XY[]) {
  const points: XY[] = [[0, 0]]
  let length = 0
  for (const [bearing, size] of legs) {
    const [x, y] = points.at(-1)!
    points.push([x + Math.sin(rad * bearing) * size, y + Math.cos(rad * bearing) * size])
    length += size
  }
  const gap = distance(points[0], points.at(-1)!)
  return { points, length, gap: gap < 1e-8 ? 0 : gap }
}
export const sensors: XY[] = [
  [300, 300],
  [700, 300],
]
export const sites: XY[] = [
  [60, 120],
  [160, 480],
  [320, 240],
  [500, 300],
  [500, 150],
  [740, 400],
  [900, 150],
  [880, 540],
]
export function covered(point: XY, radius: number, intersection: boolean) {
  const hits = sensors.map((c) => distance(c, point) <= radius)
  return intersection ? hits.every(Boolean) : hits.some(Boolean)
}
// Two equal-radius discs on an unbounded plane. Subtract the triangle
// from each sector. The caller must check for clipping to the study frame.
export function circleOverlap(radius: number, separation: number) {
  if (separation >= 2 * radius) return 0
  const a = separation / 2
  return 2 * (radius ** 2 * Math.acos(a / radius) - a * Math.sqrt(radius ** 2 - a ** 2))
}
export function gridCoverage(radius: number, cell: number, intersection: boolean) {
  const points: XY[] = []
  for (let x = cell / 2; x < 1000; x += cell)
    for (let y = cell / 2; y < 600; y += cell) {
      if (covered([x, y], radius, intersection)) points.push([x, y])
    }
  return { points, area: points.length * cell ** 2 }
}
export function ndvi(nir: number, red: number) {
  return nir + red === 0 ? null : (nir - red) / (nir + red)
}
export const patterns: Record<string, number[]> = {
  Split: Array.from({ length: 36 }, (_, i) => +(i % 6 < 3)),
  Checkerboard: Array.from({ length: 36 }, (_, i) => (i + Math.floor(i / 6)) % 2),
  Scattered: '101100011001010101111000010110100101'.split('').map(Number),
  Constant: Array(36).fill(0),
}
// Binary symmetric, unstandardised weights. Each undirected pair contributes twice.
export function moran(values: number[], queen: boolean) {
  const width = Math.sqrt(values.length)
  if (!Number.isInteger(width)) throw Error('Expected a square grid')
  const n = values.length,
    mean = values.reduce((a, b) => a + b, 0) / n
  const z = values.map((x) => x - mean)
  let w = 0,
    products = 0
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const dx = Math.abs((i % width) - (j % width)),
        dy = Math.abs(Math.floor(i / width) - Math.floor(j / width))
      if ((queen ? Math.max(dx, dy) : dx + dy) === 1) {
        w++
        products += z[i] * z[j]
      }
    }
  const ss = z.reduce((s, x) => s + x * x, 0)
  return { mean, ss, products, w, index: !ss || !w ? null : (n * products) / (w * ss) }
}

export const nodes: Record<string, XY> = {
  A: [83, 92],
  B: [213, 55],
  C: [163, 233],
  D: [411, 76],
  E: [396, 245],
  F: [540, 182],
}
export type Edge = [string, string, number]
export const edges: Edge[] = [
  ['A', 'B', 5],
  ['A', 'C', 2],
  ['B', 'C', 1],
  ['B', 'D', 4],
  ['C', 'E', 9],
  ['D', 'E', 3],
  ['D', 'F', 6],
  ['E', 'F', 2],
]
export type Frame = { settled: string[]; via: Record<string, string>; cost: Record<string, number> }
export function route(source: string, target: string, network: Edge[]) {
  const links = new Map<string, [string, number][]>()
  const cost: Record<string, number> = {},
    via: Record<string, string> = {}
  const settled = new Set<string>()
  for (const key of [source, target, ...network.flatMap(([a, b]) => [a, b])]) {
    if (!links.has(key)) links.set(key, [])
    cost[key] = key === source ? 0 : Infinity
  }
  for (const [a, b, t] of network) {
    if (!Number.isFinite(t) || t < 0) throw Error('Travel times must be finite and nonnegative')
    links.get(a)!.push([b, t])
    links.get(b)!.push([a, t])
  }
  const snapshot = (): Frame => ({ settled: [...settled], via: { ...via }, cost: { ...cost } })
  const frames = [snapshot()]
  while (settled.size < links.size) {
    const u = [...links.keys()]
      .filter((id) => !settled.has(id))
      .sort((a, b) => cost[a] - cost[b] || a.localeCompare(b))[0]
    if (!isFinite(cost[u])) break
    settled.add(u)
    if (u !== target) {
      for (const [v, time] of links.get(u)!) {
        if (cost[u] + time < cost[v]) {
          cost[v] = cost[u] + time
          via[v] = u
        }
      }
    }
    frames.push(snapshot())
    if (u === target) break
  }
  const path: string[] = []
  if (settled.has(target)) for (let k = target; k; k = via[k]) path.unshift(k)
  return { path, frames, total: cost[target] }
}
export const width = 29
export const spacing = 50
// A small synthetic twin ridge with a saddle and a channel. Elevations in metres.
export const heights = Array.from({ length: width * width }, (_, i) => {
  const x = i % width,
    y = Math.floor(i / width)
  const mound = (a: number, b: number, s: number) => Math.exp(-((x - a) ** 2 + (y - b) ** 2) / s)
  return Math.round(
    94 +
      2.7 * (width - y) +
      288 * mound(8, 8, 34) +
      205 * mound(20, 14, 54) +
      118 * mound(7, 21, 37) +
      8 * Math.sin(x * 0.8) * Math.cos(y * 0.6),
  )
})
// Interpolate each face as two triangles sharing the NW–SE diagonal.
// Positions are continuous column and row indices, starting at the upper left.
// Using one half-open rule for every edge avoids dividing by zero on flats.
export function contourSegments(grid: number[], cols: number, level: number) {
  const segments: [XY, XY][] = []
  const cross = (a: number, b: number) => {
    const fraction = (level - grid[a]) / (grid[b] - grid[a])
    const interpolate = (x: number, y: number) => x + fraction * (y - x)
    return [
      interpolate(a % cols, b % cols),
      interpolate(Math.floor(a / cols), Math.floor(b / cols)),
    ] as XY
  }
  function triangle(a: number, b: number, c: number) {
    const corners = [a, b, c]
    const hits: XY[] = []
    for (const [i, p] of corners.entries()) {
      const q = corners[(i + 1) % 3]
      if (grid[p] < level !== grid[q] < level) hits.push(cross(p, q))
    }
    if (hits.length === 2 && distance(hits[0], hits[1]) > 0) segments.push([hits[0], hits[1]])
  }
  for (let i = 0; i < grid.length - cols; i++) {
    if ((i + 1) % cols === 0) continue
    triangle(i, i + 1, i + cols + 1)
    triangle(i, i + cols + 1, i + cols)
  }
  return segments
}

// Divide by cell spacing to express the drop per grid step as m/m.
// D8 needs the ordering only. The inspector also needs the physical grade.
export function neighbours(grid: number[], cols: number, cell: number) {
  const x = cell % cols,
    y = Math.floor(cell / cols)
  const result = []
  if (!x || x === cols - 1 || !y || y === grid.length / cols - 1) return []
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      if (!dy && !dx) continue
      const next = cell + dx + dy * cols
      const drop = grid[cell] - grid[next]
      const length = Math.hypot(dx, dy)
      const direction = ['N', '', 'S'][dy + 1] + ['W', '', 'E'][dx + 1]
      result.push({ next, direction, drop, length, gradient: drop / length })
    }
  return result
}
function downstream(grid: number[], cols: number, cell: number) {
  let next = cell,
    steepest = 0
  for (const { next: candidate, gradient } of neighbours(grid, cols, cell)) {
    if (gradient > steepest) {
      steepest = gradient
      next = candidate
    }
  }
  return next
}
export function flow(grid: number[], cols: number, start: number) {
  const result = [start]
  let cell = start
  while (true) {
    const next = downstream(grid, cols, cell)
    if (next === cell) break
    result.push(next)
    cell = next
  }
  return result
}
// Reverse the D8 links once. Each query then visits only the selected
// catchment. A sink contributes to itself without creating a self-loop.
export function drainage(grid: number[], cols: number) {
  const inflow = grid.map(() => [] as number[])
  for (let i = 0; i < grid.length; i++) {
    const next = downstream(grid, cols, i)
    if (next !== i) inflow[next].push(i)
  }
  return function contributors(outlet: number) {
    const upstream = new Set([outlet])
    for (const i of upstream) for (const above of inflow[i]) upstream.add(above)
    return upstream
  }
}

// Test line of sight along a single row of equally spaced centres. Lifting
// both endpoints equally shifts every clearance by that same amount.
export function sightline(elevations: number[], lift: number) {
  if (
    elevations.length < 3 ||
    !elevations.every(Number.isFinite) ||
    !Number.isFinite(lift) ||
    lift < 0
  )
    throw new RangeError('Expected at least three finite heights and a non-negative lift')
  const last = elevations.length - 1
  const points = elevations.map((ground, i) => {
    const line = elevations[0] + lift + ((elevations[last] - elevations[0]) * i) / last
    return { column: i + 1, ground, line, clearance: line - ground }
  })
  const limit = points.slice(1, -1).reduce((a, b) => (b.clearance < a.clearance ? b : a))
  return { points, limit }
}

export const stations: XY[] = Array.from({ length: 126 }, (_, i) => [
  (127 * i + 53 * i * i + 21) % 601,
  (197 * i + 19 * i * i + 31) % 361,
])
export function spatialFilter(centre: XY, r: number) {
  return stations.map(([x, y], i) => {
    const inBox = Math.abs(centre[0] - x) <= r && Math.abs(centre[1] - y) <= r
    return { i, x, y, inBox, hit: inBox && distance([x, y], centre) <= r }
  })
}
export const alternatives = [
  ['Hall A', 0.9, 0.3],
  ['Hall B', 0.6, 0.8],
  ['Current site', 0.4, 0.85],
] as const
export function rankSites(percent: number, excluded: string) {
  const w = percent / 100
  const rows = alternatives.map(([name, access, cost]) => ({
    name,
    access,
    cost,
    score: access * w + cost * (1 - w),
    eligible: name !== excluded,
  }))
  const high = Math.max(...rows.filter((r) => r.eligible).map((r) => r.score))
  return rows.map((row) => ({ ...row, wins: row.eligible && Math.abs(high - row.score) < 1e-9 }))
}
