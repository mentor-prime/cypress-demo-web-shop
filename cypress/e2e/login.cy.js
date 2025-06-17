import loginPage from '../pages/LoginPage';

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
});
