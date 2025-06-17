// import { it } from 'mocha';
import loginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';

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
});
