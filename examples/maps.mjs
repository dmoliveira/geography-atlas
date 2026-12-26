// A representative fraction 1 : n relates lengths in the same units.
// There are 100,000 centimetres in a kilometre.
export function groundKm(mapCm, denominator) {
  return (mapCm * denominator) / 100000
}

// The denominator is horizontal distance, not the length of a sloping path.
export function gradePercent(riseM, runM) {
  return (100 * riseM) / runM
}
