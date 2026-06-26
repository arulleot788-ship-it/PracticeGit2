# SauceDemo Playwright Automation Framework

A real-time style test automation project built with **Playwright + TypeScript**,
using the **Page Object Model (POM)** design pattern, targeting the demo
e-commerce site [https://www.saucedemo.com](https://www.saucedemo.com).

This mirrors how automation frameworks are structured inside actual companies —
not a single test script, but a maintainable, scalable project.

## Folder structure

```
playwright-saucedemo-project/
├── tests/                      # Test specs — WHAT to test
│   ├── login.spec.ts
│   ├── cart.spec.ts
│   └── checkout-e2e.spec.ts
├── pages/                      # Page Object Model — HOW to interact with each page
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── fixtures/                   # Custom fixtures that auto-inject page objects into tests
│   └── pages.fixture.ts
├── utils/                      # Test data, constants, helper functions
│   └── test-data.ts
├── .github/workflows/
│   └── playwright.yml          # CI/CD pipeline — runs tests on every push/PR
├── playwright.config.ts        # Central config: browsers, timeouts, reporters, baseURL
├── tsconfig.json
├── package.json
└── .gitignore
```

## Setup

```bash
npm install
npx playwright install   # downloads Chromium, Firefox, WebKit browser binaries
```

## Running tests

```bash
npm test                  # run all tests, all browsers, headless
npm run test:headed       # watch the browser while tests run
npm run test:ui           # open Playwright's interactive UI test runner
npm run test:smoke        # run only tests tagged @smoke
npm run test:regression   # run only tests tagged @regression
npm run report            # open the HTML report from the last run
```

## Why this structure (the reasoning a real team uses)

- **Page Object Model (`pages/`)** — keeps locators and page actions separate from
  test logic. If the UI changes, you update one page object file, not 20 test files.
- **Fixtures (`fixtures/`)** — Playwright's mechanism for dependency injection.
  Every test that needs `loginPage` or `cartPage` just asks for it as a parameter;
  no manual `new LoginPage(page)` boilerplate repeated everywhere.
- **Centralized test data (`utils/`)** — credentials and reusable values live in one
  place, not hardcoded inside test files.
- **Tags (`@smoke`, `@regression`, `@e2e`)** — let you run a fast subset of tests
  (smoke) right after a deploy, and the full set (regression) before a release.
- **CI/CD pipeline (`.github/workflows/`)** — tests run automatically on every code
  push, which is what turns "a script on my laptop" into "automated regression
  testing," the way it works in actual companies.

## Test credentials used (public SauceDemo test accounts)

| Username | Password | Behavior |
|---|---|---|
| standard_user | secret_sauce | normal login |
| locked_out_user | secret_sauce | shows "locked out" error |
| problem_user | secret_sauce | has intentional UI bugs (for exploratory/automation practice) |
| performance_glitch_user | secret_sauce | simulates slow page loads |
