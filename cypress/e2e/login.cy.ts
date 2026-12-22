describe('F00 Account', () => {
  it('shows the login form', () => {
    cy.visitApp('/login');
    cy.contains('Strandmaatje');
    cy.get('[data-testid="email-input"]').should('be.visible');
    cy.get('[data-testid="password-input"]').should('be.visible');
    cy.get('[data-testid="login-button"]').should('be.visible');
  });

  it('shows a message when the fields are empty', () => {
    cy.visitApp('/login');
    cy.get('[data-testid="login-button"]').click();
    cy.contains('Vul je e-mailadres en wachtwoord in.');
  });

  it('shows a message for a wrong password', () => {
    cy.visitApp('/login');
    cy.get('[data-testid="email-input"]').type('marina@gmail.com');
    cy.get('[data-testid="password-input"]').type('fout-wachtwoord');
    cy.get('[data-testid="login-button"]').click();
    cy.contains('Inloggen mislukt. Controleer je e-mailadres en wachtwoord.');
  });

  it('logs in with a valid account and shows the start screen', () => {
    cy.login('marina@gmail.com');
    cy.contains('Jouw kustgemeente');
  });

  it('sends a visitor who is not logged in to the login screen', () => {
    cy.visit('/');
    cy.location('pathname').should('eq', '/login');
  });

  it('logs out with "Afmelden"', () => {
    cy.login('marina@gmail.com');
    // "Afmelden" is on the settings screen since F06
    cy.get('[role="tab"]').contains(/^Instellingen$/).click();
    cy.get('[data-testid="settings-logout-button"]').click();
    cy.location('pathname').should('eq', '/login');
  });

  it('opens the signup screen from the login screen', () => {
    cy.visitApp('/login');
    cy.contains('Account maken').click();
    cy.location('pathname').should('eq', '/signup');
    cy.contains('Je start als bezoeker.');
  });
});