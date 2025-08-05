Cypress.Commands.add('login', () => {
  cy.visit('/')
  cy.get(`input[placeholder="Username"]`).type(Cypress.env('USERNAME'))
  cy.get(`input[placeholder="Password"]`).type(Cypress.env('PASSWORD'), { log: false })
  cy.get(`input[type="Submit"][value="Login"]`).click()
  cy.url().should('contain', 'inventory.html')
})
