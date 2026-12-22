// Choosing or taking a real photo cannot be automated in Cypress (camera, gallery and
// Android permissions); that is covered by the manual checklist in .ADF/tests/manual-android.md.
describe('F03 Photo of the child', () => {
  beforeEach(() => {
    cy.login('marina@gmail.com');
  });

  it('shows the optional photo buttons in step 1', () => {
    cy.get('[data-testid="report-start-button"]').click();
    cy.contains('Foto (niet verplicht)');
    cy.get('[data-testid="report-photo-library-button"]').should('be.visible').and('contain', 'Kies uit galerij');
    cy.get('[data-testid="report-photo-camera-button"]').should('be.visible').and('contain', 'Neem foto');
  });
});
