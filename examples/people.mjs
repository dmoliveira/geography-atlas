// A district mean can hide substantial differences within the district.
export function density(residents, areaKm2) {
  return residents / areaKm2
}

// Use consistent boundaries and reporting periods. This is net change,
// not an estimate of all moves into and out of the district.
export function populationChange(births, deaths, arrivals, departures) {
  const naturalChange = births - deaths
  const migration = arrivals - departures
  return naturalChange + migration
}
