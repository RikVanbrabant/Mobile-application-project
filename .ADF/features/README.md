# Features: what Strandmaatje does

Instructions for the AI. This folder is the single source of truth for *what* the app does. `.ADF/develop/` decides *how* it is built, and `.ADF/tests/` decides *how* it is tested.

## Rules for you

- Answer questions about features using only the files in this folder. If something is not described here, say so and ask Rik. Never invent behaviour.
- When Rik adds or changes a feature, update the feature file first, before any code is written.
- Keep the **Status** of every feature up to date: `Done`, `In progress` or `To do`.
- All texts in quotes are the exact Dutch texts the app shows.

## The app in one paragraph

Strandmaatje helps to find a missing child at the Belgian coast fast. A parent reports the child in under a minute. The report goes to everyone who chose the same coastal town. Beachgoers who see the child tap "Ik heb dit kind gezien", and lifeguards can tell the parent the child is safe at their post. When the child is found, the report and its photo disappear. Location works per town, never with live GPS.

The ten coastal towns, always in this order (west to east): De Panne, Koksijde, Nieuwpoort, Middelkerke, Oostende, Bredene, De Haan, Blankenberge, Brugge (Zeebrugge), Knokke-Heist.

## Roles and persons

There are three roles. The role is stored in the database (`profiles.role`) and only an administrator can change it. Every new account is a `bezoeker`.

| What | `bezoeker` | `redder` | `admin` |
| --- | --- | --- | --- |
| See active reports of own town | ✓ | ✓ | ✓ |
| Report a missing child (with optional photo) | ✓ | ✓ | ✓ |
| "Ik heb dit kind gezien" | ✓ | ✓ | ✓ |
| "Kind is bij onze redderspost" | – | ✓ | ✓ |
| Read reactions | own reactions + all reactions on own report | all reactions on reports in own town | all |
| Close a report ("Gevonden") | own report only | any report in own town | any report |
| Delete a report (abuse) | – | – | ✓ |

Besides the role, it matters **who you are for a report**:
- The **reporter** (the parent who created it) sees screen 4 "Melding actief".
- **Everyone else** sees screen 5 "Heb je dit kind gezien?".

Every rule above is enforced in the database (RLS), not only by hiding buttons.

Personas (details in `README.md`): Sofie (36, panicking mother, one hand free), Karim (42, tourist, Dutch is his second language), Mia (19, beachgoer who must recognise the child fast), Jef (24, lifeguard in Koksijde).

## Decisions

- Location is chosen per coastal town; there is no live GPS.
- Editing a report after sending it ("Aanpassen") is not part of the app (decided 2026-12-08).
- A lifeguard can only close reports in their own town (decided 2026-12-08).
- The native app is built for **Android only** (decided 2026-12-15).
- Native feature for assignment 2: **camera/photo upload** (F03).
- Push notifications are not part of the app (decided 2026-12-22): the required native feature is the camera/photo upload (F03), and the theme setting (F06) is a settings takeover.

## Features

One file per feature. Each file says what the user sees (exact Dutch texts), who may do what, and its status.

| Feature | Status |
| --- | --- |
| [F00: Account (login, signup, logout)](F00-account.md) | Done (1.0.0) |
| [F01: Town and reports per town (start screen)](F01-town-and-reports.md) | Done |
| [F02: Report a missing child (screens 2 and 3)](F02-report-missing-child.md) | Done |
| [F03: Photo of the child (native feature)](F03-photo.md) | Done |
| [F04: Reactions: "Ik heb dit kind gezien" and "Kind is bij onze redderspost" (screen 5)](F04-reactions.md) | Done |
| [F05: Active report and "Gevonden" (screen 4)](F05-active-report-and-found.md) | Done |
| [F06: Settings screen](F06-settings.md) | Done |