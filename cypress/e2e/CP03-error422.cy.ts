describe('CP03 - Error 422', () => {

  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  it('Debe mostrar error cuando el título está vacío', () => {

    cy.get('[data-cy=content-input]').type('Contenido sin título');
    cy.get('[data-cy=save-button]').click();

    cy.get('[data-cy=error-message]')
      .should('be.visible')
      .and('contain.text', 'Error de validación');

  });

});