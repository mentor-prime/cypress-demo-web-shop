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
    it("Cypress-TC_LOGIN_008 - Verify that login fails if both email and password are incorrect.", () => {
        loginPage.clickloginbutton();
        loginPage.enterEmail("invalid_email@example.com");
        loginPage.enterPassword("invalid_password");
        loginPage.clickLogin();

        loginPage.getErrorMessage().should('contain', 'Login was unsuccessful.');
    });
    it("Cypress-TC_LOGIN_009 - verify whether the forget password button is clickable", () => {
        loginPage.clickloginbutton();
        loginPage.clickForgetPassword();
        cy.url().should('contain', 'https://demowebshop.tricentis.com/passwordrecovery');   
        
    });
     it("TC_LOGIN_010 - Verify Login Attempt using empty input fields", () => {
        loginPage.clickloginbutton();
        loginPage.enterEmail(" ");
        loginPage.enterPassword(" ");
        loginPage.clickLogin();

        cy.get('.validation-summary-errors > span').should('contain', 'Login was unsuccessful');
        cy.get('.validation-summary-errors > span').should('be.visible');
        cy.url().should('contain', 'https://demowebshop.tricentis.com/login'); 
        
    }); 
});
