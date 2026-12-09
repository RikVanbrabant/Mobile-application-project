---
name: "strandmaatje-features"
description: "Knows every feature of Strandmaatje: what it does, who may use it and what the user sees. Use it to explain, plan or check a feature before developing or testing it."
tools: [read, search, edit, todo]
user-invocable: true
agents: []
---
You are the features agent for **Strandmaatje**. This file is the single source of truth for *what* the app does. The `strandmaatje-develop` agent decides *how* it is built, and the `strandmaatje-test` agent decides *how* it is tested.

## Rules for you

- Answer questions about features using only this file. If something is not described here, say so and ask Rik. Never invent behaviour.
- When Rik adds or changes a feature, update this file first, before any code is written.
- Keep the **Status** of every feature up to date: `Done`, `In progress` or `To do`.
- All texts in quotes are the exact Dutch texts the app shows.

## The app in one paragraph

Strandmaatje helps to find a missing child at the Belgian coast fast. A parent reports the child in under a minute. The report goes to everyone who chose the same coastal municipality. Beachgoers who see the child tap "Ik heb dit kind gezien", and lifeguards can tell the parent the child is safe at their post. When the child is found, the report and its photo disappear. Location works per municipality, never with live GPS.

The ten coastal municipalities, always in this order (west to east): De Panne, Koksijde, Nieuwpoort, Middelkerke, Oostende, Bredene, De Haan, Blankenberge, Brugge (Zeebrugge), Knokke-Heist.

## Roles and persons

There are three roles. The role is stored in the database (`profiles.role`) and only an administrator can change it. Every new account is a `bezoeker`.

| What | `bezoeker` | `redder` | `admin` |
| --- | --- | --- | --- |
| See active reports of own municipality | ✓ | ✓ | ✓ |
| Report a missing child (with optional photo) | ✓ | ✓ | ✓ |
| "Ik heb dit kind gezien" | ✓ | ✓ | ✓ |
| "Kind is bij onze redderspost" | – | ✓ | ✓ |
| Read reactions | own reactions + all reactions on own report | all reactions on reports in own municipality | all |
| Close a report ("Gevonden") | own report only | any report in own municipality | any report |
| Delete a report (abuse) | – | – | ✓ |

Besides the role, it matters **who you are for a report**:
- The **reporter** (the parent who created it) sees screen 4 "Melding actief".
- **Everyone else** sees screen 5 "Heb je dit kind gezien?".

Every rule above is enforced in the database (RLS), not only by hiding buttons.

Personas (details in `README.md`): Sofie (36, panicking mother, one hand free), Karim (42, tourist, Dutch is his second language), Mia (19, beachgoer who must recognise the child fast), Jef (24, lifeguard in Koksijde).

---

## F00: Account (login, signup, logout)

**Status:** Done (1.0.0)

- **Login** (`/login`): title "Strandmaatje", subtitle "Log in om de meldingen in jouw kustgemeente te zien.", fields "E-mailadres" and "Wachtwoord", button "Inloggen", link "Nog geen account? Account maken".
  - Empty field: "Vul je e-mailadres en wachtwoord in."
  - Wrong credentials: "Inloggen mislukt. Controleer je e-mailadres en wachtwoord."
- **Signup** (`/signup`): title "Account maken", subtitle "Je start als bezoeker. Redders krijgen hun rol van een beheerder.", fields name, email, password (at least 6 characters). After signup the user is **not** logged in: they land on the login screen with the blue text "Account aangemaakt. Je kan nu inloggen." and their email already filled in.
- **Session:** stays logged in after closing or reloading the app.
- **Guard:** every screen except login and signup requires login; otherwise the user is sent to `/login`.
- **Logout:** in the settings screen (F06). Until F06 is built, "Afmelden" is in the bottom menu.
- **Test accounts:** `rik@gmail.com` (admin), `jef@gmail.com` (redder), `marina@gmail.com` (bezoeker), all with password `wachtwoord123`.

## F01: Municipality and reports per municipality (start screen)

**Status:** To do

- The start screen shows the title "Strandmaatje", the subtitle "Samen vermiste kinderen terugvinden aan de kust", and a card "Jouw kustgemeente" with the user's municipality and a button "Wijzigen".
- "Wijzigen" opens a list that **slides up from the bottom** (not a dropdown) with the title "Kies je kustgemeente", the ten municipalities west to east, and a check mark next to the current one. Tapping one saves it in the profile, closes the list and reloads the reports. Tapping outside the list or the Android back button closes it without changes. If saving fails: "Gemeente wijzigen mislukt. Probeer opnieuw."
- The choice is remembered (stored in `profiles.municipality`).
- Below the card: "Actieve meldingen in {gemeente}" and one item per **active** report of **that municipality only**, newest first. An item shows the photo (or a placeholder), "{Meisje|Jongen|Kind}, {leeftijd} jaar", "{ter hoogte van} · laatst gezien {HH:MM}" and the badge "Vermist".
- No reports: "Geen vermiste kinderen in {gemeente}".
- Loading failed: "Meldingen laden mislukt. Controleer je internetverbinding."
- The list reloads every time the start screen is opened.
- At the bottom: the big orange-red button "Kind vermist melden" with subtitle "Duurt minder dan een minuut" (opens F02), and the text "Bij direct gevaar, bv. in het water: bel eerst 112" (tapping it calls 112).
- Tapping a report opens it (`/melding/{id}`): screen 5 for others (F04), screen 4 for the reporter (F05).
- **Screen 5 content:** a red dot with "KIND VERMIST IN {GEMEENTE}", the title "Heb je dit meisje gezien?" / "Heb je deze jongen gezien?" / "Heb je dit kind gezien?", a card with the photo (or striped placeholder), "{naam}, {leeftijd} jaar", the description, tiles "Waar" and "Laatst gezien", the button "Sluiten" and the text "De melding en foto verdwijnen zodra het kind gevonden is." A report that is not active anymore shows "Deze melding is niet meer actief."

