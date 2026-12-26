import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  // All lessons are searchable immediately. Cache the Markdown separately so
  // revising the books does not bundle their text with the React application.
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'chapters', test: /[\\/]docs[\\/](?:course[\\/].*|glossary)\.md\?raw/ }],
        },
      },
    },
  },
})
