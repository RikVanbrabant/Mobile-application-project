# F05: Active report and "Gevonden" (screen 4)

**Status:** Done

The parent who reported (persona Sofie) follows the search on one screen and closes the report when the child is found. Lifeguards and admins can close reports too.

## Screen 4 "Melding actief" (only the reporter, on `/melding/{id}`)

- An orange-red header with white text:
  - "MELDING ACTIEF · {tijd}": the time since the report was made, counting up every second (`mm:ss`, from one hour on `u:mm:ss`).
  - "We zoeken {naam}" (large).
  - "Iedereen met de app in {gemeente} ziet je melding".
- The card with photo, name, description, "Waar" and "Laatst gezien" (same card as screen 5).
- "Reacties van anderen": the reactions list from F04 (green cards for "veilig bij de post" first). **New reactions appear live**, without reloading. No reactions: "Nog geen reacties."
- The tip block (light blue): "Blijf als het kan op de plek waar je kind vertrok, en verwittig ook de redders."
- The blue button "{naam} is gevonden".
- The button "Bel 112" (calls 112).
- Editing a report ("Aanpassen") is **not** part of the app (decided 2026-12-08).

## Closing a report ("Gevonden")

- Tapping "{naam} is gevonden" shows a confirmation directly on the screen: "Is {naam} gevonden? De melding en de foto worden verwijderd." with "Ja, gevonden" and "Annuleren".
- After "Ja, gevonden": the photo is deleted from storage, the status becomes found, the report disappears from all lists, and the user returns to the start screen.
- Failed: "Afsluiten mislukt. Probeer opnieuw."

## Lifeguards and admins on screen 5

- A `redder` whose own town is the report's town, and every `admin`, see on screen 5 the button "Kind gevonden", with the same confirmation and result.
- Only an `admin` also sees "Melding verwijderen" (for abuse). Confirmation: "Melding verwijderen? Dit kan niet ongedaan gemaakt worden." with "Ja, verwijderen" and "Annuleren". The report, its reactions and its photo are deleted. Failed: "Verwijderen mislukt. Probeer opnieuw."
- A `bezoeker` never sees these buttons on someone else's report.

## Tab "Meldingen" → "Mijn meldingen" (`/mijn-meldingen`)

- Title "Mijn meldingen". The user's own **active** reports (same list items as the start screen), newest first. Tapping one opens screen 4.
- None: "Je hebt geen actieve meldingen."
- The old static screen with fixed data (`melding.tsx`) is removed.

## Rules (enforced in the database)

- Closing (status → found) is allowed for: the reporter, a `redder` of the report's town, and an `admin`. Only `status` and `photo_path` can be changed; nothing else of a report.
- Deleting a report is only allowed for an `admin`. Its reactions are deleted with it.
- A photo can be deleted by the uploader, a `redder` or an `admin`.