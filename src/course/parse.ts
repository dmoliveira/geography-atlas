type Reading = { title: string; paragraphs: string[]; code?: string; language?: 'js' | 'sql' }
type Step = { title: string; prompt: string; answer: string[] }
export type Table = { columns: string[]; rows: string[][] }
type Problem = Reading & Table & { steps: Step[] }

type Question = {
  question: string
  choices: string[]
  answer: number
  feedback: string[]
}

export interface Lesson extends Question {
  id: string
  path: string
  number: number
  title: string
  concept: string
  reading: Reading[]
  example: string
  task: string
  solution: string
  activity: { route: string; title: string; prompt: string; observation: string }
  problem: Problem
  challenge: Question
}

function readSections(blocks: string[], id: string) {
  const sections: Reading[] = []
  for (const block of blocks) {
    const current = sections.at(-1)
    if (block.startsWith('### ') && block.length > 4 && !block.includes('\n')) {
      sections.push({ title: block.slice(4), paragraphs: [] })
    } else if (
      current &&
      !current.code &&
      /^```(?:js|sql)\n/.test(block) &&
      block.endsWith('\n```')
    ) {
      current.language = block.startsWith('```sql') ? 'sql' : 'js'
      current.code = block.slice(block.indexOf('\n') + 1, -4)
      if (!current.code.trim() || current.code.includes('```'))
        throw Error(id + ' has an invalid code example')
    } else if (
      current &&
      !current.code &&
      !block.includes('\n') &&
      !/^(?:###|\||<|\*\*\d|```)/.test(block)
    ) {
      current.paragraphs.push(block)
    } else throw Error(id + ' has an invalid reading section')
  }
  if (sections.some((s) => !s.paragraphs.length)) throw Error(id + ' has an empty section')
  return sections
}

function readTable(block: string, id: string): Table {
  const fail = (field: string): never => {
    throw Error(id + ' has an invalid ' + field)
  }
  const [columns, separator, ...rows] = block.split('\n').map((line) => {
    if (!line.startsWith('|') || !line.endsWith('|')) return fail('table')
    const cells = line
      .slice(1, -1)
      .split('|')
      .map((s) => s.trim())
    if (cells.some((s) => !s)) return fail('table cell')
    return cells
  })
  if (
    columns.length < 2 ||
    columns.length > 4 ||
    rows.length < 2 ||
    !separator?.every((s) => /^-{3,}$/.test(s)) ||
    [separator, ...rows].some((r) => r.length !== columns.length)
  )
    return fail('table layout')
  return { columns, rows }
}

function readProblem(blocks: string[], id: string): Problem {
  const fail = (field: string): never => {
    throw Error(id + ' has an invalid problem ' + field)
  }
  const table = blocks.findIndex((s) => s.startsWith('| '))
  const intro = readSections(blocks.slice(0, table), id)
  if (intro.length !== 1 || intro[0].code || table < 2) return fail('introduction')
  const steps: Step[] = []
  let i = table + 1
  while (i < blocks.length) {
    const n = steps.length + 1
    const prompt = blocks[i++].match(/^\*\*(\d)\. ([^*]+)\*\* (.+)$/)
    if (
      prompt?.[1] !== String(n) ||
      blocks[i++] !== '<details>\n<summary>Check step ' + n + '</summary>'
    )
      return fail('step ' + n)
    const end = blocks.indexOf('</details>', i)
    if (end <= i || blocks.slice(i, end).some((block) => block.startsWith('<')))
      return fail('solution ' + n)
    steps.push({ title: prompt[2], prompt: prompt[3], answer: blocks.slice(i, end) })
    i = end + 1
  }
  if (steps.length !== 3) return fail('steps')
  return { ...intro[0], ...readTable(blocks[table], id), steps }
}

// The public workbook uses the same tables as a lesson. The heading links to
// the project brief, and the last link restores the relevant course example.
export function parseSubmissions(source: string) {
  const [, ...sections] = source.trim().replace(/\r\n/g, '\n').split(/^## /m)
  const entries = sections.map((section) => {
    const [heading, ...blocks] = section.trim().split(/\n\s*\n/)
    const match = heading.match(
      /^\[([^\]]+)\]\(https:\/\/dmoliveira\.github\.io\/geography-atlas\/#\/project\/([a-z]+)\)$/,
    )
    if (!match) throw Error('Invalid project heading ' + heading)
    const [, project, id] = match
    const table = blocks.findIndex((block) => block.startsWith('| '))
    const intro = readSections(blocks.slice(0, table), id)
    const [method, result, revision, link, ...extra] = blocks.slice(table + 1)
    const destination = link?.match(
      /^\[([^\]]+)\]\(https:\/\/dmoliveira\.github\.io\/geography-atlas\/#\/((?:lab|lesson)\/[a-z0-9-]+(?:\?[^\s()]+)?)\)$/,
    )
    if (table < 2 || intro.length !== 1 || intro[0].code || extra.length || !destination)
      throw Error('Invalid project submission for ' + id)
    const sectionText = (block: string, label: string) => {
      const prefix = '**' + label + '** '
      if (!block.startsWith(prefix) || !block.slice(prefix.length).trim())
        throw Error('Missing ' + label + ' for ' + id)
      return block.slice(prefix.length)
    }
    return [
      id,
      {
        ...intro[0],
        ...readTable(blocks[table], id),
        project,
        method: sectionText(method, 'Method'),
        result: sectionText(result, 'Result'),
        revision: sectionText(revision, 'Revision'),
        link: { label: destination[1], route: destination[2] },
      },
    ] as const
  })
  if (new Set(entries.map(([id]) => id)).size !== entries.length)
    throw Error('Duplicate project submission')
  return Object.fromEntries(entries)
}

function readQuestion(blocks: string[], label: string, id: string): Question {
  const fail = (): never => {
    throw Error(id + ' has an invalid ' + label)
  }
  const [prompt, options, explain, reasoning, alternatives, end] = blocks
  const prefix = '**' + label + '** '
  if (
    blocks.length !== 6 ||
    !prompt.startsWith(prefix) ||
    !prompt.slice(prefix.length).trim() ||
    explain !== '<details>\n<summary>Answer and reasoning</summary>' ||
    end !== '</details>'
  )
    return fail()

  const choices = options.split('\n').map((line, i) => {
    const option = '- ' + 'ABC'[i] + '. '
    if (!line.startsWith(option) || !line.slice(option.length).trim()) return fail()
    return line.slice(option.length).trim()
  })
  if (choices.length !== 3 || new Set(choices).size !== 3) fail()
  const answer = 'ABC'.indexOf(reasoning[2])
  const hints = alternatives.split('\n')
  if (answer < 0 || hints.length !== 2) fail()
  // Key feedback by the source choice, independent of the order shown in review.
  const feedback = choices.map((_, i) => {
    const letter = 'ABC'[i]
    const prefix = i === answer ? '**' + letter + '.** ' : '- **If you chose ' + letter + '** '
    const text = i === answer ? reasoning : hints.shift()!
    if (!text.startsWith(prefix) || !text.slice(prefix.length).trim()) return fail()
    return text.slice(prefix.length).trim()
  })
  if (new Set(feedback).size !== 3) fail()
  return { question: prompt.slice(prefix.length).trim(), choices, answer, feedback }
}

// Keep the original books usable in a GitHub reader as well as in the app.
export function parseBook(path: string, source: string): Lesson[] {
  const [heading, ...sections] = source.trim().replace(/\r\n/g, '\n').split(/^## /m)
  if (!/^# [^\n]+$/.test(heading.trim()) || !sections.length)
    throw Error('Missing chapter title or lessons in ' + path)
  return sections.map((section, index) => {
    const [head, concept, ...fields] = section.trim().split(/\n\s*\n/)
    const id = path + '-' + String(index + 1).padStart(2, '0')
    const fail = (field: string): never => {
      throw Error(id + ' has an invalid ' + field)
    }
    const take = (value: string, prefix: string) =>
      value?.startsWith(prefix) && value.slice(prefix.length).trim()
        ? value.slice(prefix.length).trim()
        : fail(prefix)
    const exampleIndex = fields.findIndex((s) => s.startsWith('**Worked example** '))
    const quizIndex = fields.findIndex((s) => s.startsWith('**Quick check** '))
    if (!concept || exampleIndex < 0 || quizIndex < exampleIndex + 9) return fail('section layout')
    const reading = readSections(fields.slice(0, exampleIndex), id)
    const [
      example,
      task,
      compare,
      solution,
      close,
      explore,
      observe,
      observation,
      finishObservation,
      ...application
    ] = fields.slice(exampleIndex, quizIndex)
    if (
      compare !== '<details>\n<summary>Compare your approach</summary>' ||
      close !== '</details>' ||
      observe !== '<details>\n<summary>Check your observation</summary>' ||
      finishObservation !== '</details>'
    )
      fail('section layout')
    if (reading.length < 2) fail('incomplete reading')
    const problem = readProblem(application, id)
    // Extract an internal route so the chapter links also work on a fork or offline.
    const link = take(explore, '**Explore** ').match(
      /^\[([^\]\n]+)\]\(https:\/\/dmoliveira\.github\.io\/geography-atlas\/#\/(atlas|(?:trip|lab|case)\/[a-z-]+)\) · (.+)$/,
    )
    if (!link || !observation?.trim()) return fail('activity')
    const [, title, route, prompt] = link
    const check = readQuestion(fields.slice(quizIndex, quizIndex + 6), 'Quick check', id)
    const challenge = readQuestion(fields.slice(quizIndex + 6), 'Challenge', id)
    return {
      id,
      path,
      number: index + 1,
      title: take(head, id.slice(-2) + ' · '),
      concept,
      reading,
      example: take(example, '**Worked example** '),
      task: take(task, '**Try it** '),
      solution,
      activity: { route, title, prompt, observation },
      problem,
      ...check,
      challenge,
    }
  })
}

// The narrated text and search results stop before each hidden solution.
// Speak every table cell with its column heading so rows make sense without sight.
export function lessonText(l: Lesson) {
  const parts = [
    l.title,
    l.concept,
    ...l.reading.flatMap((s) => [s.title + '.', ...s.paragraphs]),
    'Worked example.',
    l.example,
    'Try it.',
    l.task,
    'Explore.',
    l.activity.title + '.',
    l.activity.prompt,
  ]
  const { title, paragraphs, columns, rows, steps } = l.problem
  parts.push(title + '.', ...paragraphs)
  for (const row of rows) parts.push(row.map((cell, i) => columns[i] + ', ' + cell + '.').join(' '))
  for (const [index, step] of steps.entries())
    parts.push('Step ' + (index + 1) + '.', step.title + '.', step.prompt)
  return parts.join(' ')
}
