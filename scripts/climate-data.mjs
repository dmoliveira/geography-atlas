// Optional update. Builds and tests use only the checked-in snapshot.
import { writeFile } from 'node:fs/promises'
import { setTimeout as backoff } from 'node:timers/promises'

// Sampling points chosen for the course, in GeoJSON order. A city name labels
// a nearby model cell. These are neither city boundaries nor weather stations.
const points = [
  ['alice-springs', 'Alice Springs', 'Australia', 133.88, -23.7],
  ['cairo', 'Cairo', 'Egypt', 31.24, 30.04],
  ['cape-town', 'Cape Town', 'South Africa', 18.42, -33.92],
  ['dakar', 'Dakar', 'Senegal', -17.45, 14.72],
  ['lima', 'Lima', 'Peru', -77.04, -12.05],
  ['london', 'London', 'United Kingdom', -0.13, 51.51],
  ['manaus', 'Manaus', 'Brazil', -60.02, -3.12],
  ['mexico-city', 'Mexico City', 'Mexico', -99.13, 19.43],
  ['mumbai', 'Mumbai', 'India', 72.88, 19.08],
  ['nairobi', 'Nairobi', 'Kenya', 36.82, -1.29],
  ['new-york', 'New York', 'United States', -74.01, 40.71],
  ['nuuk', 'Nuuk', 'Greenland', -51.72, 64.18],
  ['paris', 'Paris', 'France', 2.35, 48.86],
  ['quito', 'Quito', 'Ecuador', -78.47, -0.18],
  ['reykjavik', 'Reykjavík', 'Iceland', -21.94, 64.15],
  ['santiago', 'Santiago', 'Chile', -70.67, -33.45],
  ['sao-paulo', 'São Paulo', 'Brazil', -46.63, -23.55],
  ['singapore', 'Singapore', 'Singapore', 103.85, 1.29],
  ['stockholm', 'Stockholm', 'Sweden', 18.07, 59.33],
  ['suva', 'Suva', 'Fiji', 178.45, -18.14],
  ['sydney', 'Sydney', 'Australia', 151.21, -33.87],
  ['tokyo', 'Tokyo', 'Japan', 139.69, 35.68],
  ['ulaanbaatar', 'Ulaanbaatar', 'Mongolia', 106.92, 47.92],
  ['vancouver', 'Vancouver', 'Canada', -123.12, 49.28],
]
const months = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')
const api = 'https://power.larc.nasa.gov/api/temporal/climatology/point'
const features = []
let version
for (const [id, city, region, lon, lat] of points) {
  const source =
    api +
    '?parameters=T2M,PRECTOTCORR&community=AG&longitude=' +
    lon +
    '&latitude=' +
    lat +
    '&start=1991&end=2020&format=JSON'
  let data
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(source, { signal: AbortSignal.timeout(50000) })
      if (!res.ok) throw Error(city + ' · HTTP ' + res.status)
      data = await res.json()
      break
    } catch (e) {
      if (attempt === 2) throw e
      await backoff(3000 * (attempt + 1))
    }
  }
  const { header, parameters, properties, geometry } = data
  version ??= header.api.version
  if (
    header.api.version !== version ||
    !header.sources.includes('MERRA2') ||
    !header.range.includes('January 1991 - December 2020') ||
    header.time_standard !== 'LST' ||
    parameters.T2M.units !== 'C' ||
    parameters.PRECTOTCORR.units !== 'mm/day' ||
    geometry.coordinates[0] !== lon ||
    geometry.coordinates[1] !== lat
  )
    throw Error('Inspect the source metadata for ' + city)
  const series = (key) =>
    months.map((month) => {
      const value = properties.parameter[key][month]
      if (
        !Number.isFinite(value) ||
        value === header.fill_value ||
        (key === 'PRECTOTCORR' && value < 0)
      )
        throw Error('Unexpected value for ' + city + ' ' + key + ' ' + month)
      return value
    })
  features.push({
    type: 'Feature',
    id,
    geometry: { type: 'Point', coordinates: [lon, lat] },
    properties: {
      city,
      region,
      temperature_C: series('T2M'),
      precipitation_mm_day: series('PRECTOTCORR'),
      source,
    },
  })
  console.log(features.length, city, version)
}
const result = {
  type: 'FeatureCollection',
  title: 'TerraLab · 24 sample points, January 1991 to December 2020',
  credit:
    'NASA Langley Research Center, POWER project, supported by NASA Earth Science Division. MERRA-2 via POWER Climatology API.',
  version,
  accessed: new Date().toISOString().slice(0, 10),
  months,
  features,
}
// Write only after verifying the entire batch. One feature per line keeps diffs readable.
const { features: rows, ...meta } = result
const out =
  JSON.stringify(meta, null, 2).slice(0, -2) +
  ',\n  "features": [\n    ' +
  rows.map((row) => JSON.stringify(row)).join(',\n    ') +
  '\n  ]\n}\n'
JSON.parse(out)
await writeFile('data/climate-1991-2020.json', out)
