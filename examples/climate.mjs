// The baseline must be for a comparable place and time of year.
export function anomalyC(observedC, normalC) {
  return observedC - normalC
}

// Assume a closed basin with no other transfers. All depths are in mm
// over the same area and period. A dry period may draw on stored water.
export function storageChangeMm(precipitation, evapotranspiration, runoff) {
  return precipitation - evapotranspiration - runoff
}
