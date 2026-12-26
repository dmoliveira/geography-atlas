import type { Skill } from './skills'
import * as maps from '../../examples/maps.mjs'
import * as land from '../../examples/land.mjs'
import * as climate from '../../examples/climate.mjs'
import * as people from '../../examples/people.mjs'
import * as survey from '../../examples/survey.mjs'
import * as gis from '../../examples/gis.mjs'
import * as sensing from '../../examples/sensing.mjs'
import * as patterns from '../../examples/patterns.mjs'
import * as routing from '../../examples/routing.mjs'
import * as terrain from '../../examples/terrain.mjs'
import * as databases from '../../examples/databases.mjs'
import * as design from '../../examples/design.mjs'

const formulas = {
  ...maps,
  ...land,
  ...climate,
  ...people,
  ...survey,
  ...gis,
  ...sensing,
  ...patterns,
  ...routing,
  ...terrain,
  ...databases,
  ...design,
}
type Datum = [string, number, string?]
export type Problem = {
  method: keyof typeof formulas
  data: Datum[]
  question: string
  unit: string
  digits: number
  hint: string
  working: string
}
type Draw = (min: number, max: number) => number
// The first draw advances on every variant. The rest use a repeatable sequence
// so two students with the same link receive the same inputs.
function sequence(index: number): Draw {
  let first = true
  let state = (index + 43) >>> 0
  return (min, max) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    const size = max - min + 1
    const answer = first ? index % size : Math.floor((state * size) / 4294967296)
    first = false
    return min + answer
  }
}

