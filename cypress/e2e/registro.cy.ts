
describe('Sistema de votaciones - Registro de propuestas', () => {

  beforeEach(() => {
    cy.visit('/votaciones');
  });

  it('debe mostrar el formulario de registro', () => {
    cy.contains('h4', 'Registrar propuesta').should('be.visible');

    cy.get('input[formControlName="titulo"]').should('be.visible');
    cy.get('input[formControlName="descripcion"]').should('be.visible');

    cy.contains('button', 'Registrar propuesta').should('be.visible');
  });

  it('debe validar que los campos sean obligatorios', () => {
    cy.contains('button', 'Registrar propuesta').should('be.disabled');
  });

  it('debe validar la longitud mínima del título', () => {
    cy.get('input[formControlName="titulo"]').type('Hola');
    cy.get('input[formControlName="descripcion"]')
      .type('Esta es una descripción válida para la propuesta');

    cy.contains('El título debe tener al menos 5 caracteres')
      .should('be.visible');

    cy.contains('button', 'Registrar propuesta').should('be.disabled');
  });

  it('debe habilitar el botón con información válida', () => {
    cy.get('input[formControlName="titulo"]')
      .type('Mejorar las instalaciones');

    cy.get('input[formControlName="descripcion"]')
      .type('Proponemos mejorar las instalaciones para todos los estudiantes.');

    cy.contains('button', 'Registrar propuesta').should('be.enabled');
  });

});
