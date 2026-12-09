describe('Plan y seguimiento de sesiones', () => {
  it('agrega entrenamientos al plan, registra sesiones y el progreso persiste al recargar', () => {
    cy.visitarApp('/entrenamientos/3')
    cy.contains('h1', 'HIIT Tabata express').should('be.visible')

    cy.contains('button', '+ Agregar a mi plan').click()
    cy.get('[aria-label="1 en el plan"]').should('be.visible')
    cy.contains('button', 'Registrar sesión completada').click()
    cy.get('[role="status"]').should('contain', 'Sumaste 320 kcal')

    cy.visitarApp('/entrenamientos/1')
    cy.contains('button', '+ Agregar a mi plan').click()
    cy.contains('button', 'Registrar sesión completada').click()

    cy.get('nav[aria-label="Principal"]').contains('a', 'Mi plan').click()
    cy.contains('h2', 'Entrenamientos en mi plan (2)').should('be.visible')
    cy.contains('h2', 'Historial de sesiones (2)').should('be.visible')
    cy.get('section[aria-label="Progreso"]').should('contain', '570').and('contain', '50 min')

    cy.reload()
    cy.get('main#contenido').should('be.visible')
    cy.contains('h2', 'Historial de sesiones (2)').should('be.visible')

    cy.get('button[aria-label="Quitar HIIT Tabata express del plan"]').click()
    cy.contains('h2', 'Entrenamientos en mi plan (1)').should('be.visible')
    cy.get('button[aria-label="Eliminar sesión de Trote continuo base"]').click()
    cy.contains('h2', 'Historial de sesiones (1)').should('be.visible')
  })

  it('reinicia el progreso y vuelve al estado vacío', () => {
    cy.visitarApp('/entrenamientos/4')
    cy.contains('button', 'Registrar sesión completada').click()
    cy.visitarApp('/')
    cy.get('section[aria-label="Tu progreso"]').should('contain', '15 min')

    cy.visitarApp('/mi-plan')
    cy.contains('button', 'Reiniciar progreso').click()
    cy.contains('Tu plan está vacío').should('be.visible')
  })
})
