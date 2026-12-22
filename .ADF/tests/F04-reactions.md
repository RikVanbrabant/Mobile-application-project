# Tests F04: Reactions

- **Feature:** [`.ADF/features/F04-reactions.md`](../features/F04-reactions.md)
- **Spec:** `cypress/e2e/sightings.cy.ts`
- **Status:** Written, 7 tests pass

## What must be tested

Roles and persons, each in its own test:
- a `bezoeker` (Marina) sees "Ik heb dit kind gezien" and does **not** see "Kind is bij onze redderspost"
- an empty "seen" reaction shows "Beschrijf waar en wanneer je het kind zag."
- a `bezoeker` sends a "seen" reaction and sees "Bedankt! De ouder ziet je reactie."
- a `bezoeker` who is not the reporter does not see the reactions list
- a `redder` (Jef) sees "Kind is bij onze redderspost"; an empty post shows "Vul de naam van je post in."
- a `redder` sends "at post" and sees "Bedankt! De ouder ziet dat het kind bij jullie is."
- the reporter (Rik) sees "Reacties" with the green card "{naam} is veilig bij {post}" and the "seen" message, and does not see the reaction buttons

## Test data

- One report is created in `before` by Rik (admin) in **De Panne**, with the name `Testkind <timestamp>`; its path (`/melding/<id>`) is kept in a variable and opened with `cy.visitApp`.
- All users stay in Koksijde: reacting does not require being in the report's town.
- Test reports and reactions stay in the database until F05 can close reports.

## Tests that exist

- [x] shows a bezoeker "Ik heb dit kind gezien" but not the lifeguard button
- [x] shows a message when a bezoeker sends an empty reaction
- [x] lets a bezoeker send a seen reaction
- [x] does not show the reactions list to a bezoeker who is not the reporter
- [x] shows a redder the lifeguard button and a message for an empty post
- [x] lets a redder report that the child is at the post
- [x] shows the reporter both reactions and no reaction buttons