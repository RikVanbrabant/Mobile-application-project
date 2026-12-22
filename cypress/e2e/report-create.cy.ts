/** Logs in as this user and puts their town back to Koksijde (where the F01 tests expect them). */
function resetTownToKoksijde(email: string) {
  cy.login(email);
  cy.get('[data-testid="town-change-button"]').click();
  cy.get('[data-testid="town-option-koksijde"]').click();
  cy.contains('Actieve meldingen in Koksijde');
}

/** Opens step 1 from the start screen and fills in every field (girl of 6). */
function fillStepOne(name: string) {
  cy.get('[data-testid="report-start-button"]').click();
  cy.get('[data-testid="report-name-input"]').type(name);
  cy.get('[data-testid="report-age-input"]').type('6');
  cy.get('[data-testid="report-gender-meisje"]').click();
  cy.get('[data-testid="report-description-input"]').type('Geel badpak, blauwe pet');
}

/** Creates a complete report in De Panne (never Koksijde or Oostende, so F01 is not disturbed). */
function createReportInDePanne(name: string) {
  fillStepOne(name);
  cy.get('[data-testid="report-next-button"]').click();
  cy.get('[data-testid="report-town-field"]').click();
  cy.get('[data-testid="town-option-de-panne"]').click();
  // Wait until the sheet is gone: while it closes it still holds the keyboard focus on the web
  cy.contains('Kies je kustgemeente').should('not.exist');
  cy.get('[data-testid="report-town-field"]').should('contain', 'De Panne');
  cy.get('[data-testid="report-location-input"]').type('Redderspost 1, testpost');
  cy.get('[data-testid="report-last-seen-15"]').click();
  cy.get('[data-testid="report-send-button"]').click();
  cy.location('pathname').should('include', '/melding/');
}

describe('F02 Report a missing child', () => {
  // Make sure every run starts and ends with both test users in Koksijde
  before(() => {
    resetTownToKoksijde('marina@gmail.com');
    resetTownToKoksijde('jef@gmail.com');
  });
  after(() => {
    resetTownToKoksijde('marina@gmail.com');
    resetTownToKoksijde('jef@gmail.com');
  });

  beforeEach(() => {
    cy.login('marina@gmail.com');
  });

  it('opens step 1 from the start screen', () => {
    cy.get('[data-testid="report-start-button"]').click();
    cy.contains('Stap 1 van 2');
    cy.contains('Wie?');
  });

  it('shows the three messages when step 1 is empty', () => {
    cy.get('[data-testid="report-start-button"]').click();
    cy.get('[data-testid="report-next-button"]').click();
    cy.contains('Vul de voornaam in.');
    cy.contains('Vul een leeftijd tussen 0 en 17 in.');
    cy.contains('Beschrijf kleding en uiterlijk.');
  });

  it('rejects an age outside 0 to 17', () => {
    cy.get('[data-testid="report-start-button"]').click();
    cy.get('[data-testid="report-name-input"]').type('Lotte');
    cy.get('[data-testid="report-description-input"]').type('Geel badpak, blauwe pet');

    cy.get('[data-testid="report-age-input"]').type('18');
    cy.get('[data-testid="report-next-button"]').click();
    cy.contains('Vul een leeftijd tussen 0 en 17 in.');

    cy.get('[data-testid="report-age-input"]').clear().type('abc');
    cy.get('[data-testid="report-next-button"]').click();
    cy.contains('Vul een leeftijd tussen 0 en 17 in.');
  });

  it('clears the fields when cancelling', () => {
    fillStepOne(`Testkind ${Date.now()}`);
    cy.get('[data-testid="report-cancel-button"]').click();
    cy.location('pathname').should('eq', '/');

    cy.get('[data-testid="report-start-button"]').click();
    cy.get('[data-testid="report-name-input"]').should('have.value', '');
    cy.get('[data-testid="report-description-input"]').should('have.value', '');
  });

  it("shows the user's own town in step 2", () => {
    fillStepOne(`Testkind ${Date.now()}`);
    cy.get('[data-testid="report-next-button"]').click();
    cy.contains('Stap 2 van 2');
    cy.contains('Waar?');
    cy.get('[data-testid="report-town-field"]').should('contain', 'Koksijde');
  });

  it('keeps the data when going back', () => {
    const name = `Testkind ${Date.now()}`;
    fillStepOne(name);
    cy.get('[data-testid="report-next-button"]').click();
    cy.get('[data-testid="report-back-button"]').click();
    cy.get('[data-testid="report-name-input"]').should('have.value', name);
  });

  it('requires the location', () => {
    fillStepOne(`Testkind ${Date.now()}`);
    cy.get('[data-testid="report-next-button"]').click();
    cy.get('[data-testid="report-send-button"]').click();
    cy.contains('Vul in waar je kind het laatst was.');
  });

  it('sends a complete report and opens it', () => {
    const name = `Testkind ${Date.now()}`;
    createReportInDePanne(name);
    // The parent is the reporter, so the report opens as screen 4 "Melding actief" (F05)
    cy.contains('MELDING ACTIEF');
    cy.contains('Iedereen met de app in De Panne ziet je melding');
    cy.contains(`${name}, 6 jaar`);
    cy.contains('Geel badpak, blauwe pet');
    cy.contains('Redderspost 1, testpost');

    // Choosing De Panne for the report did not change Marina's own town
    cy.get('[data-testid="report-close-button"]').click();
    cy.contains('Actieve meldingen in Koksijde');
  });

  it('shows the new report to another user in the chosen town', () => {
    const name = `Testkind ${Date.now()}`;
    createReportInDePanne(name);

    cy.login('jef@gmail.com');
    cy.get('[data-testid="town-change-button"]').click();
    cy.get('[data-testid="town-option-de-panne"]').click();
    cy.contains('Actieve meldingen in De Panne');
    cy.contains('Meisje, 6 jaar');
    cy.contains('Redderspost 1, testpost');

    // Jef back to Koksijde, so the next tests start from the same situation
    cy.get('[data-testid="town-change-button"]').click();
    cy.get('[data-testid="town-option-koksijde"]').click();
    cy.contains('Actieve meldingen in Koksijde');
  });

  it('lets a redder report too', () => {
    const name = `Testkind ${Date.now()}`;
    cy.login('jef@gmail.com');
    createReportInDePanne(name);
    cy.contains(`${name}, 6 jaar`);
  });
});
