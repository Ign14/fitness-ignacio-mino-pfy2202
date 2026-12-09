describe('Detalle de entrenamiento (API GraphQL mock)', () => {
  it('al hacer clic en un entrenamiento muestra sus ejercicios, repeticiones y calorías', () => {
    cy.visitarApp('/entrenamientos')
    cy.contains('[data-testid="tarjeta-entrenamiento"]', 'Fuerza tren superior').click()

    cy.location('hash').should('eq', '#/entrenamientos/2')
    cy.contains('h1', 'Fuerza tren superior').should('be.visible')
    cy.get('section[aria-label="Resumen"]').within(() => {
      cy.contains('45 min')
      cy.contains('419')
      cy.contains('17 series')
    })
    cy.get('table tbody tr').should('have.length', 5)
    cy.get('table tbody tr')
      .first()
      .within(() => {
        cy.contains('Press de banca con mancuernas')
        cy.contains('td', '4')
        cy.contains('90 s')
        cy.contains('128')
      })

    cy.contains('a', 'Entrenamientos').click()
    cy.get('[data-testid="tarjeta-entrenamiento"]').should('have.length', 10)
  })

  it('informa claramente cuando el entrenamiento no existe', () => {
    cy.visitarApp('/entrenamientos/999')
    cy.get('[role="alert"]').should('contain', 'No existe un entrenamiento con id 999')
    cy.get('[role="alert"]').contains('a', 'Ver todos los entrenamientos').click()
    cy.contains('h1', 'Entrenamientos').should('be.visible')
  })
})
