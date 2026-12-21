# Tests F04: Reactions: "Ik heb dit kind gezien" and "Kind is bij onze redderspost" (screen 5)

- **Feature:** [`.ADF/features/F04-reactions.md`](../features/F04-reactions.md)
- **Spec:** `cypress/e2e/sightings.cy.ts`
- **Status:** To do

## What must be tested

- bezoeker sends "gezien" and sees "Bedankt! …"
- bezoeker does **not** see "Kind is bij onze redderspost"
- redder **does** see it and can send it
- the reporter sees both reactions, the "at post" one as a green card
