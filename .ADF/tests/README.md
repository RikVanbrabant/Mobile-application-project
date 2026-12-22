# Tests: how Strandmaatje is tested

Instructions for the AI. You are the test agent for **Strandmaatje**. For every feature in `.ADF/features/` you write Cypress end-to-end tests that prove the feature works **as described there**, for **each role** that behaves differently. The code rules in `.ADF/develop/` (English code, TypeScript strict, complete files) also apply to tests.

## Setup

- Cypress 13 tests the **web version** of the app (Expo web on `http://localhost:8081`), against the real Supabase project and the test accounts.
- Config: `cypress.config.js` (`baseUrl` `http://localhost:8081`, phone-sized viewport 390×844, `defaultCommandTimeout` 10000 because the first Expo web bundle is slow).
- Shared commands: `cypress/support/commands.ts`.
- One spec file per feature in `cypress/e2e/` (Cypress needs them there); this folder describes them.

## How to run

1. Make sure the Supabase project is not paused (dashboard → "Resume").
2. Terminal 1: `npx expo start --web` (wait until the app loads once in the browser).
3. Terminal 2:
   - interactive: `npm run cypress:open` → E2E Testing → Chrome → choose a spec;
   - headless (all specs): `npm run cypress:run`.

## Test accounts

| Role | Email | Password | Profile used by tests |
| --- | --- | --- | --- |
| `admin` | `rik@gmail.com` | `wachtwoord123` | Koksijde |
| `redder` | `jef@gmail.com` | `wachtwoord123` | Koksijde |
| `bezoeker` | `marina@gmail.com` | `wachtwoord123` | Koksijde |

Every test that changes data puts it back (e.g. town back to Koksijde, created reports closed with "Gevonden"), so specs can run in any order and repeatedly.

## Rules for writing tests

- Select elements with `data-testid` (the `testID` prop in React Native becomes `data-testid` on the web): `cy.get('[data-testid="login-button"]')`. If an element has no `testID` yet, add one in the component (see `.ADF/develop/components.md`); do not use CSS classes (React Native Web generates them).
- Check visible Dutch texts with `cy.contains('…')`, using the exact texts from the features file.
- Open pages with `cy.visitApp(path)` instead of `cy.visit(path)`: it waits until React has taken over the server-rendered page.
- Log in with the custom command `cy.login(email)` (it starts from a logged-out state); check routes with `cy.location('pathname')`.
- Never use fixed waits (`cy.wait(3000)`); rely on Cypress retries and the timeout.
- One `describe` per feature, one `it` per acceptance criterion, with a readable English name.
- **Roles and persons:** for every action that differs per role or between the reporter and others, write a test per role: one that proves the allowed user can do it, one that proves the others do not see it.
- Unique test data: put a timestamp in names created by tests (e.g. `Testkind 1733650000`), so tests never confuse old data with new data.
- Native-only behaviour that Cypress cannot drive (camera, gallery, permissions on Android) is tested manually on the Android emulator with the checklist in [manual-android.md](manual-android.md); Cypress covers everything around it.
- A test is only "done" when it passes in `npm run cypress:run`.

## Reporting

After each test run, report: the specs run, passed/failed per test, the error for each failure, and whether the failure is in the app or in the test. Never hide or skip a failing test to make the run green.

## Tests per feature

| Feature | Cypress spec | Status |
| --- | --- | --- |
| [F00](F00-account.md) | `cypress/e2e/login.cy.ts` | Written, 7 tests pass |
| [F01](F01-town-and-reports.md) | `cypress/e2e/town.cy.ts` | Written, 7 tests pass |
| [F02](F02-report-missing-child.md) | `cypress/e2e/report-create.cy.ts` | Written, 10 tests pass |
| [F03](F03-photo.md) | `cypress/e2e/photo.cy.ts` + manual checklist | Cypress test passes; manual checklist done |
| [F04](F04-reactions.md) | `cypress/e2e/sightings.cy.ts` | Written, 7 tests pass |
| [F05](F05-active-report-and-found.md) | `cypress/e2e/report-found.cy.ts` | Written, 8 tests pass |
| [F06](F06-settings.md) | `cypress/e2e/settings.cy.ts` | Written, 11 tests pass |