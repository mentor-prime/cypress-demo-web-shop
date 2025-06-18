import loginPage from '../pages/LoginPage';

describe('Demo Web Shop Login Tests', () => {
    beforeEach(() => {
        loginPage.visit();
    });

    it('TC_LOGIN_001 - Valid Login', () => {
        loginPage.enterEmail("autester78@gmail.com");
        loginPage.enterPassword("Tester@123");
        loginPage.clickLogin();
        cy.get('.account').should('contain', 'autester78@gmail.com');
    });
    it("Cypress-TC_LOGIN_007 - Verify that a user can log out and then log in again successfully.", () => {
       loginPage.clickloginbutton();
        loginPage.enterEmail("autester78@gmail.com");
        loginPage.enterPassword("Tester@123");
        loginPage.clickLogin();

        cy.get('.account').should('contain', 'autester78@gmail.com');

        loginPage.logout();
   

    })
});
