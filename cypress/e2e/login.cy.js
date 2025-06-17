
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

    it('TC_LOGIN_002 Verify that login fails with an incorrect email',()=>{

        loginPage.enterEmail("invalidcheck@gmail.com");
        loginPage.enterPassword("Tester@123");
        loginPage.clickLogin();
        //loginPage.getErrorMessage();
        
    });


});
