import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { paths, year } from './src/course/paths.ts'

const chapters = [1, 2, 3].map((n) => {
  const ids = paths.filter((p) => year(p.id) === n).map((p) => p.id)
  const sources = ['course/(' + ids.join('|') + ')']
  if (n === 1) sources.push('glossary')
  return {
    name: 'chapters-year-' + n,
    test: new RegExp('/docs/(' + sources.join('|') + ')\\.md\\?raw$'),
  }
})

export default defineConfig({
  base: './',
  plugins: [react()],
  // All lessons are searchable immediately. Cache the Markdown separately so
  // revising the books does not bundle their text with the React application.
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: chapters,
        },
      },
    },
  },
})
