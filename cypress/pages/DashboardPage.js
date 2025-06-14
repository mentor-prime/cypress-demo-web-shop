 class DashboardPage {
  
 static categoryLinks = {
  books: '.top-menu > :nth-child(1) > a',
  computers: '.top-menu > :nth-child(2) > [href="/computers"]',
  electronics: '.top-menu > :nth-child(3) > [href="/electronics"]',
  apparel: '.top-menu > :nth-child(4) > a',
  digital: '.top-menu > :nth-child(5) > a',
  jewelry: '.top-menu > :nth-child(6) > a',
  giftcards: '.top-menu > :nth-child(7) > a'

};

 static newsletterInput = '#newsletter-email';
  static subscribeButton = '#newsletter-subscribe-button';
  static resultMessage = '#newsletter-result-block';
  static booksLink = '.top-menu > :nth-child(1) > a';
  static firstBookImg = ':nth-child(1) > .product-item > .picture > a > img';
  static logo = '.header-logo > a > img';
  static electronicsLink = '.top-menu > :nth-child(3) > [href="/electronics"]';
  static cameraImage = ':nth-child(2) > .sub-category-item > .picture > a > img';
  static pcImg = ':nth-child(2) > .product-item > .picture > a > img';
  static recentlyViewedLink = 'a[href="/recentlyviewedproducts"]';
  static productGrid = '.product-grid';
  checkpolloption=false







 static visitDashboard() {
    cy.visit('https://demowebshop.tricentis.com/');
  }

  static verifyNavigation(selector, expectedUrlPart) {
  cy.get(selector).click();
  cy.url().should('include', expectedUrlPart);
  cy.go('back');
}


 static enterEmail(email) {
    cy.get(this.newsletterInput).should('be.visible').click().type(email);
  }
 
 
  static clickSubscribe() {
    cy.get(this.subscribeButton).should('be.visible').click();
  }

  
  static successmsg() {
    cy.get(this.resultMessage).should('contain.text', 'Thank you for signing up!');
  }







   static goToBooksAndClickFirstProduct() {
    cy.get(this.booksLink).click();
    cy.get(this.firstBookImg).click();
    cy.get(this.logo).click();
  }

  static goToElectronicsAndClickSubCategoryProduct() {
    cy.get(this.electronicsLink).click();
    cy.get(this.cameraImage).click();
    cy.get(this.logo).click();
  }

  static clickSecondProductAndBack() {
    cy.get(this.pcImg).click();
    cy.get(this.logo).click();
  }

  static goToRecentlyViewed() {
    cy.get(this.recentlyViewedLink).click();
  }

 
  static verifyRecentlyViewedItems() {
    cy.get(this.productGrid).within(() => {
      cy.contains('Virtual').should('be.visible');
   
      cy.contains('Computing').should('be.visible');
    });
}
} export default DashboardPage;