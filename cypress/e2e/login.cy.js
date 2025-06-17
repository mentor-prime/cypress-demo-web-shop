import loginPage from '../pages/LoginPage';
import users from "../fixtures/test_data/users.json";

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
  
    it("TC_LOGIN_007 - Verify that a user can log out and then log in again successfully.", () => {
        loginPage.clickloginbutton();
        loginPage.enterEmail("autester78@gmail.com");
        loginPage.enterPassword("Tester@123");
        loginPage.clickLogin();
        cy.get('.account').should('contain', 'autester78@gmail.com');
        loginPage.logout();
    });
  
    it("TC_LOGIN_008 - Verify that login fails if both email and password are incorrect.", () => {
        loginPage.clickloginbutton();
        loginPage.enterEmail("invalid_email@example.com");
        loginPage.enterPassword("invalid_password");
        loginPage.clickLogin();
        loginPage.getErrorMessage().should('contain', 'Login was unsuccessful.');
    });
  
    it("TC_LOGIN_009 - verify whether the forget password button is clickable", () => {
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
  
    it ('TC_LOGIN_011 - Verify with sensitive case (A instead of a)',()=>{
        loginPage.enterEmail(users.username);
        loginPage.enterPassword("PAssword123");
        loginPage.clickLogin();
        loginPage.getErrorMessage().should("be.visible").and('contain', 'Login was unsuccessful.');
    });

    it('TC_LOGIN_012 - Verify the Login Page works on diffrenet browser(chrome, Microsoft edge, Firefox)',()=>{
        //npx cypress run --browser chrome
        //npx cypress run --browser edge
        //npx cypress run --browser firefox
    });

    it('TC_LOGIN_014 - Verify system sends a reset link for a valid registered email',()=>{
        loginPage.clickForgetPassword();
        loginPage.enterEmail(users.username);
        loginPage.RecoverButton();
        loginPage.MessageonForgetPass().should("be.visible").and('contain', 'Email with instructions has been sent to you.');
    });
});
