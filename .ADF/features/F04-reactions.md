# F04: Reactions: "Ik heb dit kind gezien" and "Kind is bij onze redderspost" (screen 5)

**Status:** To do

- On screen 5, the orange-red button "Ik heb dit kind gezien" opens a short form "Waar en wanneer heb je het kind gezien?" (required, e.g. "Net aan de waterlijn bij strandbar Zeezicht") with "Versturen" and "Annuleren". Afterwards: "Bedankt! De ouder ziet je reactie."
- **Lifeguards and admins** additionally see the button "Kind is bij onze redderspost", with a field "Welke post?" (e.g. "Redderspost 4, Sint-Idesbald"). Bezoekers never see this button, and the database refuses it for them.
- A reaction stores: report, author, kind (`seen` or `at_post`), message or post name, time.
- Reactions are only possible on active reports.
- Lifeguards and admins see the list of reactions on screen 5 as well (the reporter sees them on screen 4).
