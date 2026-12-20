describe('Portfolio', () => {
  it('renders all sections and switches language between FR and EN', () => {
    cy.visit('/', {
      onBeforeLoad(win) {
        win.localStorage.setItem('portfolio-locale', 'fr')
      },
    })

    cy.contains('h1', 'Léo Garcia Canelo').should('be.visible')
    cy.contains('À propos de moi').should('be.visible')
    cy.contains('Expériences').should('be.visible')
    cy.contains('Projets').should('be.visible')
    cy.contains('Compétences').should('be.visible')
    cy.contains('Formation').should('be.visible')

    cy.get('a[href="https://github.com/MaitreGarcia"]').should('exist')
    cy.get('a[href="https://www.linkedin.com/in/l%C3%A9o-garcia-canelo"]').should('exist')

    cy.get('button[aria-label="Passer en anglais"]').click()
    cy.contains('About me').should('be.visible')
    cy.contains('Experiences').should('be.visible')
    cy.contains('Projects').should('be.visible')
    cy.contains('Skills').should('be.visible')
    cy.contains('Education').should('be.visible')
  })
})
