export interface Term {
  name: string
  lesson: string
  path: string
  meaning: string
  example: string
}

export const normal = (s: string) =>
  s
    .toLowerCase()
    .replace(/\ba\*/g, 'a star')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

export function parseGlossary(source: string) {
  const [intro, ...entries] = source.trim().replace(/\r\n/g, '\n').split(/^## /m)
  if (!intro.startsWith('# TerraLab glossary') || !entries.length) throw Error('Missing glossary')
  const terms = new Set<string>()
  const lessons = new Set<string>()
  return entries.map((entry): Term => {
    const [head, meaning, usage, ...extra] = entry.trim().split(/\n\s*\n/)
    const match = head.match(
      /^\[([^\]\n]+)\]\(https:\/\/dmoliveira\.github\.io\/geography-atlas\/#\/lesson\/([a-z]+-\d{2})\)$/,
    )
    if (!match || !meaning?.trim() || !usage?.startsWith('**Example** ') || extra.length)
      throw Error('Invalid glossary entry ' + head)
    const [, name, lesson] = match
    const example = usage.slice('**Example** '.length).trim()
    if (!example || terms.has(normal(name)) || lessons.has(lesson))
      throw Error('Check glossary entry ' + name)
    terms.add(normal(name))
    lessons.add(lesson)
    return { name, lesson, path: lesson.split('-')[0], meaning, example }
  })
}

export function searchTerms(entries: Term[], query: string, path: string) {
  const words = normal(query).split(' ').filter(Boolean)
  return entries
    .filter((t) => {
      if (path && path !== t.path) return false
      const haystack = normal([t.name, t.meaning, t.example].join(' '))
      return words.every((w) => haystack.includes(w))
    })
    .sort(
      (a, b) =>
        Number(normal(b.name).startsWith(normal(query))) -
        Number(normal(a.name).startsWith(normal(query))),
    )
}

function shuffle<T>(source: T[], random: () => number) {
  const copy = [...source]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const picked = copy[j]
    copy[j] = copy[i]
    copy[i] = picked
  }
  return copy
}

// Distractors come from the same topic, even in a mixed-path round.
export function drawTerms(entries: Term[], path = '', random = Math.random) {
  const candidates = entries.filter((t) => !path || t.path === path)
  return shuffle(candidates, random)
    .slice(0, 5)
    .map((term) => {
      const others = shuffle(
        entries.filter((t) => t.path === term.path && t !== term),
        random,
      )
      return { term, options: shuffle([term, ...others.slice(0, 3)], random) }
    })
}
