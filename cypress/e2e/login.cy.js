// import { it } from 'mocha';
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





});
