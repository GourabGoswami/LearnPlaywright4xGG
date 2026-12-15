# LearnPlaywright4xGG

Playwright examples and beginner tests written in TypeScript.

## Setup

Install the project dependencies and Chromium browser:

```bash
npm install
npx playwright install chromium
```

## Run tests

Run the full test suite:

```bash
npm test
```

Run the CURA Healthcare appointment test:

```bash
npx playwright test tests/Locator_Commands/Assignment1.spec.ts
```

The appointment test opens the CURA demo, logs in, fills the appointment form, and verifies the appointment confirmation.

The `Assignment2.spec.ts` login test uses the public practice account:

- Email: `student@thetestingacademy.com`
- Password: `password`

## Web table examples

Run the employee web table assignment:

```bash
npx playwright test tests/WebTables/WebTablesAssignment.spec.ts
```

Playwright runs also generate a timestamped custom TTA HTML report in `tta-report/`. The folder's `index.html` links to the latest report, and `history.html` lists previous runs.
