import { defineConfig, devices } from '@playwright/test';

/**
 * Central configuration for the whole framework.
 * Real projects keep ALL environment/browser/reporting settings here
 * so individual test files stay clean and only contain test logic.
 */
export default defineConfig({
  // Folder where Playwright looks for *.spec.ts files
  testDir: './tests',

  // Run test files in parallel, but tests inside one file run in order
  fullyParallel: true,

  // Fail the build on CI if someone accidentally left test.only in the code
  forbidOnly: !!process.env.CI,

  // Retry failed tests automatically on CI (flaky network, slow CI machines)
  retries: process.env.CI ? 2 : 0,

  // Limit parallel workers on CI, use all cores locally
  workers: process.env.CI ? 2 : undefined,

  // Reporters: list in terminal + HTML report you can open in a browser
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit-results.xml' }],
  ],

  // Settings shared by every test
  use: {
    // Base URL lets tests do page.goto('/') instead of full URL every time
    baseURL: 'https://www.saucedemo.com',

    // Capture a trace only when a test fails, for step-by-step debugging
    trace: 'retain-on-failure',

    // Screenshot only on failure (keeps report lightweight)
    screenshot: 'only-on-failure',

    // Record video only on failure
    video: 'retain-on-failure',

    // Every action (click, fill, etc.) auto-waits up to 10s before failing
    actionTimeout: 10_000,
  },

  // Run the same tests across multiple browsers — this is the real value
  // of Playwright: one test, three browser engines, zero extra code.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 7'] },
    },
  ],
});
