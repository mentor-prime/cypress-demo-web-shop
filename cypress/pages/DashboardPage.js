class DashboardPage {

    static method1() {

    }

    static method2() {

    }

    visitHomePage() {
    cy.visit('https://demowebshop.tricentis.com/');
  }

  clickGiftCardsLink() {
    cy.get('ul.top-menu > li > a').contains('Gift Cards').click();
  }

  verifyGiftCardProductsVisible() {
    cy.url().should('include', '/gift-cards');
    cy.get('.product-item').should('exist');
  }

  verifyFeaturedProductsVisible() {
    cy.get('.product-grid.home-page-product-grid .item-box').should('have.length.greaterThan', 0);
  }

  subscribeToNewsletterWithoutEmail() {
    cy.get('#newsletter-subscribe-button').click();
  }

  verifyEmptyNewsletterValidationMessage() {
    cy.get('.newsletter-result-block')
      .should('exist')
      .and('contain.text', 'Enter valid email');
  }

}

export default DashboardPage;