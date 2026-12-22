# F06: Settings screen

**Status:** Done

Every user can see their account and change their name and coastal town. The role is shown, but can never be changed by the user.

## Bottom menu

- The bottom menu has three tabs: "Start", "Meldingen" and "Instellingen" (icon `settings-outline`).
- "Afmelden" is no longer in the bottom menu; it moves to this screen.

## Screen "Instellingen" (`/instellingen`)

- Title "Instellingen".
- **Account** (card): the email address, and the role as a badge: "Bezoeker", "Redder" or "Admin".
- **Naam** (card):
  - the field "Naam" with the current display name, and the button "Opslaan".
  - Empty: "Vul je naam in."
  - Saved: "Naam opgeslagen."
  - Failed: "Naam opslaan mislukt. Probeer opnieuw."
- **Kustgemeente** (card): the field "Kustgemeente" with the current town; tapping it opens the same list as F01 ("Kies je kustgemeente"). The choice is saved in the profile right away (same behaviour and error as on the start screen), and the start screen shows the new town.
- **Weergave** (card): "Thema" with three buttons "Systeem", "Licht" and "Donker", and below it the text "Systeem volgt de instelling van je toestel." The whole app switches colours right away. The choice is saved on the device (not in the profile) and is still there after closing the app. Default: "Systeem".
- **Afmelden**: logs out and returns to the login screen.

## Rules (enforced in the database)

- A user can only change their own profile, and only `display_name` and `municipality` (column grants from 1.0.0).
- Nobody can change their own role.