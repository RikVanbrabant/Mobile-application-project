# Tests F00: Account (login, signup, logout)

- **Feature:** [`.ADF/features/F00-account.md`](../features/F00-account.md)
- **Spec:** `cypress/e2e/login.cy.ts`
- **Status:** Written, 7 tests pass

## What must be tested

- form renders
- empty fields → "Vul je e-mailadres en wachtwoord in."
- wrong password → "Inloggen mislukt. …"
- valid login → start screen
- not logged in and visiting `/` → `/login`
- "Afmelden" (on the settings screen since F06) → `/login`
- link "Account maken" → signup screen

## Tests that exist

- [x] shows the login form
- [x] shows a message when the fields are empty
- [x] shows a message for a wrong password
- [x] logs in with a valid account and shows the start screen
- [x] sends a visitor who is not logged in to the login screen
- [x] logs out with "Afmelden" (through the settings screen since F06)
- [x] opens the signup screen from the login screen
