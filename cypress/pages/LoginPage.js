import usersData from '../../cypress/fixtures/test_data/users.json';
import LoginObjects from '../fixtures/page_objects/login.json';

class LoginPage {
    static accessApplication() {
        cy.visit('/');
    }

    static accessLoginPage() {
        cy.visit('/login');
    }

    static enterCredentials() {
        cy.get(LoginObjects.textbox_username).type(usersData.username);
    }

    static verifyUserLoggedIn() {
        cy.get(LoginObjects.textbox_password).type(usersData.password);
    }

    static clickOnLoginButton() {
        cy.get(LoginObjects.button_login).click();
    }
}

export default LoginPage;
