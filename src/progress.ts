export const STORAGE_KEY = 'geography-atlas:terralab:v1'
export const intervals = [1, 7, 30, 90, 180, 365]
export type Review = { due: number; step: number; retry?: true }
export type RecordBook = {
  version: 1
  saved: string[]
  done: string[]
  notes: Record<string, string>
  reviews: Record<string, Review>
  last: string
  attempts: Record<string, number>
  practice: Record<string, number>
  milestones: string[]
}
export const blank = (): RecordBook => ({
  version: 1,
  saved: [],
  done: [],
  notes: {},
  reviews: {},
  last: '',
  attempts: {},
  practice: {},
  milestones: [],
})
const isMap = (obj: unknown): obj is Record<string, unknown> =>
  typeof obj === 'object' && !!obj && !Array.isArray(obj)
const entry = /^(lesson\/[a-z]+-\d\d|(lab|path|project|trip|case)\/[a-z-]+)$/
export const validKey = (key: unknown): key is string =>
  typeof key === 'string' && key.length <= 80 && entry.test(key)
function invalid(): never {
  throw Error('This file is not a valid TerraLab v1 backup. Your current record is unchanged.')
}

export function decode(raw: string): RecordBook {
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return invalid()
  }
  if (
    !isMap(data) ||
    data.version !== 1 ||
    !isMap(data.notes) ||
    !isMap(data.reviews) ||
    !isMap(data.attempts)
  )
    return invalid()
  const values = (input: unknown, check: (k: unknown) => boolean) => {
    if (!Array.isArray(input) || input.length > 2000 || !input.every(check)) return invalid()
    return [...new Set<string>(input)]
  }
  const state = blank()
  state.saved = values(data.saved, validKey)
  state.done = values(data.done, validKey)
  state.milestones = values(
    data.milestones,
    (k) => typeof k === 'string' && /^project\/[a-z]+\/[0-2]$/.test(k),
  )
  if (data.last !== '' && !validKey(data.last)) return invalid()
  state.last = data.last
  for (const [key, value] of Object.entries(data.notes)) {
    if (!validKey(key) || typeof value !== 'string' || value.length > 12000) return invalid()
    if (value.trim()) state.notes[key] = value
  }
  for (const [key, value] of Object.entries(data.reviews)) {
    if (
      !validKey(key) ||
      !isMap(value) ||
      typeof value.due !== 'number' ||
      !Number.isSafeInteger(value.due) ||
      value.due < 0 ||
      value.due > 8640000000000000 ||
      typeof value.step !== 'number' ||
      !Number.isInteger(value.step) ||
      value.step < 0 ||
      value.step >= intervals.length ||
      (value.retry !== undefined && (value.retry !== true || value.step !== 0))
    )
      return invalid()
    state.reviews[key] = { due: value.due, step: value.step }
    if (value.retry) state.reviews[key].retry = true
  }
  for (const [key, value] of Object.entries(data.attempts)) {
    if (!validKey(key) || typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0)
      return invalid()
    state.attempts[key] = value
  }
  if (data.practice !== undefined) {
    if (!isMap(data.practice)) return invalid()
    for (const [key, value] of Object.entries(data.practice)) {
      if (
        !validKey(key) ||
        !key.startsWith('lesson/') ||
        typeof value !== 'number' ||
        !Number.isSafeInteger(value) ||
        value < 0
      )
        return invalid()
      state.practice[key] = value
    }
  }
  return state
}
export function toggle(list: string[], key: string) {
  return list.includes(key) ? list.filter((item) => item !== key) : [...list, key]
}
export function setComplete(
  s: RecordBook,
  key: string,
  done: boolean,
  now = Date.now(),
): RecordBook {
  if (done === s.done.includes(key)) return s
  const reviews = { ...s.reviews }
  if (done && key.startsWith('lesson/')) reviews[key] = { step: 0, due: now + 86400000 }
  else delete reviews[key]
  return { ...s, done: toggle(s.done, key), reviews }
}
export function answer(s: RecordBook, key: string, correct: boolean, now = Date.now()): RecordBook {
  const attempts = { ...s.attempts, [key]: (s.attempts[key] ?? 0) + 1 }
  const review = s.reviews[key]
  if (!review) return correct ? setComplete({ ...s, attempts }, key, true, now) : { ...s, attempts }
  if (review.due > now && correct) return { ...s, attempts }
  // Keep a ten-minute retry separate from the first one-day review.
  const step = review.retry ? 0 : Math.min(intervals.length - 1, review.step + 1)
  const next: Review = correct
    ? { step, due: now + intervals[step] * 86400000 }
    : { step: 0, due: now + 600000, retry: true }
  return { ...s, attempts, reviews: { ...s.reviews, [key]: next } }
}
export function completion(book: RecordBook, keys: string[]) {
  const count = keys.filter((k) => book.done.includes(k)).length
  return {
    count,
    total: keys.length,
    percent: keys.length ? Math.round((count * 100) / keys.length) : 0,
  }
}
