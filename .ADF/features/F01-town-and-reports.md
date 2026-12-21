# F01: Town and reports per town (start screen)

**Status:** Done (choosing a town, the list per town and screen 5 work; reloading on a report and the "niet meer actief" message are still to do)

- The start screen shows the title "Strandmaatje", the subtitle "Samen vermiste kinderen terugvinden aan de kust", and a card "Jouw kustgemeente" with the user's town and a button "Wijzigen".
- "Wijzigen" opens a list that **slides up from the bottom** (not a dropdown) with the title "Kies je kustgemeente", the ten towns west to east, and a check mark next to the current one. Tapping one saves it in the profile, closes the list and reloads the reports. Tapping outside the list or the Android back button closes it without changes. If saving fails: "Gemeente wijzigen mislukt. Probeer opnieuw."
- The choice is remembered (stored in the database column `profiles.municipality`; in the code this is the type `Town`).
- Below the card: "Actieve meldingen in {gemeente}" and one item per **active** report of **that town only**, newest first. An item shows the photo (or a placeholder), "{Meisje|Jongen|Kind}, {leeftijd} jaar", "{ter hoogte van} · laatst gezien {HH:MM}" and the badge "Vermist".
- No reports: "Geen vermiste kinderen in {gemeente}".
- Loading failed: "Meldingen laden mislukt. Controleer je internetverbinding."
- The list reloads every time the start screen is opened.
- At the bottom: the big orange-red button "Kind vermist melden" with subtitle "Duurt minder dan een minuut" (opens F02), and the text "Bij direct gevaar, bv. in het water: bel eerst 112" (tapping it calls 112).
- Tapping a report opens it (`/melding/{id}`): screen 5 for others (F04), screen 4 for the reporter (F05).
- **Screen 5 content:** a red dot with "KIND VERMIST IN {GEMEENTE}", the title "Heb je dit meisje gezien?" / "Heb je deze jongen gezien?" / "Heb je dit kind gezien?", a card with the photo (or striped placeholder), "{naam}, {leeftijd} jaar", the description, tiles "Waar" and "Laatst gezien", the button "Sluiten" and the text "De melding en foto verdwijnen zodra het kind gevonden is." A report that is not active anymore (or does not exist) shows "Deze melding is niet meer actief." with "Sluiten". Reloading the page on a report keeps the report open.
