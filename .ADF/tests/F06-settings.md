# Tests F06: Settings screen

- **Feature:** [`.ADF/features/F06-settings.md`](../features/F06-settings.md)
- **Spec:** `cypress/e2e/settings.cy.ts`
- **Status:** To do

## What must be tested

- the role badge shows "Bezoeker" / "Redder" / "Admin" for the three accounts
- changing the name shows "Naam opgeslagen." and survives a reload
- empty name → "Vul je naam in."
- "Afmelden" → `/login`
