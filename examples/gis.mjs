// Count full square cells on a flat metre grid. One hectare is 10,000 m².
export function gridHectares(count, cellWidthM) {
  return (count * cellWidthM ** 2) / 10000
}

// The overlap belongs to both original polygons. Remove the duplicate.
export function unionArea(firstHa, secondHa, overlapHa) {
  if (overlapHa < 0 || overlapHa > Math.min(firstHa, secondHa)) {
    throw new RangeError('Impossible overlap')
  }
  return firstHa + secondHa - overlapHa
}
