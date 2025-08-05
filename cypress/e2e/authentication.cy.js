describe("Authentication", () => {
  beforeEach(() => {
    // Arrange
    cy.visit('/')
  });

  it("logs in and out successfully", () => {
    // Act
    cy.get(`input[placeholder="Username"]`).type(Cypress.env('USERNAME'))
    cy.get(`input[placeholder="Password"]`).type(Cypress.env('PASSWORD'), { log: false })
    cy.get(`input[type="submit"][value="Login"]`).click()

    // Assert
    cy.url().should('contain', 'inventory.html')

    // Act
    cy.get(`button#react-burger-menu-btn`).click()
    cy.contains(`a`, `Logout`).click()

    // Assert
    cy.get(`.login_container`).should('exist')
    cy.get(`input[type="submit"][value="Login"]`).should('be.visible')
  })

  it("tries to login with a locked out user", () => {
    // Act
    cy.get(`input[placeholder="Username"]`).type(Cypress.env('LOCKED_OUT_USER'))
    cy.get(`input[placeholder="Password"]`).type(Cypress.env('PASSWORD'), { log: false })
    cy.get(`input[type="submit"][value="Login"]`).click()

    // Assert
    cy.contains(`.error`, `Sorry, this user has been locked out.`).should('be.visible')
  })
})
