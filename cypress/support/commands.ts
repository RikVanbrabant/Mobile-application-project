declare global {
  namespace Cypress {
    interface Chainable {
      /** Visits a page and waits until React has taken over the server-rendered HTML. */
      visitApp(path: string): Chainable<void>;
      /** Logs in through the login screen and waits for the start screen. */
      login(email: string, password?: string): Chainable<void>;
    }
  }
}

/** True when React has attached its event handlers to this DOM element. */
function isHydrated(element: HTMLElement): boolean {
  return Object.keys(element).some((key) => key.startsWith('__reactProps'));
}

Cypress.Commands.add('visitApp', (path: string) => {
  cy.visit(path);
  // Expo renders the page on the server first; inputs and buttons only work
  // after React "hydrates" it. Cypress retries this check until it passes.
  cy.get('[data-testid]').first().should(($element) => {
    expect(isHydrated($element[0]), 'page is hydrated').to.equal(true);
  });
});

Cypress.Commands.add('login', (email: string, password = 'wachtwoord123') => {
  // Start logged out, even when an earlier test or hook left a session behind
  cy.clearAllLocalStorage();
  cy.visitApp('/login');
  cy.get('[data-testid="email-input"]').type(email);
  cy.get('[data-testid="password-input"]').type(password, { log: false });
  cy.get('[data-testid="login-button"]').click();
  cy.location('pathname').should('eq', '/');
});

export {};