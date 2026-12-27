import vocabulary from '../../docs/glossary.md?raw'
import workbook from '../../docs/projects.md?raw'
import { parseGlossary } from './terms'
import { parseBook, parseSubmissions } from './parse'
import { paths } from './paths'
const books = import.meta.glob('../../docs/course/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>
export const glossary = parseGlossary(vocabulary)
export const submissions = parseSubmissions(workbook)
export const lessons = paths.flatMap(({ id }) =>
  parseBook(id, books['../../docs/course/' + id + '.md']),
)
export const getLesson = (id: string) => lessons.find((l) => l.id === id)
export const inPath = (id: string) => lessons.filter((l) => l.path === id)
export type { Lesson } from './parse'
export * from './paths'
