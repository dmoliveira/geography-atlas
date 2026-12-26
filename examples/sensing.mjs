// Reflectances may be fractions or percentages if both use the same scale.
// A missing index and an index of zero convey different information.
export function vegetationIndex(nearInfrared, red) {
  const sum = nearInfrared + red
  return sum === 0 ? null : (nearInfrared - red) / sum
}

// Among reference water sites, which fraction did the classifier find?
export function recallPercent(correctWater, missedWater) {
  const total = correctWater + missedWater
  return total === 0 ? null : (100 * correctWater) / total
}
