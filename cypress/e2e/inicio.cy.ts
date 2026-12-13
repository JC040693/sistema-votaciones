
describe('Sistema de votaciones - Inicio', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('debe cargar correctamente la página de inicio', () => {
    cy.get('body').should('be.visible');
  });

  it('debe mostrar el componente de animación', () => {
    cy.get('app-animacion').should('exist');
  });

  it('debe mostrar botones de navegación', () => {
    cy.get('button').should('have.length.at.least', 1);
  });
});
