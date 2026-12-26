// Equal row-standardised weights. This is an interior cell.
// Rook adjacency excludes diagonal cells and the centre.
export function rookAverage(north, east, south, west) {
  return (north + east + south + west) / 4
}

// Inverse-distance interpolation with exponent 1 and two observations.
// If the target exactly matches one station, use its recorded value.
export function interpolateRain(rainA, rainB, kmA, kmB) {
  if (kmA === 0 && kmB === 0) throw new RangeError('Check duplicate stations')
  if (kmA === 0) return rainA
  if (kmB === 0) return rainB
  return (rainA / kmA + rainB / kmB) / (1 / kmA + 1 / kmB)
}
