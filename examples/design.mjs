// Lower travel time is better. The bounds are fixed across scenarios.
export function accessScore(minutes, best, worst) {
  if (best >= worst) throw new RangeError('Check the reference interval')
  const fraction = (worst - minutes) / (worst - best)
  return Math.max(0, Math.min(1, fraction))
}

// Both criteria have been scored so a larger value is preferable.
// Check hard exclusions before ranking eligible alternatives.
export function weightedScore(access, affordability, weightPercent) {
  const w = weightPercent / 100
  return w * access + (1 - w) * affordability
}
