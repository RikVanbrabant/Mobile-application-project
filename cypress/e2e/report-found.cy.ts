type TownSlug = 'de-panne' | 'koksijde';

const TOWN_NAMES: Record<TownSlug, string> = { 'de-panne': 'De Panne', koksijde: 'Koksijde' };

/** Logs in as this user and puts their town back to Koksijde (where the other specs expect them). */
function resetTownToKoksijde(email: string) {
  cy.login(email);
  cy.get('[data-testid="town-change-button"]').click();
  cy.get('[data-testid="town-option-koksijde"]').click();
  // Wait until the sheet is gone: while it closes it still holds the keyboard focus on the web,
  // and the before hook types a report right after this
  cy.contains('Kies je kustgemeente').should('not.exist');
  cy.contains('Actieve meldingen in Koksijde');
}

/**
 * Creates a complete report from the start screen (girl of 6) and ends on its page.
 * The name is also put in the location, because list items show the location but not the name:
 * that way the tests can find (or miss) this exact report in a list.
 */
function createReport(name: string, townSlug: TownSlug) {
  cy.get('[data-testid="report-start-button"]').click();
  cy.get('[data-testid="report-name-input"]').type(name);
  cy.get('[data-testid="report-age-input"]').type('6');
  cy.get('[data-testid="report-gender-meisje"]').click();
  cy.get('[data-testid="report-description-input"]').type('Geel badpak, blauwe pet');
  cy.get('[data-testid="report-next-button"]').click();
  cy.get('[data-testid="report-town-field"]').click();
  cy.get(`[data-testid="town-option-${townSlug}"]`).click();
  // Wait until the sheet is gone: while it closes it still holds the keyboard focus on the web
  cy.contains('Kies je kustgemeente').should('not.exist');
  cy.get('[data-testid="report-town-field"]').should('contain', TOWN_NAMES[townSlug]);
  cy.get('[data-testid="report-location-input"]').type(`Redderspost 1, ${name}`);
  cy.get('[data-testid="report-last-seen-15"]').click();
  cy.get('[data-testid="report-send-button"]').click();
  cy.location('pathname').should('include', '/melding/');
}

/**
 * Opens "Mijn meldingen" with the tab "Meldingen" and waits until the list is loaded (an item or the empty text).
 * Through the tab, because that page has no testID for cy.visitApp to wait on.
 */
function openMyReports() {
  cy.visitApp('/');
  cy.contains(/^Meldingen$/).click();
  cy.location('pathname').should('eq', '/mijn-meldingen');
  cy.contains('Mijn meldingen');
  cy.contains(/Je hebt geen actieve meldingen\.|laatst gezien/);
}

