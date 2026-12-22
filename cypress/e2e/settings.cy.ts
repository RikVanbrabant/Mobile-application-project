/**
 * Clicks a tab of the bottom menu. Only within the tabs: a screen visited before stays hidden in the page
 * on the web, so its title "Instellingen" would otherwise be found first.
 */
function clickTab(label: string) {
  cy.get('[role="tab"]').contains(new RegExp(`^${label}$`)).click();
}

/** Opens the settings screen with the tab "Instellingen" in the bottom menu. */
function openSettings() {
  clickTab('Instellingen');
  cy.location('pathname').should('eq', '/instellingen');
}

/** Chooses a town on the settings screen and waits until the sheet is closed. */
function chooseTown(slug: string, name: string) {
  cy.get('[data-testid="settings-town-field"]').click();
  cy.get(`[data-testid="town-option-${slug}"]`).click();
  // While the sheet closes it still holds the keyboard focus on the web
  cy.contains('Kies je kustgemeente').should('not.exist');
  cy.get('[data-testid="settings-town-field"]').should('contain', name);
}

/** Saves this name on the settings screen. */
function saveName(name: string) {
  cy.get('[data-testid="settings-name-input"]').clear().type(name);
  cy.get('[data-testid="settings-name-save-button"]').click();
  cy.contains('Naam opgeslagen.');
}

describe('F06 Settings screen', () => {
  // Make sure Marina ends with her original name and town, even when a test failed halfway
  after(() => {
    cy.login('marina@gmail.com');
    openSettings();
    saveName('Marina');
    chooseTown('koksijde', 'Koksijde');
  });

  it('opens the settings screen from the bottom menu', () => {
    cy.login('marina@gmail.com');
    openSettings();
    // The tab has the same text, so also check the account card
    cy.contains(/^Instellingen$/);
    cy.contains(/^Account$/);
    cy.contains('marina@gmail.com');
  });

  it('shows the role Bezoeker for a bezoeker', () => {
    cy.login('marina@gmail.com');
    openSettings();
    cy.get('[data-testid="settings-role-badge"]').should('contain', 'Bezoeker');
  });

  it('shows the role Redder for a redder', () => {
    cy.login('jef@gmail.com');
    openSettings();
    cy.get('[data-testid="settings-role-badge"]').should('contain', 'Redder');
  });

  it('shows the role Admin for an admin', () => {
    cy.login('rik@gmail.com');
    openSettings();
    cy.get('[data-testid="settings-role-badge"]').should('contain', 'Admin');
  });

  it('shows a message for an empty name', () => {
    cy.login('marina@gmail.com');
    openSettings();
    cy.get('[data-testid="settings-name-input"]').clear();
    cy.get('[data-testid="settings-name-save-button"]').click();
    cy.contains('Vul je naam in.');
  });

  it('saves a new name and keeps it after a reload', () => {
    cy.login('marina@gmail.com');
    openSettings();
    saveName('Marina Test');

    cy.reload();
    cy.get('[data-testid="settings-name-input"]').should('have.value', 'Marina Test');

    // Put the original name back
    saveName('Marina');
  });

  it('changes the town from settings', () => {
    cy.login('marina@gmail.com');
    openSettings();
    chooseTown('oostende', 'Oostende');
    clickTab('Start');
    cy.contains('Actieve meldingen in Oostende');

    // Put Koksijde back
    openSettings();
    chooseTown('koksijde', 'Koksijde');
    clickTab('Start');
    cy.contains('Actieve meldingen in Koksijde');
  });

  it('logs out from settings', () => {
    cy.login('marina@gmail.com');
    openSettings();
    cy.get('[data-testid="settings-logout-button"]').click();
    cy.location('pathname').should('eq', '/login');
  });

  it('no longer has "Afmelden" in the bottom menu', () => {
    cy.login('marina@gmail.com');
    cy.contains('Jouw kustgemeente');
    cy.contains('Afmelden').should('not.exist');
  });

  it('uses the system theme by default', () => {
    cy.login('marina@gmail.com');
    openSettings();
    cy.get('[data-testid="settings-theme-system"]').should('have.attr', 'aria-checked', 'true');
  });

  it('switches to the dark theme and keeps it after a reload', () => {
    cy.login('marina@gmail.com');
    openSettings();
    cy.get('[data-testid="settings-theme-dark"]').click();
    // Dark ink
    cy.get('[data-testid="settings-name-input"]').should('have.css', 'color', 'rgb(241, 236, 226)');

    cy.reload();
    cy.get('[data-testid="settings-theme-dark"]').should('have.attr', 'aria-checked', 'true');

    // Back to light: light ink (cy.login clears the stored choice for the next tests anyway)
    cy.get('[data-testid="settings-theme-light"]').click();
    cy.get('[data-testid="settings-name-input"]').should('have.css', 'color', 'rgb(21, 37, 58)');
  });
});
