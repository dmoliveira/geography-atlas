// An exact distance test follows a cheaper bounding-box filter.
export function candidatePrecision(matches, candidates) {
  return candidates === 0 ? null : (100 * matches) / candidates
}

// A complete quadtree has a single root tile at level zero.
export function pyramidTiles(maxZoom) {
  let total = 0
  for (let level = 0; level <= maxZoom; level++) total += 4 ** level
  return total
}
