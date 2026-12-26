import { defineConfig } from '@playwright/test'

const baseURL = process.env.TERRA_URL ?? 'http://127.0.0.1:43882/geography-atlas/'
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 3,
  timeout: 45000,
  // Public Pages checks can include a cold CDN fetch for each lazy module.
  // Keep the shorter timing budget for the local build and the deploy gate.
  expect: { timeout: process.env.TERRA_URL ? 30000 : 6500 },
  reporter: 'list',
  use: {
    baseURL,
    reducedMotion: 'reduce',
    viewport: { width: 1360, height: 920 },
    trace: 'retain-on-failure',
  },
  projects: ['chromium', 'firefox', 'webkit'].map((name) => ({
    name,
    use: { browserName: name as 'chromium' | 'firefox' | 'webkit' },
  })),
  webServer: process.env.TERRA_URL
    ? undefined
    : {
        command:
          'npm run preview -- --host 127.0.0.1 --port 43882 --strictPort --base /geography-atlas/',
        url: baseURL,
        reuseExistingServer: false,
        timeout: 30000,
      },
})
