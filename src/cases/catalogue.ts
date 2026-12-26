export const andes = {
  id: 'andes',
  title: 'Beneath the Andes',
  question: 'How does earthquake depth change as you travel east from the Pacific coast?',
  topics:
    'USGS earthquakes subduction tectonic plates median Chile Atacama Bolivia Argentina depth hypocentre epicentre',
} as const

export const cases = [
  {
    id: 'seasons',
    year: 1,
    short: 'Seasons',
    title: 'Compare two climates',
    question: 'How does the annual temperature cycle change as you cross the equator?',
    a: 'sao-paulo',
    b: 'london',
    topics: 'hemispheres temperature precipitation NASA climate cities',
  },
  {
    id: 'windows',
    year: 2,
    short: 'Wet seasons',
    title: 'Find the wettest months',
    question:
      'Which three consecutive months collect the most precipitation, even across New Year?',
    a: 'sao-paulo',
    b: 'mumbai',
    topics: 'NASA climate circular window algorithm rolling sums rainfall',
  },
  {
    id: 'water',
    year: 3,
    short: 'Water supply',
    title: 'When does the tank run dry?',
    question: 'Can a roof collect more water than a garden needs and still leave it short?',
    a: 'mumbai',
    b: 'sao-paulo',
    topics: 'NASA climate capture storage balance tank design engineering runoff',
  },
] as const
export type Investigation = (typeof cases)[number]
export const findCase = (id: string) => cases.find((c) => c.id === id)
