describe('CP01 - Listar notas', () => {

  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  it('Debe listar notas', () => {
    cy.get('[data-cy=notes-list]').should('exist');
    cy.get('[data-cy=note-item]').should('have.length.greaterThan', 0);
    cy.contains('Shopping List').should('exist');
  });

});