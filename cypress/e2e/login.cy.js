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

    it('TC_LOGIN_002 - Invalid Email', () => {
        loginPage.enterEmail("aaaaautester78@gmail.com");
        loginPage.enterPassword("Tester@123");
        loginPage.clickLogin();

        loginPage.getErrorMessage().should('contain', 'Login was unsuccessful.');
    });

    it('TC_LOGIN_003 - Invalid Password', () => {
        loginPage.enterEmail("autester78@gmail.com");
        loginPage.enterPassword('invalid');
        loginPage.clickLogin();

        loginPage.getErrorMessage().should('contain', 'Login was unsuccessful.');
    });

    it('TC_LOGIN_004 - Empty Email', () => {
        loginPage.enterEmail(" ");
        loginPage.enterPassword("Tester@123");
        loginPage.clickLogin();

        cy.get('.validation-summary-errors > span').should('contain', 'Login was unsuccessful');
    });

    it('TC_LOGIN_005 - Empty Password', () => {
        loginPage.enterEmail("autester78@gmail.com");
        loginPage.enterPassword(" ");
        loginPage.clickLogin();

        loginPage.getErrorMessage().should('contain', 'Login was unsuccessful.');
    });
});
