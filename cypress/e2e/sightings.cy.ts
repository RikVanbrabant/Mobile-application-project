describe('F04 Reactions', () => {
  // Path of the report created in `before` (/melding/<id>), opened by every test
  let reportPath = '';
  const childName = `Testkind ${Date.now()}`;

  // Rik (admin) reports a child in De Panne (never Koksijde or Oostende, so F01 is not disturbed)
  before(() => {
    cy.login('rik@gmail.com');
    cy.get('[data-testid="report-start-button"]').click();
    cy.get('[data-testid="report-name-input"]').type(childName);
    cy.get('[data-testid="report-age-input"]').type('6');
    cy.get('[data-testid="report-gender-meisje"]').click();
    cy.get('[data-testid="report-description-input"]').type('Geel badpak, blauwe pet');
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
    cy.location('pathname').then((path) => {
      reportPath = path;
    });
  });

  it('shows a bezoeker "Ik heb dit kind gezien" but not the lifeguard button', () => {
    cy.login('marina@gmail.com');
    cy.visitApp(reportPath);
    cy.get('[data-testid="sighting-seen-button"]').should('contain', 'Ik heb dit kind gezien');
    cy.get('[data-testid="sighting-at-post-button"]').should('not.exist');
  });

  it('shows a message when a bezoeker sends an empty reaction', () => {
    cy.login('marina@gmail.com');
    cy.visitApp(reportPath);
    cy.get('[data-testid="sighting-seen-button"]').click();
    cy.contains('Waar en wanneer heb je het kind gezien?');
    cy.get('[data-testid="sighting-send-button"]').click();
    cy.contains('Beschrijf waar en wanneer je het kind zag.');
  });

  it('lets a bezoeker send a seen reaction', () => {
    cy.login('marina@gmail.com');
    cy.visitApp(reportPath);
    cy.get('[data-testid="sighting-seen-button"]').click();
    cy.get('[data-testid="sighting-message-input"]').type('Bij de ijskar aan de dijk');
    cy.get('[data-testid="sighting-send-button"]').click();
    cy.contains('Bedankt! De ouder ziet je reactie.');
    cy.get('[data-testid="sighting-message-input"]').should('not.exist');
  });

  it('does not show the reactions list to a bezoeker who is not the reporter', () => {
    cy.login('marina@gmail.com');
    cy.visitApp(reportPath);
    // Wait until the report is shown, so "not.exist" is not checked on the empty loading screen
    cy.get('[data-testid="sighting-seen-button"]').should('exist');
    // Exact match: only the heading, never a text that merely contains the word
    cy.contains(/^Reacties$/).should('not.exist');
    cy.contains('Nog geen reacties.').should('not.exist');
    cy.get('[data-testid="sighting-seen"]').should('not.exist');
  });

  it('shows a redder the lifeguard button and a message for an empty post', () => {
    cy.login('jef@gmail.com');
    cy.visitApp(reportPath);
    cy.get('[data-testid="sighting-at-post-button"]').should('contain', 'Kind is bij onze redderspost').click();
    cy.contains('Welke post?');
    cy.get('[data-testid="sighting-send-button"]').click();
    cy.contains('Vul de naam van je post in.');
  });

  it('lets a redder report that the child is at the post', () => {
    cy.login('jef@gmail.com');
    cy.visitApp(reportPath);
    cy.get('[data-testid="sighting-at-post-button"]').click();
    cy.get('[data-testid="sighting-post-input"]').type('Redderspost 9, testpost');
    cy.get('[data-testid="sighting-send-button"]').click();
    cy.contains('Bedankt! De ouder ziet dat het kind bij jullie is.');
    cy.get('[data-testid="sighting-post-input"]').should('not.exist');
  });

  it('shows the reporter both reactions and no reaction buttons', () => {
    cy.login('rik@gmail.com');
    cy.visitApp(reportPath);
    // Rik is the reporter, so he sees screen 4 with "Reacties van anderen" (F05)
    cy.contains('Reacties van anderen');
    cy.get('[data-testid="sighting-at-post"]').should('contain', `${childName} is veilig bij Redderspost 9, testpost`);
    cy.get('[data-testid="sighting-seen"]').should('contain', 'Bij de ijskar aan de dijk');
    cy.get('[data-testid="sighting-seen-button"]').should('not.exist');
    cy.get('[data-testid="sighting-at-post-button"]').should('not.exist');
  });
});