describe('F05 Active report and "Gevonden"', () => {
  // Marina's report in De Panne, used by the first tests (/melding/<id>)
  let path = '';
  const name = `Testkind ${Date.now()}`;
  // Report of test 7, deleted by the admin in test 8
  let otherPath = '';

  // Make sure every run starts and ends with all test users in Koksijde
  before(() => {
    resetTownToKoksijde('rik@gmail.com');
    resetTownToKoksijde('jef@gmail.com');
    resetTownToKoksijde('marina@gmail.com');
    createReport(name, 'de-panne');
    cy.location('pathname').then((reportPath) => {
      path = reportPath;
    });
  });

  after(() => {
    // Close Marina's report again, so it does not stay active
    cy.login('marina@gmail.com');
    cy.visitApp(path);
    cy.get('[data-testid="report-found-button"]').click();
    cy.get('[data-testid="confirm-yes-button"]').click();
    cy.location('pathname').should('eq', '/');

    resetTownToKoksijde('rik@gmail.com');
    resetTownToKoksijde('jef@gmail.com');
    resetTownToKoksijde('marina@gmail.com');
  });

  it('shows the reporter screen 4', () => {
    cy.login('marina@gmail.com');
    cy.visitApp(path);
    cy.contains('MELDING ACTIEF');
    cy.contains(`We zoeken ${name}`);
    cy.contains('Blijf als het kan op de plek waar je kind vertrok, en verwittig ook de redders.');
    cy.get('[data-testid="report-found-button"]').should('contain', `${name} is gevonden`);
    cy.get('[data-testid="report-call-button"]').should('contain', 'Bel 112');
  });

  it('shows another user screen 5 without closing rights', () => {
    // Jef is a redder, but of Koksijde, and the report is in De Panne
    cy.login('jef@gmail.com');
    cy.visitApp(path);
    cy.contains('Heb je dit meisje gezien?');
    cy.contains('MELDING ACTIEF').should('not.exist');
    cy.get('[data-testid="report-found-button"]').should('not.exist');
    cy.get('[data-testid="report-delete-button"]').should('not.exist');
  });

  it('shows the reporter a reaction under "Reacties van anderen"', () => {
    cy.login('jef@gmail.com');
    cy.visitApp(path);
    cy.get('[data-testid="sighting-at-post-button"]').click();
    cy.get('[data-testid="sighting-post-input"]').type('Redderspost 3, testpost');
    cy.get('[data-testid="sighting-send-button"]').click();
    cy.contains('Bedankt! De ouder ziet dat het kind bij jullie is.');

    cy.login('marina@gmail.com');
    cy.visitApp(path);
    cy.contains('Reacties van anderen');
    cy.get('[data-testid="sighting-at-post"]').should('contain', 'is veilig bij Redderspost 3, testpost');
  });

  it('lists only the own reports in "Mijn meldingen"', () => {
    cy.login('marina@gmail.com');
    openMyReports();
    cy.contains(name).click();
    // Tapping the report opens screen 4
    cy.contains(`We zoeken ${name}`);

    cy.login('jef@gmail.com');
    openMyReports();
    cy.contains(name).should('not.exist');
  });

  it('lets the reporter close the report after confirming', () => {
    const closedName = `Testkind ${Date.now()}`;
    let closedPath = '';
    cy.login('marina@gmail.com');
    createReport(closedName, 'de-panne');
    // A variable, not an alias: an alias of cy.location() is read again later and would give the new path
    cy.location('pathname').then((reportPath) => {
      closedPath = reportPath;
    });

    // "Annuleren" keeps the report
    cy.get('[data-testid="report-found-button"]').click();
    cy.get('[data-testid="confirm-cancel-button"]').click();
    cy.location('pathname').should('include', '/melding/');
    cy.contains('MELDING ACTIEF');

    cy.get('[data-testid="report-found-button"]').click();
    cy.contains(`Is ${closedName} gevonden?`);
    cy.get('[data-testid="confirm-yes-button"]').click();
    cy.location('pathname').should('eq', '/');

    openMyReports();
    cy.contains(closedName).should('not.exist');

    cy.then(() => cy.visitApp(closedPath));
    cy.contains('Deze melding is niet meer actief.');
  });

  it('lets a redder of the report town close it', () => {
    const koksijdeName = `Testkind ${Date.now()}`;
    let koksijdePath = '';
    cy.login('marina@gmail.com');
    createReport(koksijdeName, 'koksijde');
    cy.location('pathname').then((reportPath) => {
      koksijdePath = reportPath;
    });

    cy.login('jef@gmail.com');
    // Jef's start screen (Koksijde) shows the report before it is closed
    cy.contains(koksijdeName);
    cy.then(() => cy.visitApp(koksijdePath));
    cy.get('[data-testid="report-found-button"]').should('contain', 'Kind gevonden').click();
    // A redder may close, but never delete
    cy.get('[data-testid="report-delete-button"]').should('not.exist');

    // The start screen reloads the reports of Koksijde after closing: the closed one is not among them
    cy.intercept({ method: 'GET', url: '**/rest/v1/reports*', query: { municipality: 'eq.Koksijde' } }).as(
      'koksijdeReports',
    );
    cy.get('[data-testid="confirm-yes-button"]').click();
    cy.location('pathname').should('eq', '/');
    cy.wait('@koksijdeReports').then((interception) => {
      expect(JSON.stringify(interception.response?.body)).not.to.include(koksijdeName);
    });
    cy.contains('Actieve meldingen in Koksijde');
    cy.contains(koksijdeName).should('not.exist');
  });

  it("does not let a bezoeker close or delete someone else's report", () => {
    // Jef reports this one: the admin must not be the reporter, or he would get screen 4 in the next test
    cy.login('jef@gmail.com');
    createReport(`Testkind ${Date.now()}`, 'de-panne');
    cy.location('pathname').then((reportPath) => {
      otherPath = reportPath;
    });

    cy.login('marina@gmail.com');
    cy.then(() => cy.visitApp(otherPath));
    cy.contains('Heb je dit meisje gezien?');
    cy.get('[data-testid="report-found-button"]').should('not.exist');
    cy.get('[data-testid="report-delete-button"]').should('not.exist');
  });

  it('lets only the admin delete a report', () => {
    // A redder who is not the reporter never sees "Melding verwijderen"
    cy.login('jef@gmail.com');
    cy.visitApp(path);
    cy.contains('Heb je dit meisje gezien?');
    cy.get('[data-testid="report-delete-button"]').should('not.exist');

    cy.login('rik@gmail.com');
    cy.visitApp(otherPath);
    cy.get('[data-testid="report-delete-button"]').should('contain', 'Melding verwijderen').click();
    cy.contains('Melding verwijderen? Dit kan niet ongedaan gemaakt worden.');
    cy.get('[data-testid="confirm-yes-button"]').click();
    cy.location('pathname').should('eq', '/');

    cy.visitApp(otherPath);
    cy.contains('Deze melding is niet meer actief.');
  });
});
