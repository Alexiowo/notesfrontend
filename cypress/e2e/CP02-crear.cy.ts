describe('CP02 - Crear nota', () => {

  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  it('Debe crear una nota válida', () => {
    cy.get('[data-cy=title-input]').type('Nota Cypress');
    cy.get('[data-cy=content-input]').type('Creada automáticamente');
    cy.get('[data-cy=save-button]').click();

    cy.contains('Nota Cypress').should('exist');
    cy.contains('Creada automáticamente').should('exist');
  });

});