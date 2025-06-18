
import loginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import users from "../fixtures/test_data/users.json";

describe('Demo Web Shop Login Tests', () => {
    beforeEach(() => {
        loginPage.visit();
    });

     it('TC_LOGIN_015 - System handles incorrect email format', () => {
        loginPage.enterEmail("autester78gmail.com");
        loginPage.enterPassword("Tester@123");
        loginPage.clickLogin();
        cy.get('.field-validation-error').should('contain', 'Please enter a valid email address.');
    });

     it('TC_LOGIN_016 - Forgot password without entreing email', () => {
        loginPage.visitPasswordRecoveryPage();
        loginPage.clickrecoverPassword();
        cy.get('.field-validation-error').should('exist').and('contain', 'Enter your email');
    });

    it('TC_LOGIN_003 - Verify that login fails with an incorrect password', ()=>{
        loginPage.enterEmail("autester78@gmail.com");
        loginPage.enterPassword("SQATester@123");
        loginPage.clickLogin();
        cy.get('.validation-summary-errors').should('contain', 'Login was unsuccessful. Please correct the errors and try again.').and('contain', 'The credentials provided are incorrect');
    });

    it('TC_LOGIN_004 -  Verify that login fails if the email field is left empty', ()=>{
        loginPage.enterEmail(" ");
        loginPage.enterPassword("SQATester@123");
        loginPage.clickLogin();
        cy.get('.validation-summary-errors').should('contain', 'Login was unsuccessful. Please correct the errors and try again.').and('contain', 'No customer account found');

    });
  
    it('TC_LOGIN_005 - Verify that login fails if the password field is left empty', ()=>{
        loginPage.enterEmail("autester78@gmail.com");
        loginPage.enterPassword(" ");
        loginPage.clickLogin();
        cy.get('.validation-summary-errors').should('contain', 'Login was unsuccessful. Please correct the errors and try again.').and('contain', 'The credentials provided are incorrect');
    });
  
    it('TC_LOGIN_006 - Verify that the Remember me function works as expected', ()=>{
        loginPage.enterEmail("autester78@gmail.com");
        loginPage.enterPassword("Tester@123");
        loginPage.rememberMe();
        loginPage.clickLogin();
        DashboardPage.clickLogout();
        loginPage.visit();
        loginPage.loginMenu();
        cy.wait(8000); 
        // after relogined, the email and password are not automatically field in input field 
        // because the Remember-Me fucntionality is not working I checked it manullay. 
        // but the code is working in flow.
        cy.get('#Email').should('have.value', 'autester78@gmail.com');
        cy.get('#Password').should('have.value', 'Tester@123');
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

    it('TC_LOGIN_013 - Valid Forgot password - unregistered email',()=>{
        loginPage.clickForgetPassword();
        loginPage.enterEmail('not_user123@example.com');
        loginPage.RecoverButton();
        loginPage.MessageonForgetPass().should("be.visible").and('contain', 'Email not found.');
    });

    it('TC_LOGIN_014 - Verify system sends a reset link for a valid registered email',()=>{
        loginPage.clickForgetPassword();
        loginPage.enterEmail(users.username);
        loginPage.RecoverButton();
        loginPage.MessageonForgetPass().should("be.visible").and('contain', 'Email with instructions has been sent to you.');
    });

    it('TC_LOGIN_002 Verify that login fails with an incorrect email',()=>{

        loginPage.enterEmail("invalidcheck@gmail.com");
        loginPage.enterPassword("Tester@123");
        loginPage.clickLogin();
        loginPage.getErrorMessage();
        
    });
});