const sets: Record<Skill, (draw: Draw) => Problem> = {
  'maps-04': (d) => {
    const cm = d(2, 18),
      n = [10000, 20000, 25000, 50000, 100000][d(0, 4)]
    return {
      method: 'groundKm',
      data: [
        ['Map length', cm, 'cm'],
        ['Scale denominator', n],
      ],
      question:
        'On a 1 in ' + n.toLocaleString('en') + ' map, how long is the marked trail on the ground?',
      unit: 'km',
      digits: 2,
      hint: 'First get ground centimetres. There are 100,000 centimetres in one kilometre.',
      working:
        cm +
        ' × ' +
        n +
        ' = ' +
        cm * n +
        ' cm. Divide by 100,000 to express the result in kilometres.',
    }
  },
  'maps-05': (d) => {
    const rise = d(1, 12) * 10,
      run = d(2, 15) * 50
    return {
      method: 'gradePercent',
      data: [
        ['Height gained', rise, 'm'],
        ['Horizontal run', run, 'm'],
      ],
      question: 'A path climbs between two labelled contours. What is its mean uphill grade?',
      unit: '%',
      digits: 1,
      hint: 'Divide vertical rise by horizontal run. Use the same units for both.',
      working:
        'Grade is 100 × ' +
        rise +
        ' ÷ ' +
        run +
        '. This is a percentage of the horizontal distance, not an angle in degrees.',
    }
  },
  'land-01': (d) => {
    const rate = d(5, 90),
      years = d(2, 35) * 100000
    return {
      method: 'displacementKm',
      data: [
        ['Relative speed', rate, 'mm/year'],
        ['Elapsed time', years, 'years'],
      ],
      question:
        'Two points on opposite plates separate at a steady relative speed. How far apart do they move over the interval?',
      unit: 'km',
      digits: 1,
      hint: 'Multiply speed by time, then convert the accumulated millimetres to kilometres.',
      working:
        rate +
        ' × ' +
        years +
        ' gives the separation in millimetres. Divide by 1,000,000. The constant speed is a model assumption.',
    }
  },
  'land-06': (d) => {
    const supply = d(7, 28),
      trap = d(1, 8) * 10,
      out = d(4, 18)
    return {
      method: 'sedimentBalance',
      data: [
        ['Upstream supply', supply, 'Mt/yr'],
        ['Trapped', trap, '%'],
        ['Offshore loss', out, 'Mt/yr'],
      ],
      question:
        'How much sediment does the delta gain in one year? Enter a negative number if it loses mass.',
      unit: 'Mt',
      digits: 1,
      hint: 'Trapped material never reaches the delta. Subtract offshore loss from what arrives.',
      working:
        'The river delivers ' +
        supply +
        ' × ' +
        (100 - trap) +
        ' ÷ 100 million tonnes. Subtract ' +
        out +
        ' million tonnes exported to sea.',
    }
  },
  'climate-01': (d) => {
    const actual = d(-4, 37),
      normal = d(2, 30)
    return {
      method: 'anomalyC',
      data: [
        ['This July', actual, '°C'],
        ['July baseline', normal, '°C'],
      ],
      question:
        'A station has two July means, one for this year and one for its reference period. What is this year’s signed anomaly?',
      unit: '°C',
      digits: 0,
      hint: 'Above normal is positive. Below normal is negative.',
      working:
        'Use the same station and month. Take the observed ' +
        actual +
        ' °C and subtract the baseline of ' +
        normal +
        ' °C.',
    }
  },
  'climate-05': (d) => {
    const p = d(25, 180),
      e = d(20, 85),
      q = d(5, 70)
    return {
      method: 'storageChangeMm',
      data: [
        ['Rain', p, 'mm'],
        ['Evapotranspiration', e, 'mm'],
        ['Runoff', q, 'mm'],
      ],
      question:
        'These monthly depths refer to the same basin. With no other flows, what is the signed change in stored water?',
      unit: 'mm',
      digits: 0,
      hint: 'Rain enters. Both evapotranspiration and runoff leave.',
      working:
        'Total losses are ' +
        e +
        ' + ' +
        q +
        ' = ' +
        (e + q) +
        ' mm. Subtract them from ' +
        p +
        ' mm. A deficit draws on earlier storage.',
    }
  },
  'people-01': (d) => {
    const n = d(20, 160) * 100,
      area = d(3, 60)
    return {
      method: 'density',
      data: [
        ['Residents', n],
        ['Land area', area, 'km²'],
      ],
      question: 'What is the mean population density of this district?',
      unit: 'people/km²',
      digits: 1,
      hint: 'The requested units tell you which quantity goes in the denominator.',
      working:
        'Divide ' +
        n +
        ' people by ' +
        area +
        ' square kilometres. A district average can conceal very different settlement patterns.',
    }
  },
  'people-02': (d) => {
    const b = d(10, 100),
      deaths = d(10, 60),
      arrivals = d(60, 400),
      leaving = d(55, 450)
    return {
      method: 'populationChange',
      data: [
        ['Births', b],
        ['Deaths', deaths],
        ['Arrivals', arrivals],
        ['Departures', leaving],
      ],
      question:
        'The district boundaries stayed the same for a year. What was the net population change?',
      unit: 'people',
      digits: 0,
      hint: 'Combine the natural change and the net migration. Losses are negative.',
      working:
        'Births minus deaths give ' +
        (b - deaths) +
        '. Arrivals minus departures give ' +
        (arrivals - leaving) +
        '. Add these two signed changes.',
    }
  },
  'survey-04': (d) => {
    const h = d(15, 495),
      n = d(-45, 45)
    return {
      method: 'orthometricHeight',
      data: [
        ['Ellipsoid height h', h, 'm'],
        ['Geoid separation N', n, 'm'],
      ],
      question:
        'A receiver reports an ellipsoidal height. With compatible datums, estimate the orthometric height H.',
      unit: 'm',
      digits: 0,
      hint: 'Rearrange h ≈ H + N. Pay attention to the sign of the geoid separation.',
      working:
        'Subtract N from h to obtain ' +
        h +
        ' − (' +
        n +
        '). A negative N increases the estimated orthometric height.',
    }
  },
  'survey-05': (d) => {
    const length = d(2, 32) * 5,
      angle = d(1, 11) * 30
    return {
      method: 'eastOffset',
      data: [
        ['Length', length, 'm'],
        ['Grid bearing', angle, '°'],
      ],
      question:
        'A survey leg starts at the origin. Its bearing runs clockwise from grid north. What is the signed eastward offset?',
      unit: 'm',
      digits: 2,
      hint: 'At a bearing of 90° the entire leg points east. Which trigonometric function gives one there?',
      working:
        'Calculate ' +
        length +
        ' × sin(' +
        angle +
        '°). In JavaScript convert the angle to radians by multiplying by π ÷ 180.',
    }
  },
  'gis-03': (d) => {
    const n = d(10, 450),
      w = [5, 10, 20, 30, 50][d(0, 4)]
    return {
      method: 'gridHectares',
      data: [
        ['Forest cells', n],
        ['Cell width', w, 'm'],
      ],
      question:
        'Each full square raster cell represents forest on a flat metre grid. How many hectares are classified as forest?',
      unit: 'ha',
      digits: 3,
      hint: 'Square the cell width before multiplying by the count. One hectare is 10,000 m².',
      working:
        'Each cell covers ' +
        w * w +
        ' m². Together they cover ' +
        w * w * n +
        ' m². Divide the total area by 10,000.',
    }
  },
  'gis-06': (d) => {
    const a = d(18, 85),
      b = d(17, 91),
      overlap = d(1, 16)
    return {
      method: 'unionArea',
      data: [
        ['Zone A', a, 'ha'],
        ['Zone B', b, 'ha'],
        ['Overlap', overlap, 'ha'],
      ],
      question: 'Two service zones overlap. How much land is served by at least one of them?',
      unit: 'ha',
      digits: 0,
      hint: 'Adding the two areas counts the overlap twice.',
      working:
        'Add ' +
        a +
        ' and ' +
        b +
        ' hectares. Remove one copy of the ' +
        overlap +
        ' hectares shared by both zones.',
    }
  },
  'sensing-04': (d) => {
    const nir = d(12, 85),
      red = d(5, 70)
    return {
      method: 'vegetationIndex',
      data: [
        ['Near infrared', nir, '%'],
        ['Red', red, '%'],
      ],
      question: 'Both reflectance bands use the same scale. What is the pixel’s NDVI?',
      unit: 'index',
      digits: 3,
      hint: 'Divide near infrared minus red by the sum of the two bands.',
      working:
        'The band difference is ' +
        (nir - red) +
        ' and the sum is ' +
        (nir + red) +
        '. Their ratio is dimensionless and can be negative.',
    }
  },
  'sensing-07': (d) => {
    const tp = d(5, 110),
      fn = d(1, 39),
      fp = d(1, 25)
    return {
      method: 'recallPercent',
      data: [
        ['Found water', tp],
        ['Missed water', fn],
      ],
      question:
        'A classifier also raises ' +
        fp +
        ' false alarms. What percentage of the actual water sites did it find?',
      unit: '%',
      digits: 1,
      hint: 'Recall starts with reference water sites, including the ones the classifier missed.',
      working:
        'There are ' +
        (tp + fn) +
        ' reference water sites and ' +
        tp +
        ' were detected. Divide and multiply by 100. False alarms matter for precision.',
    }
  },
  'patterns-03': (d) => {
    const a = d(1, 22),
      b = d(1, 22),
      c = d(1, 22),
      e = d(1, 22)
    return {
      method: 'rookAverage',
      data: [
        ['North', a],
        ['East', b],
        ['South', c],
        ['West', e],
      ],
      question:
        'Find the spatial lag of an interior grid cell using equal row-standardised rook weights.',
      unit: 'units',
      digits: 2,
      hint: 'Use the four edge-sharing neighbours only. Each gets a quarter of the weight.',
      working:
        'Sum the four observations to get ' +
        (a + b + c + e) +
        '. Divide by four. The centre and the diagonal cells do not contribute.',
    }
  },
  'patterns-05': (d) => {
    const a = d(5, 40),
      b = d(41, 70),
      x = d(1, 8),
      y = d(1, 8)
    return {
      method: 'interpolateRain',
      data: [
        ['Rain at A', a, 'mm'],
        ['Rain at B', b, 'mm'],
        ['Distance to A', x, 'km'],
        ['Distance to B', y, 'km'],
      ],
      question:
        'Estimate rainfall at a site between the gauges using inverse-distance weights with exponent one.',
      unit: 'mm',
      digits: 2,
      hint: 'Use reciprocal distances and normalise their sum to one.',
      working:
        'Calculate (' +
        a +
        ' ÷ ' +
        x +
        ' + ' +
        b +
        ' ÷ ' +
        y +
        ') ÷ (1 ÷ ' +
        x +
        ' + 1 ÷ ' +
        y +
        '). The estimate must lie between the readings.',
    }
  },
  'routing-03': (d) => {
    const direct = d(6, 26),
      a = d(2, 10),
      b = d(3, 15)
    return {
      method: 'fastestMinutes',
      data: [
        ['S → T', direct, 'min'],
        ['S → A', a, 'min'],
        ['A → T', b, 'min'],
      ],
      question:
        'These are the only edges. How quickly can you reach T from S if there are no transfer penalties?',
      unit: 'min',
      digits: 0,
      hint: 'Compare the direct edge with the sum along the two-leg route.',
      working:
        'The direct path takes ' +
        direct +
        ' minutes. Going via A takes ' +
        a +
        ' + ' +
        b +
        ' = ' +
        (a + b) +
        ' minutes. Choose the smaller cost.',
    }
  },
  'routing-06': (d) => {
    const budget = d(9, 26),
      to = d(5, 16),
      edge = d(6, 18)
    return {
      method: 'edgePercent',
      data: [
        ['Time budget', budget, 'min'],
        ['Time to edge', to, 'min'],
        ['Full edge', edge, 'min'],
      ],
      question:
        'A path has one entrance and a constant walking speed. What percentage of its final edge fits inside the time budget?',
      unit: '%',
      digits: 1,
      hint: 'Use the remaining time. Reachable coverage must be between 0% and 100%.',
      working:
        'After the approach, ' +
        (budget - to) +
        ' minutes remain. Divide by ' +
        edge +
        ', multiply by 100 and limit the answer to the range 0–100.',
    }
  },
  'terrain-04': (d) => {
    const side = d(2, 16),
      diagonal = d(3, 20),
      w = d(2, 8) * 5
    return {
      method: 'steepestGrade',
      data: [
        ['East drop', side, 'm'],
        ['Northeast drop', diagonal, 'm'],
        ['Cell width', w, 'm'],
      ],
      question:
        'Only two neighbouring cells are lower. What downhill grade, as a positive percentage, does the D8 rule choose?',
      unit: '%',
      digits: 2,
      hint: 'The diagonal run is the cell width times √2. Compare drop divided by run.',
      working:
        'Compare ' +
        side +
        ' ÷ ' +
        w +
        ' with ' +
        diagonal +
        ' ÷ (' +
        w +
        ' × √2). Multiply the larger ratio by 100.',
    }
  },
  'terrain-06': (d) => {
    const n = d(3, 24),
      w = d(1, 5) * 5,
      floor = d(75, 112),
      surface = floor + d(-1, 7)
    return {
      method: 'pondVolume',
      data: [
        ['Connected cells', n],
        ['Square width', w, 'm'],
        ['Water level', surface, 'm'],
        ['Flat floor', floor, 'm'],
      ],
      question:
        'These cells have the same floor elevation and connect to a pond. How much water lies over them?',
      unit: 'm³',
      digits: 0,
      hint: 'Volume equals area times positive water depth. A dry cell stores zero.',
      working:
        'The area is ' +
        n * w * w +
        ' m². The depth is the greater of zero and ' +
        surface +
        ' − ' +
        floor +
        ' metres. Multiply area by depth.',
    }
  },
  'databases-05': (d) => {
    const matches = d(4, 70),
      candidates = matches + d(1, 95)
    return {
      method: 'candidatePrecision',
      data: [
        ['Exact matches', matches],
        ['Box candidates', candidates],
      ],
      question:
        'A bounding-box query returns candidates for a circular search. What percentage survive the exact distance test?',
      unit: '%',
      digits: 1,
      hint: 'Measure the share of candidates that are true hits.',
      working:
        'Divide ' +
        matches +
        ' exact matches by ' +
        candidates +
        ' candidates. Multiply by 100 to convert to a percentage.',
    }
  },
  'databases-06': (d) => {
    const z = d(2, 9)
    return {
      method: 'pyramidTiles',
      data: [['Maximum zoom', z]],
      question:
        'A complete quadtree starts with one root tile at zoom 0. How many tiles are there in all levels up to and including this zoom?',
      unit: 'tiles',
      digits: 0,
      hint: 'Every level has four times as many tiles as the previous one. Include the root.',
      working:
        'Add the counts for levels 0 through ' +
        z +
        '. The sum is ' +
        Array.from({ length: z + 1 }, (_, i) => 4 ** i).join(' + ') +
        '.',
    }
  },
  'design-03': (d) => {
    const t = d(3, 42),
      min = d(5, 10),
      max = d(21, 35)
    return {
      method: 'accessScore',
      data: [
        ['Journey', t, 'min'],
        ['Score 1 at', min, 'min'],
        ['Score 0 at', max, 'min'],
      ],
      question:
        'Shorter journeys are preferable. What access score does linear scaling give after clipping to the interval from zero to one?',
      unit: 'score',
      digits: 3,
      hint: 'Subtract the journey from the worst time, then divide by the reference range.',
      working:
        'Calculate (' +
        max +
        ' − ' +
        t +
        ') ÷ (' +
        max +
        ' − ' +
        min +
        '). Replace values below zero with zero and values above one with one.',
    }
  },
  'design-04': (d) => {
    const access = d(1, 10) / 10,
      cost = d(1, 10) / 10,
      weight = d(1, 19) * 5
    return {
      method: 'weightedScore',
      data: [
        ['Access score', access],
        ['Affordability', cost],
        ['Access weight', weight, '%'],
      ],
      question:
        'Higher scores are better for both criteria. Assign the remaining weight to affordability. What is the final site score?',
      unit: 'score',
      digits: 3,
      hint: 'Turn the percentage into a fraction. The two weights add to one.',
      working:
        'Calculate (' +
        access +
        ' × ' +
        weight +
        ' + ' +
        cost +
        ' × ' +
        (100 - weight) +
        ') ÷ 100. Check that the result lies between the two inputs.',
    }
  },
}

export function problem(id: Skill, index: number) {
  const p = sets[id](sequence(index))
  const fn: (...values: number[]) => number | null = formulas[p.method]
  const args = p.data.map(([, v]) => v)
  const result = fn(...args)
  if (result === null || !Number.isFinite(result)) throw Error('Invalid exercise data for ' + id)
  const answer = Math.abs(result) < 1e-10 ? 0 : result
  const printed = Number(
    answer.toLocaleString('en', { useGrouping: false, maximumFractionDigits: p.digits }),
  )
  const call = p.method + '(' + args.join(', ') + ')'
  return { ...p, answer, printed, call }
}
export function grade(input: string, exercise: ReturnType<typeof problem>) {
  const text = input.trim().replace('−', '-').replace(',', '.')
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text) || !Number.isFinite(Number(text)))
    return 'invalid'
  const delta = Number(text) - exercise.answer
  const tolerance = exercise.digits === 0 ? 0 : 0.5 * 10 ** -exercise.digits
  if (Math.abs(delta) <= tolerance + 1e-10) return 'correct'
  return delta > 0 ? 'high' : 'low'
}
