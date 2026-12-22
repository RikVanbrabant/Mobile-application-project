# Tests F05: Active report and "Gevonden"

- **Feature:** [`.ADF/features/F05-active-report-and-found.md`](../features/F05-active-report-and-found.md)
- **Spec:** `cypress/e2e/report-found.cy.ts`
- **Status:** Written, 8 tests pass

## What must be tested

Roles and persons, each in its own test:
- the reporter (Marina) sees screen 4: "MELDING ACTIEF", "We zoeken {naam}", the tip and "{naam} is gevonden"
- another user (Jef, redder of another town) sees screen 5 for the same report, without "Kind gevonden"
- the reporter sees a reaction under "Reacties van anderen" (sent by Jef as "at post")
- "Mijn meldingen" lists the reporter's own report, and not for another user
- "Annuleren" in the confirmation keeps the report; "Ja, gevonden" closes it: back on the start screen, gone from "Mijn meldingen", and the report path shows "Deze melding is niet meer actief."
- a redder of the report's town (Jef, Koksijde) sees "Kind gevonden" and can close the report
- a bezoeker (Marina) does not see "Kind gevonden" or "Melding verwijderen" on someone else's report
- only the admin (Rik) sees "Melding verwijderen" and can delete a report; a redder (Jef) does not see it

Live reactions (screen 4 updates without reloading) need two users at the same time: tested by hand, see [manual-android.md](manual-android.md).

## Test data

- Reports are created through the UI with the name `Testkind <timestamp>`, in **De Panne**, except the test where Jef closes a report of his own town (**Koksijde**): that report is closed in the same test.
- Cleaning up old test reports (from F02–F05 runs), in the Supabase SQL Editor:
  `delete from public.reports where child_name like 'Testkind %';`

## Tests that exist

- [x] shows the reporter screen 4
- [x] shows another user screen 5 without closing rights
- [x] shows the reporter a reaction under "Reacties van anderen"
- [x] lists only the own reports in "Mijn meldingen"
- [x] lets the reporter close the report after confirming
- [x] lets a redder of the report town close it
- [x] does not let a bezoeker close or delete someone else's report
- [x] lets only the admin delete a report