describe('F01 Town and reports', () => {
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
});