# Tests F05: Active report and "Gevonden" (screen 4)

- **Feature:** [`.ADF/features/F05-active-report-and-found.md`](../features/F05-active-report-and-found.md)
- **Spec:** `cypress/e2e/report-found.cy.ts`
- **Status:** To do

## What must be tested

- only the reporter sees "MELDING ACTIEF"
- another bezoeker opening the same report sees screen 5
- "Gevonden" with confirmation removes the report from the list
- a redder of the same town can close it, a bezoeker cannot
- only the admin sees "Melding verwijderen"
- "Mijn meldingen" lists only own reports
