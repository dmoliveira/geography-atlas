// With compatible vertical references, h ≈ H + N.
// N is signed and can be negative.
export function orthometricHeight(ellipsoidM, geoidM) {
  return ellipsoidM - geoidM
}

// Grid bearings run clockwise from north. JavaScript sine needs radians.
export function eastOffset(lengthM, bearingDegrees) {
  const radians = (bearingDegrees * Math.PI) / 180
  return lengthM * Math.sin(radians)
}
