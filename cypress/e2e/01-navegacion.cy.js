describe('Navegación principal', () => {
  it('recorre Inicio → Entrenamientos → Mi plan desde el menú', () => {
    cy.visitarApp('/')
    cy.contains('h1', 'Entrena con un plan').should('be.visible')

    cy.get('nav[aria-label="Principal"]').contains('a', 'Entrenamientos').click()
    cy.location('hash').should('eq', '#/entrenamientos')
    cy.contains('h1', 'Entrenamientos').should('be.visible')

    cy.get('nav[aria-label="Principal"]').contains('a', 'Mi plan').click()
    cy.contains('h1', 'Mi plan').should('be.visible')
    cy.contains('Tu plan está vacío').should('be.visible')

    cy.contains('a', 'Explorar entrenamientos').click()
    cy.location('hash').should('eq', '#/entrenamientos')
  })

  it('muestra la página 404 en una ruta inexistente y permite volver', () => {
    cy.visitarApp('/ruta-que-no-existe')
    cy.contains('Página no encontrada').should('be.visible')
    cy.contains('a', 'Volver al inicio').click()
    cy.contains('h1', 'Entrena con un plan').should('be.visible')
  })
})
