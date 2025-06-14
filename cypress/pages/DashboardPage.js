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
 static visitDashboard() {
    cy.visit('https://demowebshop.tricentis.com/');
  }

  static verifyNavigation(selector, expectedUrlPart) {
  cy.get(selector).click();
  cy.url().should('include', expectedUrlPart);
  cy.go('back');
}
} export default DashboardPage;