# Tests F03: Photo of the child (native feature)

- **Feature:** [`.ADF/features/F03-photo.md`](../features/F03-photo.md)
- **Spec:** manual checklist + `report-create.cy.ts`
- **Status:** To do

## What must be tested

- Camera, gallery and permissions are native: test them by hand with [manual-android.md](manual-android.md) (items 2–5).
- Cypress: a report without a photo still works (in `report-create.cy.ts`).
- Cypress: when a report has a photo, the list and screen 5 show it instead of the placeholder.
