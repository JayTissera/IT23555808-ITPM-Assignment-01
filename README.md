# ITPM Assignment 01

Student: Tissera J. H. J. D.  
Student ID: IT23555808  
Repository: JayTissera/IT23555808-ITPM-Assignment-01

## Project Overview

This repository contains the test automation code and configuration for ITPM Assignment 01. The tests are written to run with Playwright and are intended to demonstrate automated end-to-end testing of the target application or assignment scenarios.

## Prerequisites

- Node.js (LTS recommended; Node 16+ is typical)
- npm (bundled with Node)
- Recommended: a modern browser (Playwright will download test browser binaries when you install dependencies)

## Installation

1. Clone the repository (if not already cloned):

   ```
   git clone https://github.com/JayTissera/IT23555808-ITPM-Assignment-01.git
   cd IT23555808-ITPM-Assignment-01
   ```

2. Install dependencies:

   ```
   npm install
   ```

   This will install Playwright and other project dependencies declared in `package.json`. Playwright may download browser binaries during installation.

## Running Tests

Run the full test suite with Playwright:

```
npx playwright test
```

Common useful options:

- Run a single test file:
  ```
  npx playwright test tests/my-test.spec.ts
  ```
- Run tests in headed mode (shows browser windows):
  ```
  npx playwright test --headed
  ```
- Run tests with a specific project (if configured in playwright.config):
  ```
  npx playwright test --project=chromium
  ```

## Viewing the Test Report

After a test run, view the HTML report:

```
npx playwright show-report
```

This will open the Playwright report in your default browser so you can inspect results, attachments, traces, and screenshots.

## Project Structure (example)

Adjust as needed to match your repository. Typical structure:

- `package.json` — project metadata and npm scripts
- `playwright.config.ts` — Playwright configuration
- `tests/` or `e2e/` — test files (e.g., `*.spec.ts`)
- `fixtures/` or `helpers/` — test helpers and fixtures
- `playwright-report/` — generated test report (after running tests)

## Useful npm scripts (optional)

You can add helpful scripts to `package.json`. Example:

```json
{
  "scripts": {
    "test": "npx playwright test",
    "test:headed": "npx playwright test --headed",
    "report": "npx playwright show-report"
  }
}
```

Then you can run `npm run test` and `npm run report`.

## Troubleshooting

- If Playwright fails to run due to missing browsers, run:
  ```
  npx playwright install
  ```
- If you see unexpected test failures, run a single test or run with `--debug`/`--headed` to observe browser behavior.
- Ensure Node.js and npm versions are supported by the Playwright version in your `package.json`.

## Contributing / Notes

- This repository is prepared for the ITPM assignment. If you extend or modify tests, please update this README to reflect any new setup steps or scripts.
- If there are environment variables or external services required by tests, document them here.

## License

No license specified. Add a license file (e.g., `LICENSE`) if you want to set a license for this repository.

## Contact

Student: Tissera J. H. J. D.  
Student ID: IT23555808  
GitHub: [@JayTissera](https://github.com/JayTissera)