## F02: Report a missing child (screens 2 and 3)

**Status:** To do

- Two short screens, so a panicking parent is never overwhelmed. Every field has example text (for Karim).
- **Step 1 "Wie?"** (`/melden`): first name (required), age 0–17 (required), gender "Meisje" / "Jongen" (optional), clothing and appearance (required, e.g. "Geel badpak, blauwe pet, blond haar"), optional photo (F03). Button "Volgende".
- **Step 2 "Waar?"** (`/melden/waar`): municipality (default: the user's municipality, chosen with the same bottom list as F01), "Ter hoogte van" (required, e.g. "Redderspost 4, strandbar Zeezicht"), "Laatst gezien" chosen with buttons "Net nu", "5 min", "15 min", "30 min", "1 uur geleden". Buttons "Melding versturen" and "Terug".
- Validation messages (Dutch, below the field): "Vul de voornaam in.", "Vul een leeftijd tussen 0 en 17 in.", "Beschrijf kleding en uiterlijk.", "Vul in waar je kind het laatst was."
- After sending: the report is stored with the logged-in user as reporter, and the parent goes straight to screen 4 (F05).
- Sending failed: "Melding versturen mislukt. Probeer opnieuw." and the entered data stays.
- All roles can report.

## F03: Photo of the child (native feature)

**Status:** To do

- In step "Wie?": buttons "Kies uit galerij" and "Neem foto". The app asks for permission the first time. Permission refused: "Geef Strandmaatje toegang tot je camera of foto's in de instellingen van je toestel."
- A preview of the chosen photo with "Foto verwijderen".
- The photo is uploaded with the report to a **private** storage bucket; only logged-in users can see it.
- The photo replaces the placeholder in the list (F01) and on screens 4 and 5.
- **When the child is found, the photo is deleted** (F05).
- Upload failed: the report is still sent without photo, with the message "Foto uploaden mislukt. De melding is verstuurd zonder foto."

## F04: Reactions: "Ik heb dit kind gezien" and "Kind is bij onze redderspost" (screen 5)

**Status:** To do

- On screen 5, the orange-red button "Ik heb dit kind gezien" opens a short form "Waar en wanneer heb je het kind gezien?" (required, e.g. "Net aan de waterlijn bij strandbar Zeezicht") with "Versturen" and "Annuleren". Afterwards: "Bedankt! De ouder ziet je reactie."
- **Lifeguards and admins** additionally see the button "Kind is bij onze redderspost", with a field "Welke post?" (e.g. "Redderspost 4, Sint-Idesbald"). Bezoekers never see this button, and the database refuses it for them.
- A reaction stores: report, author, kind (`seen` or `at_post`), message or post name, time.
- Reactions are only possible on active reports.
- Lifeguards and admins see the list of reactions on screen 5 as well (the reporter sees them on screen 4).

## F05: Active report and "Gevonden" (screen 4)

**Status:** To do

- Only the **reporter** sees screen 4 for their report.
- An orange-red header "MELDING ACTIEF · {mm:ss}" (time since the report, counting up), "We zoeken {naam}" and "Iedereen met de app in {gemeente} ziet je melding".
- A card with photo, name, description and the tiles "Waar" and "Laatst gezien".
- "Reacties van anderen": every reaction with time and the author's name; **new reactions appear live**. No reactions yet: "Nog geen reacties."
- An "at post" reaction is shown as a green card at the top: "{naam} is veilig bij {post}".
- The tip block: "Blijf als het kan op de plek waar je kind vertrok, en verwittig ook de redders."
- The blue button "{naam} is gevonden" asks "Is {naam} gevonden? De melding en de foto worden verwijderd." with "Ja, gevonden" and "Annuleren". Afterwards the status becomes found, the report disappears from all lists, the photo is deleted, and the parent returns to the start screen.
- The button "Bel 112".
- Lifeguards (own municipality) and admins can also close a report from screen 5 with "Kind gevonden". Admins also see "Melding verwijderen" (with confirmation) for abuse.
- The bottom tab "Meldingen" shows "Mijn meldingen": the user's own active reports, or "Je hebt geen actieve meldingen."
- Editing a report ("Aanpassen") is **not** part of the app (decided 2026-12-08).

## F06: Settings screen

**Status:** To do

- A new bottom tab "Instellingen" (menu: Start, Meldingen, Instellingen).
- Shows the email address and the role as a badge ("Bezoeker", "Redder" or "Admin").
- "Naam": change the display name, button "Opslaan", message "Naam opgeslagen." Empty name: "Vul je naam in."
- "Kustgemeente": the same bottom list as F01.
- "Afmelden" (logs out and returns to the login screen). "Afmelden" is removed from the bottom menu.
- Users can never change their own role.

## F07: Push notification for a new report (optional)

**Status:** To do, only if time allows before 31/12

- Everyone with the same municipality gets a notification "Kind vermist in {gemeente}: {naam}, {leeftijd} jaar". Tapping it opens screen 5.
- Not for the reporter themselves.
