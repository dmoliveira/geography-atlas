// Keys are stable lesson IDs. Only lightweight metadata loads with the reader.
export const skills = {
  'maps-04': 'From paper to the ground',
  'maps-05': 'Grade from two contours',
  'land-01': 'A moving plate',
  'land-06': 'A delta’s balance',
  'climate-01': 'A temperature anomaly',
  'climate-05': 'Water left in storage',
  'people-01': 'Population density',
  'people-02': 'A district in motion',
  'survey-04': 'Heights above the geoid',
  'survey-05': 'Eastward displacement',
  'gis-03': 'Counting forest cells',
  'gis-06': 'A union of service zones',
  'sensing-04': 'A vegetation index',
  'sensing-07': 'How much water did we find?',
  'patterns-03': 'A neighbour average',
  'patterns-05': 'Rain between two gauges',
  'routing-03': 'Fastest of two routes',
  'routing-06': 'The edge of a catchment',
  'terrain-04': 'The steepest descent',
  'terrain-06': 'A pond on a grid',
  'databases-05': 'How precise was the filter?',
  'databases-06': 'Count a tile pyramid',
  'design-03': 'A fair access score',
  'design-04': 'Balancing two priorities',
} as const
export type Skill = keyof typeof skills
export const skillIds = Object.keys(skills) as Skill[]
export const skillFor = (id: string) => skillIds.find((k) => k === id)
export const practiceFor = (path: string) => skillIds.filter((k) => k.startsWith(path + '-'))
