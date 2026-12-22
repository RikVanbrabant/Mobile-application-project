# Tests F02: Report a missing child (screens 2 and 3)

- **Feature:** [`.ADF/features/F02-report-missing-child.md`](../features/F02-report-missing-child.md)
- **Spec:** `cypress/e2e/report-create.cy.ts`
- **Status:** To do

## What must be tested

- "Kind vermist melden" opens step 1 with "Stap 1 van 2" and "Wie?"
- "Volgende" with empty fields shows "Vul de voornaam in.", "Vul een leeftijd tussen 0 en 17 in." and "Beschrijf kleding en uiterlijk."
- an age of 18 or "abc" shows "Vul een leeftijd tussen 0 en 17 in."
- "Annuleren" goes back to the start screen, and the fields are empty when step 1 is opened again
- step 2 shows the user's own town by default
- "Terug" goes back to step 1 and keeps the entered data
- "Melding versturen" with an empty "Ter hoogte van" shows "Vul in waar je kind het laatst was."
- a complete report opens that report, with the entered name, age, description and location
- the report appears in the list of the chosen town for another user
- choosing another town in step 2 does not change the user's own town
- a redder can report too (all roles may report)

## Test data

- Test reports use the name `Testkind <timestamp>` and the town **De Panne**, so they never disturb the F01 tests (Koksijde and Oostende).
- There is no way yet to close a report (that comes with F05). Until then, test reports stay active in De Panne; the F05 tests will close them.