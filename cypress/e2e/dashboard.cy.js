import dashboardPage from '../pages/DashboardPage';
import loginPage from   "../pages/LoginPage";
 
describe('Demo Web Shop Login Tests', () => {
    beforeEach(() => {
        loginPage.visit();
    });
 
    it('TC_DASHBOARD_012 - Verify if the website logo is clearly visible on the dashboard', () => {
        cy.get('.header-logo > a > img').should('be.visible');
    });
    it('TC_DASHBOARD_013 - Verify if the website logo is clearly visible on the dashboard', () => {
        loginPage.enterEmail("autester78@gmail.com");
        loginPage.enterPassword("Tester@123");
        loginPage.clickLogin();
        cy.get('.account').should('contain', 'autester78@gmail.com');
        cy.get('[href="https://www.tricentis.com/speed/"]').should('exist') ;
    });


 it('TC_DASHBOARD_014 - Verify if the website logo is clearly visible on the dashboard', () => {
        loginPage.enterEmail("autester78@gmail.com");
        loginPage.enterPassword("Tester@123");
        loginPage.clickLogin();
        cy.get('.account').should('contain', 'autester78@gmail.com');
       cy.get(':nth-child(3) > .product-item > .details > .add-info > .buttons > .button-2').click();
       cy.get('.bar-notification.success').should('contain', 'The product has been added');
       cy.get('.cart-qty').should('not.contain', '(0)');
    });

});