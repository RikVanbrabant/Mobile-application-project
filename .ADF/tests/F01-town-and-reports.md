# Tests F01: Town and reports per town (start screen)

- **Feature:** [`.ADF/features/F01-town-and-reports.md`](../features/F01-town-and-reports.md)
- **Spec:** `cypress/e2e/town.cy.ts`
- **Status:** Written, 7 tests pass

## What must be tested

- start screen shows the user's town
- Lotte's report appears for Koksijde
- the bottom sheet lists the ten towns in order with Koksijde marked
- choosing Oostende shows "Geen vermiste kinderen in Oostende" and survives a reload
- closing the sheet changes nothing
- tapping a report shows screen 5 with "KIND VERMIST IN KOKSIJDE"
- an unknown report id shows "Deze melding is niet meer actief."
- reloading on a report keeps the user logged in and on that report

## Tests that exist

- [x] shows the town of the user
- [x] shows the active reports of that town
- [x] opens a report from the list, shows its details and keeps it open after a reload
- [x] shows a message for a report that is not active
- [x] opens a list with the ten towns from west to east, with the current one marked
- [x] closes the list without changes when tapping outside it
- [x] changes the town, shows only its reports and remembers it after a reload

The spec puts Marina back in Koksijde before and after the run (`before` and `after`), so it can run repeatedly.