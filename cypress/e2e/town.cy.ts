/** Puts Marina back in Koksijde (where Lotte's report is). */
function resetMarinaToKoksijde() {
  cy.login('marina@gmail.com');
  cy.get('[data-testid="town-change-button"]').click();
  cy.get('[data-testid="town-option-koksijde"]').click();
  cy.contains('Actieve meldingen in Koksijde');
}

describe('F01 Town and reports', () => {
  // Make sure every run starts and ends with Marina in Koksijde
  before(resetMarinaToKoksijde);
  after(resetMarinaToKoksijde);

  beforeEach(() => {
    cy.login('marina@gmail.com');
  });

  it('shows the town of the user', () => {
    cy.contains('Jouw kustgemeente');
    cy.contains('Actieve meldingen in Koksijde');
  });

  it('shows the active reports of that town', () => {
    cy.contains('Meisje, 6 jaar');
    cy.contains('Sint-Idesbald, redderspost 4 · laatst gezien');
    cy.contains('Vermist');
  });

  it('opens a report from the list, shows its details and keeps it open after a reload', () => {
    cy.contains('Meisje, 6 jaar').click();
    cy.contains('KIND VERMIST IN KOKSIJDE');
    cy.contains('Heb je dit meisje gezien?');
    cy.contains('Lotte, 6 jaar');
    cy.contains('Sint-Idesbald, redderspost 4');

    cy.reload();
    cy.contains('Lotte, 6 jaar');
    cy.location('pathname').should('include', '/melding/');

    cy.get('[data-testid="report-close-button"]').click();
    cy.location('pathname').should('eq', '/');
  });

  it('shows a message for a report that is not active', () => {
    cy.visitApp('/melding/00000000-0000-0000-0000-000000000000');
    cy.contains('Deze melding is niet meer actief.');
    cy.get('[data-testid="report-close-button"]').click();
    cy.location('pathname').should('eq', '/');
  });

  it('opens a list with the ten towns from west to east, with the current one marked', () => {
    cy.get('[data-testid="town-change-button"]').click();
    cy.contains('Kies je kustgemeente');
    cy.get('[data-testid^="town-option-"]').should('have.length', 10);
    cy.get('[data-testid^="town-option-"]').first().should('contain', 'De Panne');
    cy.get('[data-testid^="town-option-"]').last().should('contain', 'Knokke-Heist');
    cy.get('[data-testid="town-option-koksijde"]').should('have.attr', 'aria-checked', 'true');
  });

  it('closes the list without changes when tapping outside it', () => {
    cy.get('[data-testid="town-change-button"]').click();
    cy.get('[data-testid="town-sheet-backdrop"]').click();
    cy.contains('Kies je kustgemeente').should('not.exist');
    cy.contains('Actieve meldingen in Koksijde');
  });

  it('changes the town, shows only its reports and remembers it after a reload', () => {
    cy.get('[data-testid="town-change-button"]').click();
    cy.get('[data-testid="town-option-oostende"]').click();
    cy.contains('Actieve meldingen in Oostende');
    cy.contains('Geen vermiste kinderen in Oostende');
    cy.contains('Meisje, 6 jaar').should('not.exist');

    cy.reload();
    cy.contains('Actieve meldingen in Oostende');

    // Back to Koksijde, so the next tests start from the same situation
    cy.get('[data-testid="town-change-button"]').click();
    cy.get('[data-testid="town-option-koksijde"]').click();
    cy.contains('Actieve meldingen in Koksijde');
  });
});