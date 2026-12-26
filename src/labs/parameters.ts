// Only registered, validated control values can be part of an experiment URL.
export type Check = (value: unknown) => boolean
export const range =
  (min: number, max: number, step = 1): Check =>
  (value) =>
    typeof value === 'number' &&
    Number.isFinite(value) &&
    value >= min &&
    value <= max &&
    (step === 0 || Math.abs((value - min) / step - Math.round((value - min) / step)) < 1e-8)
export const oneOf =
  (choices: readonly string[]): Check =>
  (value) =>
    typeof value === 'string' && choices.includes(value)
export const position =
  (step: number): Check =>
  (value) =>
    Array.isArray(value) &&
    value.length === 2 &&
    range(-180, 180, step)(value[0]) &&
    range(-90, 90, step)(value[1])
// The worksheet asks for latitude first. Data exports use longitude first.
export function readCoordinates(latitude: string, longitude: string): [number, number] | null {
  const parse = (raw: string) => {
    const value = raw.trim().replace('−', '-').replace(',', '.')
    return /^[+-]?(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/.test(value) ? Number(value) : NaN
  }
  const pair: [number, number] = [parse(longitude), parse(latitude)]
  return position(0.01)(pair) ? pair : null
}
export const traverseLegs: Check = (value) =>
  Array.isArray(value) &&
  value.length === 4 &&
  value.every(
    (pair) =>
      Array.isArray(pair) && pair.length === 2 && range(0, 359)(pair[0]) && range(1, 200)(pair[1]),
  )
export const binaryGrid: Check = (value) =>
  Array.isArray(value) && value.length === 36 && value.every((n) => n === 0 || n === 1)
export const encode = (value: unknown) =>
  typeof value === 'string' ? value : JSON.stringify(value)
export function parseSetting<T>(input: string | null, initial: T, allow: Check): T {
  if (input === null || input.length > 600) return initial
  try {
    const candidate: unknown = typeof initial === 'string' ? input : JSON.parse(input)
    if (allow(candidate)) return candidate as T
  } catch {
    /* Partial or malformed links should still open a usable lab. */
  }
  return initial
}
export function experimentURL(base: string, id: string, current: URLSearchParams) {
  const url = new URL(base)
  url.search = ''
  const params = new URLSearchParams(current)
  params.sort()
  url.hash = '/lab/' + id + (params.size ? '?' + params.toString() : '')
  return url.href
}
