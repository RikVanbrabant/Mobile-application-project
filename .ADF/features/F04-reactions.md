# F04: Reactions: "Ik heb dit kind gezien" and "Kind is bij onze redderspost" (screen 5)

**Status:** Done

Beachgoers (persona Mia) let the parent know where they saw the child. Lifeguards (persona Jef) let the parent know the child is safe at their post.

## "Ik heb dit kind gezien" (everyone except the reporter)

- On screen 5, the orange-red button "Ik heb dit kind gezien" opens a short form directly below it:
  - "Waar en wanneer heb je het kind gezien?" (required, several lines), example "bv. Net aan de waterlijn bij strandbar Zeezicht".
  - Buttons "Versturen" (orange-red) and "Annuleren".
- Empty: "Beschrijf waar en wanneer je het kind zag."
- After sending: the form closes and "Bedankt! De ouder ziet je reactie." appears.
- Sending failed: "Reactie versturen mislukt. Probeer opnieuw." The text stays.

## "Kind is bij onze redderspost" (only `redder` and `admin`)

- Lifeguards and admins also see the button "Kind is bij onze redderspost". It opens a form:
  - "Welke post?" (required), example "bv. Redderspost 4, Sint-Idesbald".
  - Buttons "Versturen" (orange-red) and "Annuleren".
- Empty: "Vul de naam van je post in."
- After sending: the form closes and "Bedankt! De ouder ziet dat het kind bij jullie is." appears.
- A `bezoeker` never sees this button, and the database refuses it for them.
- Only one form is open at a time.

## The reactions list on screen 5

- Visible for: the reporter of the report, lifeguards of the report's town, and admins. Title "Reacties".
- An "at post" reaction is shown first, as a green card: "{naam van het kind} is veilig bij {post}", with the time and the lifeguard's name below it.
- Every "seen" reaction: the time (HH:MM), the author's name and the message, newest first.
- No reactions yet: "Nog geen reacties."
- A `bezoeker` who is not the reporter does not see the list.
- Until F05 is built, the reporter also sees screen 5 for their own report, with the list and **without** the reaction buttons. With F05 the reporter gets screen 4.

## Rules (enforced in the database)

- Only logged-in users can react, only on **active** reports, and always in their own name.
- A reaction stores: the report, the author, the author's name (taken from their profile, so nobody can fake it), the kind (`seen` or `at_post`), the message or the post name, and the time.
- `at_post` is only possible when the author's profile has the role `redder` or `admin`.
- Reading reactions: the author reads their own; the reporter reads all reactions on their report; a redder reads all reactions on reports in their own town; an admin reads all.