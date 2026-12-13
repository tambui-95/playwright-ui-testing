# Playwright UI Testing

Practice project for learning UI test automation with [Playwright](https://playwright.dev/) and TypeScript.

## What's inside

| Path | Purpose |
|---|---|
| `tests/` | Test files (`*.spec.ts`) |
| `playwright.config.ts` | Browsers (Chromium, Firefox, WebKit), reporter and run settings |
| `package.json` | Project dependencies |

## Getting started

```bash
npm install
npx playwright install
```

## Running the tests

```bash
# run all tests (headless)
npx playwright test

# run with a visible browser
npx playwright test --headed

# open the interactive UI mode
npx playwright test --ui

# open the HTML report of the last run
npx playwright show-report
```

## Topics practised

- User-visible locators: `getByRole`, `getByLabel`
- `test.beforeEach` setup
- Cross-browser runs and the HTML report
