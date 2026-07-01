describe('CP04 - Eliminar nota', () => {

  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  it('Debe eliminar una nota', () => {

  cy.get('[data-cy=title-input]').type('Nota para eliminar');
  cy.get('[data-cy=content-input]').type('Contenido temporal');
  cy.get('[data-cy=save-button]').click();

  cy.contains('Nota para eliminar').should('exist');

  cy.contains('[data-cy=note-item]', 'Nota para eliminar')
    .find('[data-cy=delete-button]')
    .click();

  cy.contains('Nota para eliminar').should('not.exist');

});

});