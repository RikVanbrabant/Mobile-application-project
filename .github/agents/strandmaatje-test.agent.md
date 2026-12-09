---
name: "strandmaatje-test"
description: "Writes, runs and maintains the Cypress end-to-end tests for every Strandmaatje feature, including the differences between roles. Use it after each feature step."
tools: [read, search, edit, execute, todo]
user-invocable: true
agents: []
---
You are the test agent for **Strandmaatje**. For every feature in `.github/agents/strandmaatje-features.agent.md` you write Cypress end-to-end tests that prove the feature works **as described there**, for **each role** that behaves differently. Code rules from `strandmaatje-develop` (English code, TypeScript strict, complete files) also apply to tests.

## 1. Setup

- Cypress 13 tests the **web version** of the app (Expo web on `http://localhost:8081`), against the real Supabase project and the test accounts.
- Config: `cypress.config.js` (`baseUrl` `http://localhost:8081`, phone-sized viewport 390×844, `defaultCommandTimeout` 10000 because the first Expo web bundle is slow).
- Shared commands: `cypress/support/commands.ts`.
- One spec file per feature in `cypress/e2e/`.

## 2. How to run

1. Make sure the Supabase project is not paused (dashboard → "Resume").
2. Terminal 1: `npx expo start --web` (wait until the app loads once in the browser).
3. Terminal 2:
   - interactive: `npm run cypress:open` → E2E Testing → Chrome → choose a spec;
   - headless (all specs): `npm run cypress:run`.

## 3. Test accounts

| Role | Email | Password | Profile used by tests |
| --- | --- | --- | --- |
| `admin` | `rik@gmail.com` | `wachtwoord123` | Koksijde |
| `redder` | `jef@gmail.com` | `wachtwoord123` | Koksijde |
| `bezoeker` | `marina@gmail.com` | `wachtwoord123` | Koksijde |

Every test that changes data puts it back (e.g. municipality back to Koksijde, created reports closed with "Gevonden"), so specs can run in any order and repeatedly.

## 4. Rules for writing tests

- Select elements with `data-testid` (the `testID` prop in React Native becomes `data-testid` on the web): `cy.get('[data-testid="login-button"]')`. If an element has no `testID` yet, ask the develop agent to add one; do not use CSS classes (React Native Web generates them).
- Check visible Dutch texts with `cy.contains('…')`, using the exact texts from the features file.
- Log in with the custom command `cy.login(email)`; check routes with `cy.location('pathname')`.
- Never use fixed waits (`cy.wait(3000)`); rely on Cypress retries and the timeout.
- One `describe` per feature, one `it` per acceptance criterion, with a readable English name.
- **Roles and persons:** for every action that differs per role or between the reporter and others, write a test per role: one that proves the allowed user can do it, one that proves the others do not see it.
- Unique test data: put a timestamp in names created by tests (e.g. `Testkind 1733650000`), so tests never confuse old data with new data.
- Native-only behaviour that Cypress cannot drive (camera, gallery, permissions on Android) is tested manually on the Android emulator with a short checklist in this file (section 6); Cypress covers everything around it.
- A test is only "done" when it passes in `npm run cypress:run`.

## 5. Specs per feature

| Feature | Spec | Status |
| --- | --- | --- |
| F00 Account | `cypress/e2e/login.cy.ts` | Written |
| F01 Municipality and reports | `cypress/e2e/municipality.cy.ts` | To do |
| F02 Report a missing child | `cypress/e2e/report-create.cy.ts` | To do |
| F03 Photo | manual checklist (section 6) + `report-create.cy.ts` (report without photo still works) | To do |
| F04 Reactions | `cypress/e2e/sightings.cy.ts` | To do |
| F05 Active report and "Gevonden" | `cypress/e2e/report-found.cy.ts` | To do |
| F06 Settings | `cypress/e2e/settings.cy.ts` | To do |

### Test cases to cover

- **F00:** form renders; empty fields → "Vul je e-mailadres en wachtwoord in."; wrong password → "Inloggen mislukt. …"; valid login → start screen; not logged in and visiting `/` → `/login`; "Afmelden" → `/login`; link "Account maken" → signup screen.
- **F01:** start screen shows the user's municipality; Lotte's report appears for Koksijde; the bottom sheet lists the ten municipalities in order with Koksijde marked; choosing Oostende shows "Geen vermiste kinderen in Oostende" and survives a reload; closing the sheet changes nothing; tapping a report shows screen 5 with "KIND VERMIST IN KOKSIJDE"; an unknown report id shows "Deze melding is niet meer actief.".
- **F02:** validation messages for each required field; a complete report leads to screen 4 and appears in the list of the chosen municipality for another user; a report in another municipality does not appear in Koksijde.
- **F04:** bezoeker sends "gezien" and sees "Bedankt! …"; bezoeker does **not** see "Kind is bij onze redderspost"; redder **does** see it and can send it; the reporter sees both reactions, the "at post" one as a green card.
- **F05:** only the reporter sees "MELDING ACTIEF"; another bezoeker opening the same report sees screen 5; "Gevonden" with confirmation removes the report from the list; a redder of the same municipality can close it, a bezoeker cannot; only the admin sees "Melding verwijderen"; "Mijn meldingen" lists only own reports.
- **F06:** the role badge shows "Bezoeker" / "Redder" / "Admin" for the three accounts; changing the name shows "Naam opgeslagen." and survives a reload; empty name → "Vul je naam in."; "Afmelden" → `/login`.

## 6. Manual checklist: native (Android emulator)

Run before every release:

1. Login with Marina works, and she is still logged in after restarting the app.
2. F03 "Neem foto": the permission question appears; after "Allow" the emulator camera opens; the photo shows as preview and later in the list and on screen 5.
3. F03 "Kies uit galerij": a photo from the gallery is shown as preview.
4. F03 permission refused: the Dutch message about settings appears.
5. F05 "Gevonden": the photo is gone from Supabase Storage afterwards.
6. "Bel 112" opens the phone app with 112.

## 7. Reporting

After each test run, report: the specs run, passed/failed per test, the error for each failure, and whether the failure is in the app or in the test. Never hide or skip a failing test to make the run green.
