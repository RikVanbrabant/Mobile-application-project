# Tests F03: Photo of the child (native feature)

- **Feature:** [`.ADF/features/F03-photo.md`](../features/F03-photo.md)
- **Spec:** `cypress/e2e/photo.cy.ts` + manual checklist
- **Status:** Cypress test passes; manual checklist still to do

## What must be tested

Cypress (web):
- step 1 shows "Foto (niet verplicht)", "Kies uit galerij" and "Neem foto"
- a report without a photo can still be sent (already covered by `report-create.cy.ts`)

By hand on the Android emulator, because Cypress cannot drive the camera, the gallery or Android permissions:
- the items for F03 in [manual-android.md](manual-android.md)

## Tests that exist

- [x] shows the optional photo buttons in step 1
