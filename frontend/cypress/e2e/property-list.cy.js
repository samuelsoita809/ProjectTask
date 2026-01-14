describe('Property List Application', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  // Ignore hydration errors
  Cypress.on('uncaught:exception', (err, runnable) => {
    if (err.message.includes('Hydration failed') ||
        err.message.includes('hydration-mismatch')) {
      return false
    }
  })

  it('should load the property list page', () => {
    cy.contains('Dynamic Property Listings').should('be.visible')
    cy.contains('Explore different approaches to rendering dynamic UI').should('be.visible')
  })

  it('should display the main page elements', () => {
    // Check main title
    cy.contains('Dynamic Property Listings').should('be.visible')

    // Check description
    cy.contains('Explore different approaches to rendering dynamic UI').should('be.visible')

    // Check card size selector
    cy.get('[data-cy="card-size-select"]').should('be.visible')
    cy.get('[data-cy="card-size-select"]').should('contain', 'Large')

    // Check tabs
    cy.contains('State-Driven').should('be.visible')
    cy.contains('JSON File').should('be.visible')
    cy.contains('Config-Driven').should('be.visible')
    cy.contains('API-Driven').should('be.visible')
  })

  it('should display properties in State-Driven tab by default', () => {
    // Should show State-Driven tab content by default
    cy.contains('State-Driven Approach').should('be.visible')
    cy.contains('Add Property (State)').should('be.visible')

    // Should have at least one property card
    cy.get('[data-cy="property-card"]').should('have.length.at.least', 1)

    // Check property content
    cy.get('[data-cy="property-title"]').first().should('contain', 'Modern Downtown Apartment')
    cy.get('[data-cy="property-price"]').first().should('contain', '$250,000')
    cy.get('[data-cy="property-status"]').first().should('contain', 'available')
  })

  it('should allow adding properties in State-Driven mode', () => {
    // Get initial count
    cy.get('[data-cy="property-card"]').then(($cards) => {
      const initialCount = $cards.length

      // Click add button
      cy.contains('Add Property (State)').click()

      // Should have one more card
      cy.get('[data-cy="property-card"]').should('have.length', initialCount + 1)

      // Should contain the new property
      cy.contains('New State Property').should('be.visible')
    })
  })

  it('should switch to JSON File tab and display properties', () => {
    // Click JSON File tab
    cy.contains('JSON File').click()

    // Should show JSON tab content
    cy.contains('JSON File Approach').should('be.visible')

    // Should have 2 properties from JSON
    cy.get('[data-cy="property-card"]').should('have.length', 2)

    // Check specific properties
    cy.contains('Victorian Mansion').should('be.visible')
    cy.contains('Modern Loft').should('be.visible')
  })

  it('should switch to Config-Driven tab and display properties', () => {
    // Click Config-Driven tab
    cy.contains('Config-Driven').click()

    // Should show Config tab content
    cy.contains('Config-Driven Approach').should('be.visible')

    // Should have properties from config (may show more due to state persistence)
    cy.get('[data-cy="property-card"]').should('have.length.at.least', 1)

    // Check specific property exists
    cy.contains('Garden Cottage').should('be.visible')
  })

  it('should switch to API-Driven tab and load properties from API', () => {
    // Click API-Driven tab
    cy.contains('API-Driven').click()

    // Should show API tab content
    cy.contains('API-Driven Approach').should('be.visible')

    // Should eventually load properties (loading state may be too fast to catch)
    cy.get('[data-cy="property-card"]', { timeout: 10000 }).should('have.length', 3)

    // Check that properties loaded from API
    cy.contains('Modern Downtown Apartment').should('be.visible')
    cy.contains('Cozy Suburban House').should('be.visible')
    cy.contains('Luxury Penthouse').should('be.visible')
  })

  it('should handle empty API response', () => {
    // Intercept API call and return empty data
    cy.intercept('GET', '**/api/properties', { success: true, data: [] }).as('getEmptyProperties')

    // Click API-Driven tab
    cy.contains('API-Driven').click()

    // Wait for API call
    cy.wait('@getEmptyProperties')

    // Should show empty state
    cy.contains('No properties available at the moment.').should('be.visible')
  })

  it('should handle API errors gracefully', () => {
    // Intercept API call and return error
    cy.intercept('GET', '**/api/properties', { statusCode: 500 }).as('getPropertiesError')

    // Click API-Driven tab
    cy.contains('API-Driven').click()

    // Should show error message
    cy.contains('Failed to load properties from API').should('be.visible')
  })

  it('should allow switching between card sizes', () => {
    // Default should be Large
    cy.get('[data-cy="card-size-select"]').should('contain', 'Large')

    // Change to Small using MUI select interaction
    cy.get('[data-cy="card-size-select"]').parent().click()
    cy.get('[role="option"]').contains('Small').click()

    // Should now show Small
    cy.get('[data-cy="card-size-select"]').should('contain', 'Small')

    // Cards should still be visible
    cy.get('[data-cy="property-card"]').should('have.length.at.least', 1)
  })

  it('should allow clicking on property cards', () => {
    // Mock alert
    cy.window().then((win) => {
      cy.stub(win, 'alert').as('alert')
    })

    // Click on first property card
    cy.get('[data-cy="property-card"]').first().click()

    // Should trigger alert
    cy.get('@alert').should('have.been.calledWith', 'Clicked on: Modern Downtown Apartment')
  })

  it('should maintain state when switching between tabs', () => {
    // Add a property in State-Driven mode
    cy.contains('Add Property (State)').click()

    // Should have 2 cards
    cy.get('[data-cy="property-card"]').should('have.length', 2)

    // Switch to JSON tab
    cy.contains('JSON File').click()
    cy.get('[data-cy="property-card"]').should('have.length', 2) // JSON has 2 properties

    // Switch back to State-Driven
    cy.contains('State-Driven').click()
    cy.get('[data-cy="property-card"]').should('have.length', 2) // Should still have added property
  })

  it('should display property information correctly', () => {
    // Check first property details
    cy.get('[data-cy="property-title"]').first().should('contain', 'Modern Downtown Apartment')
    cy.get('[data-cy="property-price"]').first().should('contain', '$250,000')
    cy.get('[data-cy="property-status"]').first().should('contain', 'available')

    // Should show description
    cy.contains('Beautiful modern apartment in the heart of downtown').should('be.visible')

    // Should show location
    cy.contains('📍 Downtown').should('be.visible')
  })
})