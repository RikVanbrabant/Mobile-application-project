# F02: Report a missing child (screens 2 and 3)

**Status:** To do

- Two short screens, so a panicking parent is never overwhelmed. Every field has example text (for Karim).
- **Step 1 "Wie?"** (`/melden`): first name (required), age 0–17 (required), gender "Meisje" / "Jongen" (optional), clothing and appearance (required, e.g. "Geel badpak, blauwe pet, blond haar"), optional photo (F03). Button "Volgende".
- **Step 2 "Waar?"** (`/melden/waar`): coastal town (default: the user's town, chosen with the same bottom list as F01), "Ter hoogte van" (required, e.g. "Redderspost 4, strandbar Zeezicht"), "Laatst gezien" chosen with buttons "Net nu", "5 min", "15 min", "30 min", "1 uur geleden". Buttons "Melding versturen" and "Terug".
- Validation messages (Dutch, below the field): "Vul de voornaam in.", "Vul een leeftijd tussen 0 en 17 in.", "Beschrijf kleding en uiterlijk.", "Vul in waar je kind het laatst was."
- After sending: the report is stored with the logged-in user as reporter, and the parent goes straight to screen 4 (F05).
- Sending failed: "Melding versturen mislukt. Probeer opnieuw." and the entered data stays.
- All roles can report.
