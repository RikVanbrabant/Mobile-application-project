# F02: Report a missing child (screens 2 and 3)

**Status:** In progress

Two short screens, so a panicking parent (persona Sofie) is never overwhelmed. Every field has example text (persona Karim). All roles can report.

## Start

- The button "Kind vermist melden" on the start screen opens step 1.

## Step 1 "Wie?" (`/melden`)

- Above the title: "Stap 1 van 2". Title: "Wie?".
- "Voornaam" (required), example "bv. Lotte".
- "Leeftijd" (required, number keyboard), example "bv. 6". A whole number from 0 to 17.
- "Geslacht" (optional): two buttons "Meisje" and "Jongen". Tapping the chosen one again clears the choice.
- "Kleding en uiterlijk" (required, several lines), example "bv. Geel badpak, blauwe pet, blond haar".
- Photo: see F03 (added to this screen later).
- Buttons: "Volgende" (checks the fields, then opens step 2) and "Annuleren" (back to the start screen; the entered data is cleared).

## Step 2 "Waar?" (`/melden/waar`)

- Above the title: "Stap 2 van 2". Title: "Waar?".
- "Kustgemeente": the user's own town by default. Tapping it opens the same list as F01 ("Kies je kustgemeente"). Choosing a town here does **not** change the user's own town.
- "Ter hoogte van" (required), example "bv. Redderspost 4, strandbar Zeezicht".
- "Laatst gezien": buttons "Net nu", "5 min", "15 min", "30 min", "1 uur geleden". "Net nu" is chosen by default.
- Buttons: "Melding versturen" (orange-red) and "Terug" (back to step 1; the entered data stays).

## Validation

Messages appear in Dutch, below the field:

| Field | Message |
| --- | --- |
| "Voornaam" empty | "Vul de voornaam in." |
| "Leeftijd" empty, not a whole number, or not 0–17 | "Vul een leeftijd tussen 0 en 17 in." |
| "Kleding en uiterlijk" empty | "Beschrijf kleding en uiterlijk." |
| "Ter hoogte van" empty | "Vul in waar je kind het laatst was." |

## After sending

- The report is stored with the logged-in user as reporter, status active, and "laatst gezien" = now minus the chosen minutes.
- The entered data is cleared and the parent goes straight to the report (`/melding/{id}`). Until F05 is built this shows screen 5; with F05 it becomes screen 4 "Melding actief".
- The report appears in the list of the chosen town, for everyone who chose that town.
- Sending failed: "Melding versturen mislukt. Probeer opnieuw." The entered data stays.

## Rules (enforced in the database)

- Only logged-in users can create a report.
- The reporter is always the logged-in user: nobody can create a report in someone else's name.
- A new report always starts as active.