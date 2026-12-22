# Tests F06: Settings screen

- **Feature:** [`.ADF/features/F06-settings.md`](../features/F06-settings.md)
- **Spec:** `cypress/e2e/settings.cy.ts`
- **Status:** Written, 11 tests pass

## What must be tested

- the tab "Instellingen" opens the settings screen with the user's email address
- the role badge shows "Bezoeker" for Marina, "Redder" for Jef and "Admin" for Rik (one test per role)
- an empty name shows "Vul je naam in."
- changing the name shows "Naam opgeslagen." and the new name is still there after a reload (then the name is put back)
- changing the town in settings shows the new town on the start screen (then it is put back to Koksijde)
- "Afmelden" in settings goes to the login screen
- the bottom menu no longer has "Afmelden"
- the theme is "Systeem" by default
- choosing "Donker" switches the colours right away and is still chosen after a reload; "Licht" switches back

## Test data

- Original names: Marina = "Marina", Jef = "Jef", Rik = "Rik". Tests that change a name or town put it back in the same test, and an `after` hook makes sure Marina is "Marina" in Koksijde again.
- `login.cy.ts` logs out via the settings screen since F06.

## Tests that exist

- [x] opens the settings screen from the bottom menu
- [x] shows the role Bezoeker for a bezoeker
- [x] shows the role Redder for a redder
- [x] shows the role Admin for an admin
- [x] shows a message for an empty name
- [x] saves a new name and keeps it after a reload
- [x] changes the town from settings
- [x] logs out from settings
- [x] no longer has "Afmelden" in the bottom menu
- [x] uses the system theme by default
- [x] switches to the dark theme and keeps it after a reload