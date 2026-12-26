import { geoArea, geoContains, geoCentroid, type GeoPermissibleObjects } from 'd3-geo'
import { feature, neighbors } from 'topojson-client'
import type { Topology, GeometryCollection } from 'topojson-specification'
import data from 'world-atlas/countries-110m.json'
import type { XY } from './models'

const topology = data as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>
const layer = topology.objects.countries
const graph = neighbors(layer.geometries)
const fullNames: Record<string, string> = {
  'Bosnia and Herz.': 'Bosnia and Herzegovina',
  'Central African Rep.': 'Central African Republic',
  'Dem. Rep. Congo': 'Democratic Republic of the Congo',
  Congo: 'Republic of the Congo',
  'Dominican Rep.': 'Dominican Republic',
  'Eq. Guinea': 'Equatorial Guinea',
  'Falkland Is.': 'Falkland Islands',
  'Fr. S. Antarctic Lands': 'French Southern and Antarctic Lands',
  Macedonia: 'North Macedonia',
  'N. Cyprus': 'Northern Cyprus',
  'S. Sudan': 'South Sudan',
  'Solomon Is.': 'Solomon Islands',
  'W. Sahara': 'Western Sahara',
  eSwatini: 'Eswatini',
  Turkey: 'Türkiye (Turkey)',
}
export const countries = feature(topology, layer).features.map((c) => {
  const name = c.properties.name
  return { ...c, properties: { name: fullNames[name] ?? name } }
})
export const borders = countries.map((shape, index) => {
  const { geometry } = shape
  const whole = shape as GeoPermissibleObjects
  const polygons =
    geometry.type === 'MultiPolygon'
      ? geometry.coordinates.map((coordinates) => ({ type: 'Polygon' as const, coordinates }))
      : [whole]
  const largest = polygons.reduce((a, b) => (geoArea(a) > geoArea(b) ? a : b))
  const center: XY = geoCentroid(largest)
  return {
    index,
    name: shape.properties.name,
    area: geoArea(whole) * 6371 ** 2,
    center,
    // An arc may appear twice in the same feature. A border must join distinct nodes.
    adjacent: graph[index]
      .filter((other) => other !== index)
      .sort((a, b) =>
        countries[a].properties.name.localeCompare(countries[b].properties.name, 'en'),
      ),
  }
})
export const sortedBorders = [...borders].sort((a, b) => a.name.localeCompare(b.name, 'en'))
export const borderByName = (name: string | null) => borders.find((c) => c.name === name)
export const areaAt = (point: XY) =>
  borders[countries.findIndex((c) => geoContains(c as GeoPermissibleObjects, point))]

// One node per map feature. Detached pieces of a feature are part of the same node.
// Search by increasing hop count, so the first discovery has a minimum edge count.
export function borderChain(start: number, end: number) {
  if (!borders[start] || !borders[end]) return []
  const queue = [start]
  const previous = new Map<number, number>([[start, -1]])
  for (let cursor = 0; cursor < queue.length; cursor++) {
    const u = queue[cursor]
    if (u === end) {
      const result: number[] = []
      for (let k = u; k !== -1; k = previous.get(k)!) result.push(k)
      return result.reverse()
    }
    for (const v of borders[u].adjacent) {
      if (previous.has(v)) continue
      previous.set(v, u)
      queue.push(v)
    }
  }
  return []
}
