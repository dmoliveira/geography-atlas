// A small directed graph with two possible paths from S to T.
// Compare moving times in minutes. No waiting or turning costs here.
export function fastestMinutes(direct, firstLeg, secondLeg) {
  return Math.min(direct, firstLeg + secondLeg)
}

// A time budget can end partway along the final edge.
// Assume a constant walking speed and entry from its near end only.
export function edgePercent(budget, timeToEdge, edgeMinutes) {
  const left = Math.max(0, budget - timeToEdge)
  return 100 * Math.min(1, left / edgeMinutes)
}
