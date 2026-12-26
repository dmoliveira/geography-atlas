export interface Lesson {
  id: string
  path: string
  number: number
  title: string
  concept: string
  example: string
  task: string
  solution: string
  activity: { route: string; title: string; prompt: string; observation: string }
  question: string
  choices: string[]
  answer: number
  feedback: string[]
}

// Keep the original books usable in a GitHub reader as well as in the app.
export function parseBook(path: string, source: string): Lesson[] {
  const [heading, ...sections] = source.trim().replace(/\r\n/g, '\n').split(/^## /m)
  if (!/^# [^\n]+$/.test(heading.trim()) || !sections.length)
    throw Error('Missing chapter title or lessons in ' + path)
  return sections.map((section, index) => {
    const fields = section.trim().split(/\n\s*\n/)
    const [
      head,
      concept,
      example,
      task,
      compare,
      solution,
      close,
      explore,
      observe,
      observation,
      finishObservation,
      question,
      answers,
      explain,
      reasoning,
      alternatives,
      end,
    ] = fields
    const id = path + '-' + String(index + 1).padStart(2, '0')
    const fail = (field: string): never => {
      throw Error(id + ' has an invalid ' + field)
    }
    const take = (value: string, prefix: string) =>
      value?.startsWith(prefix) && value.slice(prefix.length).trim()
        ? value.slice(prefix.length).trim()
        : fail(prefix)
    if (
      fields.length !== 17 ||
      compare !== '<details>\n<summary>Compare your approach</summary>' ||
      close !== '</details>' ||
      observe !== '<details>\n<summary>Check your observation</summary>' ||
      finishObservation !== '</details>' ||
      explain !== '<details>\n<summary>Answer and reasoning</summary>' ||
      end !== '</details>'
    )
      fail('section layout')
    // Extract an internal route so the chapter links also work on a fork or offline.
    const link = take(explore, '**Explore** ').match(
      /^\[([^\]\n]+)\]\(https:\/\/dmoliveira\.github\.io\/geography-atlas\/#\/(atlas|(?:trip|lab|case)\/[a-z-]+)\) · (.+)$/,
    )
    if (!link || !observation?.trim()) return fail('activity')
    const [, title, route, prompt] = link
    const choices = answers.split('\n').map((line, i) => take(line, '- ' + 'ABC'[i] + '. '))
    if (choices.length !== 3 || new Set(choices).size !== 3) fail('option list')
    const answer = 'ABC'.indexOf(reasoning[2])
    if (answer < 0) fail('answer letter')
    const hints = alternatives.split('\n')
    if (hints.length !== 2) fail('alternative explanations')
    // Key messages by the source choice, never the letters shown in a rotated review.
    const feedback = choices.map((_, i) =>
      i === answer
        ? take(reasoning, '**' + 'ABC'[answer] + '.** ')
        : take(hints.shift()!, '- **If you chose ' + 'ABC'[i] + '** '),
    )
    if (new Set(feedback).size !== 3) fail('duplicate feedback')
    return {
      id,
      path,
      number: index + 1,
      title: take(head, id.slice(-2) + ' · '),
      concept,
      example: take(example, '**Worked example** '),
      task: take(task, '**Try it** '),
      solution,
      activity: { route, title, prompt, observation },
      question: take(question, '**Quick check** '),
      choices,
      answer,
      feedback,
    }
  })
}
