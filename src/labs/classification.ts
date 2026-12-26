import { ndvi } from './models'

// Percent reflectances for the project's four presets and two extra checks.
// Reference labels ask whether at least half of the pixel is canopy.
export const samples = [
  { name: 'Canopy', nir: 60, red: 20, reference: true },
  { name: 'Soil', nir: 20, red: 20, reference: false },
  { name: 'Water', nir: 3, red: 9, reference: false },
  { name: 'Half canopy', nir: 40, red: 20, reference: true },
  { name: 'Quarter canopy', nir: 30, red: 20, reference: false },
  { name: 'No signal', nir: 0, red: 0, reference: null },
] as const

export function classify(cutoff: number) {
  if (!Number.isFinite(cutoff) || cutoff < -1 || cutoff > 1)
    throw new RangeError('The cutoff must be between −1 and 1')
  const rows = samples.map((sample) => {
    const index = ndvi(sample.nir, sample.red)
    const positive = index === null ? null : index >= cutoff
    const result =
      positive === null || sample.reference === null
        ? 'Masked'
        : positive
          ? sample.reference
            ? 'Hit'
            : 'False alarm'
          : sample.reference
            ? 'Miss'
            : 'Correct rejection'
    return { ...sample, index, positive, result }
  })
  const count = (result: string) => rows.filter((s) => s.result === result).length
  const hits = count('Hit'),
    falseAlarms = count('False alarm'),
    misses = count('Miss')
  const rejected = count('Correct rejection'),
    masked = count('Masked')
  return {
    rows,
    hits,
    falseAlarms,
    misses,
    rejected,
    masked,
    precision: hits + falseAlarms ? hits / (hits + falseAlarms) : null,
    recall: hits + misses ? hits / (hits + misses) : null,
  }
}
