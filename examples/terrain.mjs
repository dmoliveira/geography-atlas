// Compare two downhill neighbours of a square cell. A diagonal step
// covers √2 times the horizontal distance of a cardinal step.
export function steepestGrade(cardinalDropM, diagonalDropM, widthM) {
  const straight = cardinalDropM / widthM
  const diagonal = diagonalDropM / (Math.SQRT2 * widthM)
  return 100 * Math.max(0, straight, diagonal)
}

// A connected patch of full square cells with a flat floor.
// Cells above the water surface contribute no volume.
export function pondVolume(cells, widthM, surfaceM, floorM) {
  const depth = Math.max(0, surfaceM - floorM)
  return cells * widthM ** 2 * depth
}
