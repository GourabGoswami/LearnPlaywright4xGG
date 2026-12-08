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

The `Assignment2.spec.ts` login test requires `PLAYWRIGHT_TEST_EMAIL` and
`PLAYWRIGHT_TEST_PASSWORD` environment variables. Set them in your shell before
running that test; do not store credentials in the test source.
