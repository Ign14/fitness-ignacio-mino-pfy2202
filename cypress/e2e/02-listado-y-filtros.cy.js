describe('Listado de entrenamientos (API REST mock)', () => {
  beforeEach(() => {
    cy.visitarApp('/entrenamientos')
    cy.get('[data-testid="tarjeta-entrenamiento"]').should('have.length', 10)
  })

  it('lista los entrenamientos con título, duración y categoría', () => {
    cy.contains('10 de 10 entrenamientos').should('be.visible')
    cy.get('[data-testid="tarjeta-entrenamiento"]')
      .first()
      .within(() => {
        cy.contains('Trote continuo base')
        cy.contains('30 min')
        cy.contains('Cardio')
      })
  })

  it('filtra por categoría, nivel y búsqueda, y mantiene los filtros en la URL', () => {
    cy.contains('button', 'HIIT').click()
    cy.get('[data-testid="tarjeta-entrenamiento"]').should('have.length', 2)
    cy.location('hash').should('include', 'categoria=HIIT')

    cy.get('select[aria-label="Filtrar por nivel"]').select('Avanzado')
    cy.get('[data-testid="tarjeta-entrenamiento"]')
      .should('have.length', 1)
      .and('contain', 'HIIT Tabata express')

    cy.contains('button', 'Todas').click()
    cy.get('select[aria-label="Filtrar por nivel"]').select('Todos los niveles')
    cy.get('input[type="search"]').type('core')
    cy.get('[data-testid="tarjeta-entrenamiento"]').should('have.length', 2)

    cy.get('input[type="search"]').clear()
    cy.get('input[type="search"]').type('zumba')
    cy.contains('Sin resultados').should('be.visible')
    cy.contains('button', 'Limpiar filtros').click()
    cy.get('[data-testid="tarjeta-entrenamiento"]').should('have.length', 10)
  })
})
