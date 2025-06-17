import loginPage from '../pages/LoginPage';
import users from "../fixtures/test_data/users.json";

describe('Demo Web Shop Login Tests', () => {
    beforeEach(() => {
        loginPage.visit();
    });

    it('TC_LOGIN_001 - Valid Login', () => {
        loginPage.enterEmail(users.username);
        loginPage.enterPassword(users.password);
        loginPage.clickLogin();
        cy.get('.account').should('contain', 'Test45@gmail.com');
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
});
