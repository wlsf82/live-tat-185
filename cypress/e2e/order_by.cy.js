describe("Order by", () => {
  beforeEach(() => {
    // Arragne
    cy.login()
  });

  it("price low to high", () => {
    // Act
    cy.get(`select[data-test="product-sort-container"]`).select(`lohi`)

    // Assert
    cy.get(`[data-test="inventory-item"]`).first().should('contain', '7.99')
    cy.get(`[data-test="inventory-item"]`).last().should('contain', '49.99')
  })

  it("price hight to low", () => {
    // Act
    cy.get(`select[data-test="product-sort-container"]`).select(`hilo`)

    // Assert
    cy.get(`[data-test="inventory-item"]`).first().should('contain', '49.99')
    cy.get(`[data-test="inventory-item"]`).last().should('contain', '7.99')
  })
})
